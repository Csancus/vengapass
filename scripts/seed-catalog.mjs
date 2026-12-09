#!/usr/bin/env node
// Writes the built-in catalogue (src/lib/data/catalog.ts: categories, zones, vendors, offers + EN texts)
// into Supabase, so database mode starts with the same site as the preview.
//
//   node --no-warnings scripts/seed-catalog.mjs [--dry-run] [--no-demo] [--overwrite]
//
// Env (read from .env.local if present): NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
//   --no-demo     skip vendors/offers marked demo (only categories, zones and real partners)
//   --overwrite   update rows that already exist (default: insert missing rows only, so edits made in the app are kept)
//
// Before go-live remove the demo rows:  delete from offers where demo; delete from vendors where demo;
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const DEMO = !args.has("--no-demo");
const OVERWRITE = args.has("--overwrite");

const { categories, zones, vendors, offers } = await import("../src/lib/data/catalog.ts");
const { categoriesEn, zonesEn, vendorsEn, offersEn } = await import("../src/lib/data/en/catalog.ts");

const vendorRows = vendors.filter((v) => DEMO || !v.demo);
const vendorSlugs = new Set(vendorRows.map((v) => v.slug));
const offerRows = offers.filter((o) => (DEMO || !o.demo) && vendorSlugs.has(o.vendor));

const plan = {
  categories: categories.map((c, i) => ({
    slug: c.slug, label: c.label, name: c.name, seo_title: c.seoTitle, h1: c.h1, intro: c.intro, emoji: c.emoji, image: c.image, color: c.color, sort: i,
  })),
  zones: zones.map((z) => ({ slug: z.slug, name: z.name, area: z.area, intro: z.intro, highlights: z.highlights, image: z.image })),
  vendors: vendorRows.map((v) => ({
    slug: v.slug, name: v.name, category: v.category, zone: v.zone, address: v.address || null, phone: v.phone || null,
    web: v.web ?? null, instagram: v.instagram ?? null, facebook: v.facebook ?? null, description: v.description, hours: v.hours || null,
    languages: v.languages ?? [], status: v.status, commission: v.commission, rating: v.rating, reviews: v.reviews, demo: !!v.demo,
    created_at: v.joined ? new Date(`${v.joined}T12:00:00Z`).toISOString() : undefined,
  })),
  offers: offerRows.map((o) => ({
    id: o.id, slug: o.slug, vendor_slug: o.vendor, category: o.category, zones: o.zones, title: o.title, short_title: o.shortTitle,
    summary: o.summary, sections: o.sections, conditions: o.conditions, tags: o.tags, images: o.images, price: o.price,
    original_price: o.originalPrice, validity_days: o.validityDays, duration: o.duration ?? null, stock: o.stock ?? null,
    featured: !!o.featured, status: o.status, sold: o.sold, rating: o.rating, reviews: o.reviews, demo: !!o.demo,
    i18n: offersEn[o.id] ? { en: offersEn[o.id] } : {},
    created_at: o.createdAt ? new Date(`${o.createdAt}T12:00:00Z`).toISOString() : undefined,
  })),
};
// EN texts of categories/zones/vendors stay in src/lib/data/en/catalog.ts (keyed by slug); kept here only as a check.
void categoriesEn; void zonesEn; void vendorsEn;

console.log(`categories ${plan.categories.length} · zones ${plan.zones.length} · vendors ${plan.vendors.length} · offers ${plan.offers.length}${DEMO ? " (demo rows included)" : ""}`);
if (DRY) process.exit(0);

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!URL || !KEY) throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");
const db = createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });

async function write(table, rows, conflict) {
  if (!rows.length) return;
  const { error } = await db.from(table).upsert(rows, { onConflict: conflict, ignoreDuplicates: !OVERWRITE });
  if (error) throw new Error(`${table}: ${error.message}`);
  console.log(`  ${table}: ${rows.length} written`);
}

await write("categories", plan.categories, "slug");
await write("zones", plan.zones, "slug");
await write("vendors", plan.vendors, "slug");

const { data: vrows, error: vErr } = await db.from("vendors").select("id, slug");
if (vErr) throw new Error(vErr.message);
const vendorId = new Map(vrows.map((v) => [v.slug, v.id]));
await write("offers", plan.offers.map(({ vendor_slug, ...o }) => ({ ...o, vendor_id: vendorId.get(vendor_slug) })), "slug");

const { error: seqErr } = await db.rpc("sync_offer_id_seq");
if (seqErr) throw new Error(`sync_offer_id_seq: ${seqErr.message}`);
console.log("done");
