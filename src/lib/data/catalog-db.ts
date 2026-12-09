import "server-only";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Offer, OfferSection, Vendor } from "@/lib/types";
import { offers, vendors } from "./catalog";

/**
 * Database mode: the catalogue arrays in ./catalog stay the synchronous source every page reads,
 * but their contents come from the `vendors` and `offers` tables. Filled before the server takes
 * requests (src/instrumentation.ts) and refreshed at most every TTL from the root layouts, so
 * offers published or changed on another server instance show up within a minute.
 * Writes (lib/partners/lifecycle.ts, actions/partners.ts) go to the database and to these arrays.
 */
const TTL_MS = 60_000;
const G = globalThis as unknown as { __vpCatalogAt?: number; __vpCatalogLoading?: Promise<void> };

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const day = (ts: string | null) => (ts ?? new Date().toISOString()).slice(0, 10);

type VendorRow = {
  slug: string; name: string; category: Vendor["category"]; zone: string | null; address: string | null; phone: string | null;
  web: string | null; instagram: string | null; facebook: string | null; description: string | null; hours: string | null;
  languages: string[] | null; status: Vendor["status"]; commission: number; rating: number; reviews: number; demo: boolean; created_at: string | null;
};
type OfferRow = {
  id: number; slug: string; vendors: { slug: string } | null; category: Offer["category"]; zones: string[]; title: string; short_title: string;
  summary: string | null; sections: OfferSection[]; conditions: string[] | null; tags: string[] | null; images: string[]; price: number;
  original_price: number; validity_days: number; duration: string | null; stock: number | null; featured: boolean | null; status: Offer["status"];
  sold: number; rating: number; reviews: number; demo: boolean; created_at: string | null;
  publish_at?: string | null; // supabase/schema.sql "scheduled offers" (absent until that migration runs)
};

const toVendor = (r: VendorRow): Vendor => ({
  slug: r.slug, name: r.name, category: r.category, zone: r.zone ?? "", address: r.address ?? "", phone: r.phone ?? "",
  web: r.web ?? undefined, instagram: r.instagram ?? undefined, facebook: r.facebook ?? undefined, description: r.description ?? "",
  rating: Number(r.rating) || 0, reviews: r.reviews ?? 0, status: r.status, commission: Number(r.commission), joined: day(r.created_at),
  languages: r.languages ?? [], hours: r.hours ?? "", ...(r.demo ? { demo: true } : {}),
});

const toOffer = (r: OfferRow): Offer => ({
  id: Number(r.id), slug: r.slug, title: r.title, shortTitle: r.short_title, vendor: r.vendors?.slug ?? "", category: r.category, zones: r.zones ?? [],
  images: r.images ?? [], price: Number(r.price), originalPrice: Number(r.original_price), validityDays: r.validity_days,
  ...(r.duration ? { duration: r.duration } : {}), summary: r.summary ?? "", sections: r.sections ?? [], conditions: r.conditions ?? [],
  tags: r.tags ?? [], sold: r.sold ?? 0, rating: Number(r.rating) || 0, reviews: r.reviews ?? 0, ...(r.stock != null ? { stock: r.stock } : {}),
  status: r.status, ...(r.featured ? { featured: true } : {}), ...(r.demo ? { demo: true } : {}), createdAt: day(r.created_at),
  ...(r.publish_at ? { publishAt: String(r.publish_at).slice(0, 10) } : {}),
});

async function load() {
  const db = createAdminClient();
  const [v, o] = await Promise.all([
    db.from("vendors").select("slug, name, category, zone, address, phone, web, instagram, facebook, description, hours, languages, status, commission, rating, reviews, demo, created_at").order("created_at"),
    // "*" so publish_at is read once its migration has run, without breaking a database that does not have it yet.
    db.from("offers").select("*, vendors(slug)").order("id"),
  ]);
  if (v.error) throw new Error(`catalogue vendors: ${v.error.message}`);
  if (o.error) throw new Error(`catalogue offers: ${o.error.message}`);
  // An empty (not yet seeded) database keeps the built-in catalogue instead of blanking the site.
  if (!v.data.length) return;
  vendors.splice(0, vendors.length, ...(v.data as VendorRow[]).map(toVendor));
  offers.splice(0, offers.length, ...(o.data as unknown as OfferRow[]).map(toOffer).filter((x) => x.vendor));
}

/** Reload the catalogue from the database if it is older than the TTL (or always with force). Never throws. */
export async function refreshCatalog(force = false): Promise<void> {
  if (!dbMode()) return;
  if (!force && G.__vpCatalogAt && Date.now() - G.__vpCatalogAt < TTL_MS) return;
  G.__vpCatalogLoading ??= load()
    .then(() => { G.__vpCatalogAt = Date.now(); })
    // Ratings only from real reviews (src/lib/reviews.ts), never the rating / reviews columns. Also when the
    // database is not seeded and the built-in catalogue stays: its demo numbers must not show in database mode.
    .finally(() => import("@/lib/reviews").then((m) => m.applyRatings()).catch(() => {}))
    .catch((e) => { console.error("[catalog] database load failed, keeping the current catalogue:", e); })
    .finally(() => { G.__vpCatalogLoading = undefined; });
  await G.__vpCatalogLoading;
}
