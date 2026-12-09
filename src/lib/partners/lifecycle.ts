import "server-only";
import type { Lang } from "@/lib/i18n/config";
import { offers, vendors } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { livePayouts, redeemedSplits } from "@/lib/commerce/payouts";
import { allVouchers } from "@/lib/commerce/store";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Offer, Payout, Vendor } from "@/lib/types";
import { todayCanary } from "@/lib/format";
import { list, type ExitReport, type OfferFields, type PartnerApplication } from "./store";

// Shared helpers of the partner lifecycle: contacts, live offer/vendor changes, payouts with admin state,
// exit report and contract-link expiry. Live data (vendors, offers) is changed in Supabase when the
// service role is configured, and in the in-memory catalogue in the preview (same as publishOffer).

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

// ---------------------------------------------------------------- contract link expiry

/** Approval (contract) links expire this many days after they were issued. */
export const CONTRACT_LINK_TTL_DAYS = 14;

export function linkExpiresAt(a: Pick<PartnerApplication, "tokenIssuedAt" | "approvedAt">): Date | undefined {
  const from = a.tokenIssuedAt ?? a.approvedAt;
  return from ? new Date(Date.parse(from) + CONTRACT_LINK_TTL_DAYS * 86_400_000) : undefined;
}
export function linkExpired(a: Pick<PartnerApplication, "status" | "token" | "tokenIssuedAt" | "approvedAt">, now = Date.now()) {
  if (a.status !== "aprobada" || !a.token) return false;
  const exp = linkExpiresAt(a);
  return !!exp && exp.getTime() < now;
}

// ---------------------------------------------------------------- partner contact

export interface PartnerContact {
  email: string;
  name: string;
  lang: Lang;
  app?: PartnerApplication;
}

/**
 * Owner account of a business: in database mode the `colaborador` profile linked to the vendor
 * (also for businesses migrated from WordPress, which have no online application); in the preview the demo users.
 */
export async function vendorOwner(vendorSlug: string): Promise<{ email: string; name: string } | undefined> {
  if (!dbMode()) {
    const u = users.find((x) => x.vendor === vendorSlug && x.role === "colaborador");
    return u && { email: u.email, name: u.name };
  }
  const db = createAdminClient();
  const { data: v } = await db.from("vendors").select("id").eq("slug", vendorSlug).maybeSingle();
  if (!v) return undefined;
  const { data: p } = await db.from("profiles").select("id, name").eq("vendor_id", v.id).eq("role", "colaborador").order("created_at").limit(1).maybeSingle();
  if (!p) return undefined;
  const { data: au } = await db.auth.admin.getUserById(p.id);
  return au?.user?.email ? { email: au.user.email, name: (p.name as string) || au.user.email.split("@")[0] } : undefined;
}

/** Owner email, first name and language of a business (application if signed online, else the owner account). */
export async function partnerContact(vendorSlug: string): Promise<PartnerContact | undefined> {
  const app = (await list("application")).find((a) => a.vendorSlug === vendorSlug);
  if (app) return { email: app.email, name: app.firstName, lang: app.lang, app };
  const owner = await vendorOwner(vendorSlug);
  return owner ? { email: owner.email, name: owner.name.split(" ")[0], lang: "es" } : undefined;
}

// ---------------------------------------------------------------- live offers

export const findOffer = (id: number) => offers.find((o) => o.id === id);

/** The editor fields of a live offer (for prefilling the editor and for the admin diff). */
export function offerFields(o: Offer): OfferFields {
  const daysSection = o.sections.find((s) => s.title === "Días válidos")?.body;
  return {
    title: o.title,
    summary: o.summary,
    price: o.price,
    originalPrice: o.originalPrice,
    validityDays: o.validityDays,
    category: o.category,
    zone: o.zones[0] ?? "",
    image: o.images[0] ?? "",
    images: o.images,
    publishAt: o.publishAt && o.publishAt > todayCanary() ? o.publishAt : undefined,
    includes: o.sections.find((s) => s.list)?.list ?? [],
    conditions: o.conditions,
    days: daysSection ? daysSection.split(",").map((d) => d.trim()).filter(Boolean) : ["L", "M", "X", "J", "V", "S", "D"],
    stock: o.stock,
  };
}

export const MAX_OFFER_IMAGES = 10;

/** The offer's gallery from editor fields (older records only have the cover in `image`). */
export function offerImages(f: Pick<OfferFields, "image" | "images">, fallback: string[] = []): string[] {
  const list = f.images?.length ? f.images : f.image ? [f.image, ...fallback.filter((x) => x !== f.image)] : fallback;
  return [...new Set(list.filter(Boolean))].slice(0, MAX_OFFER_IMAGES);
}

export function offerSections(f: Pick<OfferFields, "summary" | "includes" | "days">) {
  return [
    { title: "La oferta", body: f.summary },
    ...(f.includes.length ? [{ title: "Incluye", list: f.includes }] : []),
    ...(f.days.length && f.days.length < 7 ? [{ title: "Días válidos", body: f.days.join(", ") }] : []),
  ];
}

/** Apply approved changes to a live offer. Status, slug, sales and ratings stay as they are. */
export async function applyOfferFields(o: Offer, f: OfferFields) {
  const images = offerImages(f, o.images);
  const patch = {
    title: f.title, shortTitle: f.title.slice(0, 60), summary: f.summary, price: f.price, originalPrice: f.originalPrice, validityDays: f.validityDays,
    category: f.category, zones: [f.zone, ...o.zones.slice(1).filter((z) => z !== f.zone)], images, sections: offerSections(f), conditions: f.conditions, stock: f.stock, publishAt: f.publishAt,
  };
  if (dbMode()) {
    const { error } = await createAdminClient()
      .from("offers")
      .update({ title: patch.title, short_title: patch.shortTitle, summary: patch.summary, price: patch.price, original_price: patch.originalPrice, validity_days: patch.validityDays, category: patch.category, zones: patch.zones, images: patch.images, sections: patch.sections, conditions: patch.conditions, stock: patch.stock ?? null, ...(patch.publishAt || o.publishAt ? { publish_at: patch.publishAt ?? null } : {}) }) // publish_at: supabase/schema.sql "scheduled offers"
      .eq("slug", o.slug);
    if (error) throw new Error(error.message);
  }
  Object.assign(o, patch);
}

export async function setOfferLiveStatus(o: Offer, status: Offer["status"]) {
  if (dbMode()) {
    const { error } = await createAdminClient().from("offers").update({ status }).eq("slug", o.slug);
    if (error) throw new Error(error.message);
  }
  o.status = status;
}

// ---------------------------------------------------------------- vendors

export const findVendor = (slug: string) => vendors.find((v) => v.slug === slug);

export async function setVendorStatus(v: Vendor, status: Vendor["status"]) {
  if (dbMode()) {
    const { error } = await createAdminClient().from("vendors").update({ status }).eq("slug", v.slug);
    if (error) throw new Error(error.message);
  }
  v.status = status;
}

/** Can this business sell / publish? (baja and cerrado: no new sales, contract clause 9). */
export const vendorCanSell = (v?: Pick<Vendor, "status">) => !!v && v.status === "activo";

// ---------------------------------------------------------------- payouts (contract clause 5)

/** Monthly payouts (from redeemed vouchers only) with the admin state (hold / release / paid) applied. */
export async function payoutsWithState(): Promise<Payout[]> {
  const states = new Map((await list("payout")).map((s) => [s.id, s]));
  return (await livePayouts()).map((p) => {
    const s = states.get(p.id);
    if (!s) return p;
    return { ...p, status: s.status, holdReason: s.status === "retenido" ? s.holdReason : undefined, paidAt: s.status === "pagado" ? (s.paidAt ?? p.paidAt) : s.status === "pendiente" ? undefined : p.paidAt };
  });
}

export const payoutsFor = async (vendorSlug: string) => (await payoutsWithState()).filter((p) => p.vendor === vendorSlug);

// ---------------------------------------------------------------- exit report (contract clause 9)

export async function exitReport(vendorSlug: string): Promise<ExitReport> {
  const mine = new Map(offers.filter((o) => o.vendor === vendorSlug).map((o) => [o.id, o]));
  const vs = (await allVouchers()).filter((x) => mine.has(x.offerId));
  const active = vs.filter((x) => x.status === "activo");
  const pos = await payoutsFor(vendorSlug);
  // Redeemed vouchers whose monthly payout is not paid yet (pending or on hold).
  const paidPeriods = new Set(pos.filter((p) => p.status === "pagado").map((p) => p.period));
  const unsettled = (await redeemedSplits(vendorSlug)).filter((x) => !paidPeriods.has(x.period));
  const price = (x: (typeof vs)[number]) => x.paid ?? mine.get(x.offerId)?.price ?? 0;
  return {
    activeVouchers: active.length,
    activeValue: Math.round(active.reduce((s, x) => s + price(x), 0) * 100) / 100,
    activeOrders: [...new Set(active.map((x) => x.orderId))],
    lastExpiry: active.map((x) => x.expiresAt).sort().at(-1),
    pendingPayouts: pos.filter((p) => p.status !== "pagado").map((p) => ({ id: p.id, period: p.period, net: p.net, status: p.status })),
    unsettledRedeemed: unsettled.length,
    unsettledNet: Math.round(unsettled.reduce((s, x) => s + x.split.net, 0) * 100) / 100,
    generatedAt: new Date().toISOString(),
  };
}
