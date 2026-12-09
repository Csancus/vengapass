import "server-only";
import { offers, vendors } from "@/lib/data/catalog";
import { list as listRecords } from "@/lib/partners/store";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Lang } from "@/lib/i18n/config";

// Customer reviews of redeemed vouchers (one per voucher, from the signed link in the review-request email,
// see src/app/api/cron/expire-vouchers). Stored in the `voucher_reviews` table (service role only); in the
// preview they live in server memory. They are published at once; staff can hide one (Admin › Opiniones).
//
// Ratings shown on the site (offer cards, product and vendor pages, JSON-LD) come only from real reviews:
// non-hidden voucher reviews (offers and their vendor) + published /feedback opinions (vendor). In database
// mode an item without real reviews shows no stars at all; the preview keeps the demo numbers of the demo
// catalogue unless real reviews exist.
// Until the table exists (schema.sql not applied yet) everything degrades: no reviews, no stars, no crash.

export interface VoucherReview {
  id: string;
  createdAt: string;
  voucherCode: string;
  orderId: string;
  offerId: number;
  vendorSlug: string;
  rating: number;
  comment?: string;
  name?: string;
  lang: Lang;
  hidden: boolean;
  hiddenBy?: string;
  hiddenAt?: string;
}

type Row = {
  id: number; created_at: string; voucher_code: string; order_id: string; offer_id: number; vendor_slug: string; rating: number;
  comment: string | null; name: string | null; lang: string | null; hidden: boolean; hidden_by: string | null; hidden_at: string | null;
};

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const g = globalThis as unknown as {
  __vpReviews?: VoucherReview[];
  __vpRatingStats?: { at: number; stats: Stats };
  __vpDemoRatings?: { offers: Map<number, [number, number]>; vendors: Map<string, [number, number]> };
};
const mem = () => (g.__vpReviews ??= []);

/** Table not created yet (42P01 Postgres, PGRST205 PostgREST schema cache). */
const missing = (e: { code?: string } | null) => !!e && (e.code === "42P01" || e.code === "PGRST205");

const fromRow = (r: Row): VoucherReview => ({
  id: String(r.id), createdAt: r.created_at, voucherCode: r.voucher_code, orderId: r.order_id, offerId: Number(r.offer_id), vendorSlug: r.vendor_slug,
  rating: r.rating, comment: r.comment ?? undefined, name: r.name ?? undefined, lang: (r.lang ?? "es") as Lang, hidden: r.hidden,
  hiddenBy: r.hidden_by ?? undefined, hiddenAt: r.hidden_at ?? undefined,
});

const COLS = "id, created_at, voucher_code, order_id, offer_id, vendor_slug, rating, comment, name, lang, hidden, hidden_by, hidden_at";

export async function listReviews(f: { vendor?: string; offerId?: number; includeHidden?: boolean } = {}): Promise<VoucherReview[]> {
  if (!dbMode()) {
    return mem()
      .filter((r) => (f.includeHidden || !r.hidden) && (!f.vendor || r.vendorSlug === f.vendor) && (f.offerId === undefined || r.offerId === f.offerId))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  try {
    let q = createAdminClient().from("voucher_reviews").select(COLS).order("created_at", { ascending: false }).limit(1000);
    if (!f.includeHidden) q = q.eq("hidden", false);
    if (f.vendor) q = q.eq("vendor_slug", f.vendor);
    if (f.offerId !== undefined) q = q.eq("offer_id", f.offerId);
    const { data, error } = await q;
    if (error) {
      if (!missing(error)) console.error("[reviews] list:", error.message);
      return [];
    }
    return (data as Row[]).map(fromRow);
  } catch {
    return [];
  }
}

export async function reviewOfVoucher(code: string): Promise<VoucherReview | undefined> {
  if (!dbMode()) return mem().find((r) => r.voucherCode === code);
  try {
    const { data, error } = await createAdminClient().from("voucher_reviews").select(COLS).eq("voucher_code", code).maybeSingle();
    if (error) return undefined;
    return data ? fromRow(data as Row) : undefined;
  } catch {
    return undefined;
  }
}

/** Whether reviews can be stored at all (the table exists in database mode). */
export async function reviewsAvailable(): Promise<boolean> {
  if (!dbMode()) return true;
  try {
    // Not a HEAD request: those come back without the error of a missing table.
    const { error } = await createAdminClient().from("voucher_reviews").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

/** Inserts the review. One per voucher (unique voucher_code): a second one returns "duplicate". */
export async function insertReview(r: Omit<VoucherReview, "id" | "createdAt" | "hidden">): Promise<"ok" | "duplicate" | "unavailable"> {
  if (!dbMode()) {
    if (mem().some((x) => x.voucherCode === r.voucherCode)) return "duplicate";
    mem().push({ ...r, id: `rv-${mem().length + 1}-${Date.now().toString(36)}`, createdAt: new Date().toISOString(), hidden: false });
    invalidateRatings();
    return "ok";
  }
  try {
    const { error } = await createAdminClient().from("voucher_reviews").insert({
      voucher_code: r.voucherCode, order_id: r.orderId, offer_id: r.offerId, vendor_slug: r.vendorSlug, rating: r.rating,
      comment: r.comment ?? null, name: r.name ?? null, lang: r.lang,
    });
    if (error) {
      if (error.code === "23505") return "duplicate";
      if (!missing(error)) console.error("[reviews] insert:", error.message);
      return "unavailable";
    }
  } catch {
    return "unavailable";
  }
  invalidateRatings();
  return "ok";
}

export async function setReviewHidden(id: string, hidden: boolean, by: string): Promise<VoucherReview | undefined> {
  const at = hidden ? new Date().toISOString() : undefined;
  if (!dbMode()) {
    const r = mem().find((x) => x.id === id);
    if (!r) return undefined;
    Object.assign(r, { hidden, hiddenBy: hidden ? by : undefined, hiddenAt: at });
    invalidateRatings();
    return r;
  }
  const { data, error } = await createAdminClient()
    .from("voucher_reviews")
    .update({ hidden, hidden_by: hidden ? by : null, hidden_at: at ?? null })
    .eq("id", Number(id))
    .select(COLS)
    .maybeSingle();
  if (error || !data) return undefined;
  invalidateRatings();
  return fromRow(data as Row);
}

// ---------------------------------------------------------------- ratings from real reviews

type Agg = { sum: number; n: number };
type Stats = { offers: Map<number, Agg>; vendors: Map<string, Agg> };
const STATS_TTL = 60_000;

const add = <K,>(m: Map<K, Agg>, k: K, rating: number) => {
  const a = m.get(k) ?? { sum: 0, n: 0 };
  a.sum += rating;
  a.n += 1;
  m.set(k, a);
};

async function computeStats(): Promise<Stats> {
  const stats: Stats = { offers: new Map(), vendors: new Map() };
  for (const r of await listReviews()) {
    add(stats.offers, r.offerId, r.rating);
    add(stats.vendors, r.vendorSlug, r.rating);
  }
  try {
    for (const f of await listRecords("feedback")) if (f.status === "publicada" && f.rating >= 1 && f.rating <= 5) add(stats.vendors, f.vendorSlug, f.rating);
  } catch {
    // feedback store unavailable: voucher reviews only
  }
  return stats;
}

export function invalidateRatings() {
  g.__vpRatingStats = undefined;
}

const round1 = (a: Agg) => Math.round((a.sum / a.n) * 10) / 10;

/**
 * Writes the real ratings into the catalogue arrays every page reads (cards, product, vendor pages, JSON-LD).
 * Database mode: real reviews or nothing (the rating / reviews columns of the catalogue tables are ignored).
 * Preview: real reviews where they exist, otherwise the demo numbers the catalogue was built with.
 * Stats are cached for a minute (writes invalidate them). Never throws.
 */
export async function applyRatings(force = false): Promise<void> {
  try {
    let s = g.__vpRatingStats;
    if (force || !s || Date.now() - s.at > STATS_TTL) {
      s = { at: Date.now(), stats: await computeStats() };
      g.__vpRatingStats = s;
    }
    const { stats } = s;
    const db = dbMode();
    const demo = (g.__vpDemoRatings ??= { offers: new Map(), vendors: new Map() });
    for (const o of offers) {
      if (!db && !demo.offers.has(o.id)) demo.offers.set(o.id, [o.rating, o.reviews]);
      const a = stats.offers.get(o.id);
      const [rating, reviews] = a ? [round1(a), a.n] : db ? [0, 0] : demo.offers.get(o.id)!;
      o.rating = rating;
      o.reviews = reviews;
    }
    for (const v of vendors) {
      if (!db && !demo.vendors.has(v.slug)) demo.vendors.set(v.slug, [v.rating, v.reviews]);
      const a = stats.vendors.get(v.slug);
      const [rating, reviews] = a ? [round1(a), a.n] : db ? [0, 0] : demo.vendors.get(v.slug)!;
      v.rating = rating;
      v.reviews = reviews;
    }
  } catch (e) {
    console.error("[reviews] applyRatings:", e);
  }
}

/** True when the item's rating comes from real customer reviews (never demo numbers): JSON-LD aggregateRating only then. */
export function hasRealRating(kind: "offer" | "vendor", key: number | string): boolean {
  const s = g.__vpRatingStats?.stats;
  if (!s) return false;
  return kind === "offer" ? (s.offers.get(key as number)?.n ?? 0) > 0 : (s.vendors.get(key as string)?.n ?? 0) > 0;
}
