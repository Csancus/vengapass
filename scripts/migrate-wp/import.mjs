#!/usr/bin/env node
// Maps the JSON files written by export.mjs onto the Supabase schema (supabase/schema.sql) and writes them.
//
//   node scripts/migrate-wp/import.mjs --dry-run [--in <dir>]      # plan only: counts + redacted samples, no network
//   SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/migrate-wp/import.mjs [--in <dir>]
//
// Flags:
//   --in <dir>              input folder (default scripts/migrate-wp/data)
//   --form5 <file>          Fluent Form 5 definition (default <in>/form5.json); holds the contract text
//   --dry-run               no writes, no downloads
//   --overwrite             update rows that already exist (default: insert missing rows only, so
//                           anything changed in the new app since a previous run is kept)
//   --only a,b              only these steps: taxonomy,media,vendors,users,offers,orders,payouts,applications
//   --bucket <name>         Storage bucket for media (default "media", env MIGRATION_BUCKET)
//   --no-media              keep the old image URLs, do not download anything
//   --commission <n>        commission % for migrated vendors (default 30, the old WP contract)
//   --validity-days <n>     voucher validity (default 90)
//   --default-vendor <slug> vendor for products whose author cannot be resolved
//   --include-admins        also migrate WP administrators (as role admin); default: skipped
//   --no-guest-users        do not create cliente accounts for guest checkout e-mails
//   --all-applications      keep every Form 3 entry (default: the latest one per e-mail)
//   --approved-tag <regex>  FluentCRM tag meaning "approved, contract sent" (default "aprob|contrato enviado")
//   --samples <n>           sample rows per table in the dry-run output (default 2)
import path from "node:path";
import {
  parseArgs, readJson, asList, DEFAULT_DATA_DIR, htmlToText, htmlToSections, norm, slugify, shortTitle, sha256, newToken,
  wpDate, money, meta, textToSection, CATEGORIES, CATEGORY_SLUGS, ZONES, guessZone, guessZones, sectorToCategory, redact,
} from "./lib.mjs";

const args = parseArgs();
const IN = path.resolve(String(args.in ?? DEFAULT_DATA_DIR));
const DRY = !!args["dry-run"];
const OVERWRITE = !!args.overwrite;
const ONLY = args.only ? new Set(String(args.only).split(",")) : null;
const step = (name) => !ONLY || ONLY.has(name);
const BUCKET = String(args.bucket ?? process.env.MIGRATION_BUCKET ?? "media");
const MEDIA = !args["no-media"];
const COMMISSION = Number(args.commission ?? 30);
const VALIDITY_DAYS = Number(args["validity-days"] ?? 90);
const DEFAULT_VENDOR = args["default-vendor"] ? String(args["default-vendor"]) : undefined;
const INCLUDE_ADMINS = !!args["include-admins"];
const GUEST_USERS = !args["no-guest-users"];
const ALL_APPS = !!args["all-applications"];
const SAMPLES = Number(args.samples ?? 2);
// FluentCRM tag that marked an approved (contract sent, not yet signed) applicant.
const APPROVED_TAG = new RegExp(String(args["approved-tag"] ?? "aprob|contrato enviado"), "i");

// ---------- load ----------
const load = (name) => readJson(path.join(IN, `${name}.json`));
const src = {
  vendors: asList(load("vendors")),
  users: asList(load("users")),
  products: asList(load("products")),
  productAuthors: asList(load("product_authors")),
  orders: asList(load("orders")),
  commissions: asList(load("commissions")),
  entries3: asList(load("entries3")),
  entries5: asList(load("entries5")),
  crm: asList(load("crm")),
  form5: readJson(path.resolve(String(args.form5 ?? path.join(IN, "form5.json")))),
};

const stats = {};
const inc = (k, n = 1) => (stats[k] = (stats[k] ?? 0) + n);
const warnings = [];
const warn = (m) => warnings.push(m);

const lower = (s) => String(s ?? "").trim().toLowerCase();
const clean = (s) => (s === undefined || s === null ? undefined : String(s).trim() || undefined);

// ---------- indexes ----------
const userById = new Map(src.users.map((u) => [u.id, u]));
const productById = new Map(src.products.map((p) => [p.id, p]));
const vendorByWpId = new Map(src.vendors.map((v) => [v.id, v]));

function parseEntries(list) {
  return list
    .map((e) => {
      let r = e.response;
      if (typeof r === "string") {
        try { r = JSON.parse(r); } catch { r = {}; }
      }
      r = { ...(r ?? {}) };
      delete r.password; // Form 5 stored the plain-text account password: never carried over.
      for (const k of Object.keys(r)) if (k.startsWith("_") || k.startsWith("__")) delete r[k];
      return { id: e.id, createdAt: wpDate(e.created_at, false), ip: e.ip, browser: e.browser, device: e.device, userId: Number(e.user_id) || 0, r };
    })
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}
const f3 = parseEntries(src.entries3);
const f5 = parseEntries(src.entries5);
const groupByEmail = (list) => {
  const m = new Map();
  for (const e of list) {
    const k = lower(e.r.email);
    if (!k) continue;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(e); // already newest first
  }
  return m;
};
const f3ByEmail = groupByEmail(f3);
const f5ByEmail = groupByEmail(f5);
const crmByEmail = new Map(src.crm.map((s) => [lower(s.email), s]));

// Contract text = the big custom_html block of Form 5 (the version live at export time).
function contractFromForm5(def) {
  if (!def) return "";
  let fields = def.form_fields ?? def.fields;
  if (typeof fields === "string") {
    try { fields = JSON.parse(fields); } catch { fields = {}; }
  }
  const htmls = [];
  const walk = (arr) => {
    for (const f of arr ?? []) {
      if (f?.element === "custom_html" && f.settings?.html_codes) htmls.push(f.settings.html_codes);
      for (const c of f?.columns ?? []) walk(c.fields);
    }
  };
  walk(fields?.fields ?? fields);
  const longest = htmls.sort((a, b) => b.length - a.length)[0] ?? "";
  return htmlToText(longest);
}
const CONTRACT_TEXT = contractFromForm5(src.form5);
if (!CONTRACT_TEXT && f5.length) warn("form5.json missing or without contract HTML: signed contracts are imported without text.");

const joinAddr = (a) => (a && typeof a === "object" ? [a.address_line_1, a.address_line_2, [a.zip, a.city].filter(Boolean).join(" "), a.state].map(clean).filter(Boolean).join(", ") : clean(a));
const personName = (n) => (n && typeof n === "object" ? [n.first_name, n.middle_name, n.last_name].map(clean).filter(Boolean).join(" ") : clean(n));
const looksPersonalId = (s) => /^(\d{8}[A-Z]|[XYZ]\d{7}[A-Z])$/i.test(String(s ?? "").replace(/[\s.-]/g, ""));

// ---------- product → vendor ----------
const authorByProduct = new Map(src.productAuthors.map((p) => [p.id, p.author]));
const vendorByProductFromCommissions = new Map(src.commissions.map((c) => [c.product_id, c.vendor_id]));
const hostToken = (u) => {
  try {
    return new URL(/^https?:/.test(u) ? u : `https://${u}`).hostname.replace(/^www\./, "").split(".")[0];
  } catch {
    return "";
  }
};
function vendorOfProduct(p) {
  const tryId = (id, how) => {
    const v = vendorByWpId.get(Number(id));
    if (v) inc(`offers: vendor via ${how}`);
    return v;
  };
  const v =
    tryId(authorByProduct.get(p.id), "post author") ??
    tryId(vendorByProductFromCommissions.get(p.id), "commissions");
  if (v) return v;
  const text = norm(`${p.name} ${p.description} ${p.short_description}`).replace(/\s+/g, "");
  const hits = src.vendors.filter((x) => {
    const name = norm(x.shop_name).replace(/\s+/g, "");
    const host = hostToken(x.store_url);
    return (name.length >= 5 && text.includes(name)) || (host.length >= 5 && text.includes(host));
  });
  if (hits.length === 1) {
    inc("offers: vendor via name/web found in description");
    return hits[0];
  }
  if (DEFAULT_VENDOR) {
    const d = src.vendors.find((x) => x.shop_slug === DEFAULT_VENDOR);
    if (d) {
      inc("offers: vendor via --default-vendor");
      return d;
    }
  }
  if (src.vendors.length === 1) {
    inc("offers: vendor via only vendor");
    return src.vendors[0];
  }
  return undefined;
}

// ---------- plan ----------
const plan = { categories: CATEGORIES, zones: ZONES, media: [], vendors: [], users: [], offers: [], orders: [], order_items: [], vouchers: [], payouts: [], partner_records: [] };

// Products first: they decide vendor categories and coordinates.
const productVendor = new Map();
for (const p of src.products) {
  const v = vendorOfProduct(p);
  if (v) productVendor.set(p.id, v);
}

const vendorSlugOf = (v) => v.shop_slug || slugify(v.shop_name || v.display_name || `vendor-${v.id}`);
const vendorEmail = (v) => lower(v.email || userById.get(v.id)?.email);
const vendorBySlug = new Map();

function coordsOf(p) {
  const lat = parseFloat(meta(p, "_wpgmp_metabox_latitude"));
  const lng = parseFloat(meta(p, "_wpgmp_metabox_longitude"));
  if (Number.isFinite(lat) && Number.isFinite(lng) && (lat || lng)) return { lat, lng };
  const sl = meta(p, "service_location");
  if (sl && Number.isFinite(sl.lat) && Number.isFinite(sl.lng) && (sl.lat || sl.lng)) return { lat: sl.lat, lng: sl.lng };
  return undefined;
}

const VENDOR_STATUS = { active: "activo", approved: "activo", pending: "pendiente", inactive: "suspendido", disabled: "suspendido", denied: "suspendido" };

for (const v of src.vendors) {
  const slug = vendorSlugOf(v);
  const email = vendorEmail(v);
  const sig = f5ByEmail.get(email)?.[0]?.r;
  const app = f3ByEmail.get(email)?.[0]?.r;
  const products = src.products.filter((p) => productVendor.get(p.id) === v);
  const prodCats = products.flatMap((p) => p.categories.map((c) => c.slug)).filter((c) => CATEGORY_SLUGS.has(c));
  const category = mostCommon(prodCats) ?? sectorToCategory(app?.Sector) ?? "experiencias";
  const coords = products.map(coordsOf).find(Boolean);
  const statusRaw = typeof v.status === "object" ? v.status?.value : v.status;
  const row = {
    slug,
    name: clean(v.shop_name) ?? clean(v.display_name) ?? slug,
    category,
    zone: guessZone(v.store_city, v.store_address, v.store_address2, app?.Direccion?.city),
    address: [v.store_address, v.store_address2, [v.store_postcode, v.store_city].map(clean).filter(Boolean).join(" ")].map(clean).filter(Boolean).join(", ") || null,
    phone: clean(v.store_phone) ?? clean(sig?.telefono_empresa) ?? clean(app?.telefono_personal) ?? null,
    web: clean(v.store_url) ?? clean(sig?.p_gina_web) ?? clean(app?.web) ?? null,
    instagram: clean(app?.instagram ?? app?.Instagram ?? sig?.instagram) ?? null,
    facebook: clean(app?.facebook ?? app?.Facebook_1 ?? sig?.facebook) ?? null,
    description: htmlToText(v.shop_description || v.seller_info) || clean(app?.Descripci_n_breve_del_negocio) || null,
    status: VENDOR_STATUS[lower(statusRaw)] ?? "pendiente",
    commission: COMMISSION,
    tax_name: clean(sig?.nombre_de_la_empresa) ?? null,
    tax_id: clean(sig?.input_text) ?? null,
    lat: coords?.lat ?? null,
    lng: coords?.lng ?? null,
    created_at: wpDate(v.registered, false),
  };
  if (!row.zone) inc("vendors: zone not recognised (null)");
  if (!sig) inc("vendors: no signed Form 5 (tax data empty)");
  vendorBySlug.set(slug, row);
  plan.vendors.push(row);
}

function mostCommon(list) {
  const c = {};
  for (const x of list) c[x] = (c[x] ?? 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0];
}

// Offers
const OFFER_STATUS = { publish: "publicada", pending: "pendiente", draft: "borrador", private: "pausada", future: "pendiente" };
const offerBySlug = new Map();
for (const p of src.products) {
  const v = productVendor.get(p.id);
  if (!v) {
    inc("offers: SKIPPED, vendor unknown (use --default-vendor)");
    continue;
  }
  if (p.status === "trash") {
    inc("offers: SKIPPED, in trash");
    continue;
  }
  const price = money(p.price) ?? money(p.sale_price) ?? money(p.regular_price);
  if (!(price > 0)) {
    inc("offers: SKIPPED, no price");
    continue;
  }
  const original = Math.max(price, money(p.regular_price) ?? price);
  const vendor = vendorBySlug.get(vendorSlugOf(v));
  let sections = htmlToSections(p.description);
  const conditions = [];
  sections = sections.filter((s) => {
    if (!/condici/i.test(s.title ?? "")) return true;
    conditions.push(...(s.list ?? (s.body ?? "").split("\n").filter(Boolean)));
    return false;
  });
  // On the old site the short description held the "Condiciones del Vengapass" bullet list.
  const short = textToSection("", htmlToText(p.short_description));
  let summary;
  if (short?.list) conditions.push(...short.list);
  else summary = short?.body?.replace(/\s*\n+\s*/g, " ");
  if (!summary) {
    const first = (sections.find((s) => s.body)?.body ?? "").replace(/\s*\n+\s*/g, " ");
    summary = first.length > 300 ? first.slice(0, 300).replace(/[^.!?]*$/, "").trim() || first.slice(0, 297) + "…" : first;
  }
  const cat = p.categories.map((c) => c.slug).find((c) => CATEGORY_SLUGS.has(c)) ?? vendor.category;
  const zones = guessZones(p.name, meta(p, "_wpgmp_location_city"), meta(p, "_wpgmp_location_address"));
  if (!zones.length && vendor.zone) zones.push(vendor.zone);
  const images = [...new Set(p.images.map((i) => i.src).filter(Boolean))];
  plan.media.push(...images);
  const row = {
    slug: p.slug, // identical slug: /producto/{slug} keeps working
    vendor_slug: vendor.slug,
    category: cat,
    zones: zones.slice(0, 4),
    title: decodeTitle(p.name),
    short_title: shortTitle(p.name),
    summary: summary || null,
    sections,
    conditions,
    tags: [],
    images,
    price,
    original_price: original,
    validity_days: VALIDITY_DAYS,
    stock: p.manage_stock && Number.isFinite(p.stock_quantity) ? p.stock_quantity : null,
    featured: !!p.featured,
    status: OFFER_STATUS[p.status] ?? "borrador",
    created_at: wpDate(p.date_created_gmt) ?? wpDate(p.date_created, false),
    updated_at: wpDate(p.date_modified_gmt) ?? wpDate(p.date_modified, false),
  };
  if (!zones.length) inc("offers: no zone recognised");
  if (coordsOf(p)) inc("offers: coordinates found (stored on the vendor: offers have no lat/lng)");
  offerBySlug.set(row.slug, row);
  plan.offers.push(row);
}
function decodeTitle(s) {
  return htmlToText(s).replace(/\s+/g, " ");
}
plan.media = [...new Set(plan.media)];

// Users + profiles
const ROLE_RANK = { admin: 5, editor: 4, colaborador: 3, empleado: 2, cliente: 1 };
function mapRole(roles = []) {
  const r = roles.map(lower);
  if (r.includes("administrator")) return "admin";
  if (r.some((x) => ["editor", "shop_manager"].includes(x))) return "editor";
  if (r.some((x) => ["vendor", "pending_vendor", "wcfm_vendor", "seller"].includes(x))) return "colaborador";
  return "cliente"; // customer, subscriber, author, contributor…
}
const usersByEmail = new Map();
function addUser(u) {
  if (!u.email) return inc("users: SKIPPED, no e-mail");
  const cur = usersByEmail.get(u.email);
  if (!cur) return usersByEmail.set(u.email, u);
  if (ROLE_RANK[u.role] > ROLE_RANK[cur.role]) cur.role = u.role;
  cur.vendor_slug ??= u.vendor_slug;
  cur.name ??= u.name;
  cur.wp_user_id ??= u.wp_user_id;
}
for (const u of src.users) {
  let role = mapRole(u.roles);
  const v = vendorByWpId.get(u.id);
  if (v) role = ROLE_RANK[role] > ROLE_RANK.colaborador ? role : "colaborador";
  if (role === "admin" && !INCLUDE_ADMINS) {
    inc("users: SKIPPED, WP administrator (use --include-admins)");
    continue;
  }
  addUser({ email: lower(u.email), name: clean(u.name) ?? personName(u), role, vendor_slug: v ? vendorSlugOf(v) : undefined, wp_user_id: u.id, source: "wp-user" });
}
for (const v of src.vendors) {
  if (userById.has(v.id) && usersByEmail.has(vendorEmail(v))) continue;
  addUser({ email: vendorEmail(v), name: clean(v.display_name), role: "colaborador", vendor_slug: vendorSlugOf(v), wp_user_id: v.id, source: "wc-vendor" });
}

// Orders, order items, vouchers
const ORDER_STATUS = { completed: "pagado", processing: "pagado", refunded: "reembolsado", pending: "pendiente", "on-hold": "pendiente" };
function orderSource(o) {
  const type = lower(meta(o, "_wc_order_attribution_source_type"));
  const utm = lower(meta(o, "_wc_order_attribution_utm_source"));
  if (type === "organic") return "seo";
  if (type === "utm") {
    if (/google|gads|adwords/.test(utm)) return "google-ads";
    if (/facebook|instagram|meta|fb|ig/.test(utm)) return "meta-ads";
    if (/mail|newsletter|crm/.test(utm)) return "email";
  }
  return "directo"; // typein, referral, admin, unknown
}
// PDF Product Vouchers stores, per line item, meta `_yeepdf_voucher_id`: value = voucher post id,
// display_value = "<CODE> - <product name>". The code is the leading upper-case token (must contain a letter,
// so the numeric post id is never mistaken for a code).
const VOUCHER_RE = /^\s*(?:voucher\W*)?([A-Z0-9]{4,}(?:-[A-Z0-9]{2,})*)\b/i;
function voucherCodes(li) {
  const codes = [];
  for (const m of li.meta_data ?? []) {
    if (!/voucher/i.test(`${m.key} ${m.display_key ?? ""}`)) continue;
    for (const part of String(m.display_value ?? "").split(/[,\n]|<br\s*\/?>/)) {
      const hit = htmlToText(part).match(VOUCHER_RE);
      if (hit && /[A-Z]/i.test(hit[1]) && hit[1] === hit[1].toUpperCase()) codes.push(hit[1]);
    }
  }
  return [...new Set(codes)];
}

const itemKey = new Map();
for (const o of src.orders) {
  const status = ORDER_STATUS[o.status];
  if (!status) {
    inc(`orders: SKIPPED, status ${o.status}`);
    continue;
  }
  const email = lower(o.billing?.email);
  if (!email) {
    inc("orders: SKIPPED, no billing e-mail");
    continue;
  }
  const id = String(o.number || o.id);
  const customerName = [o.billing?.first_name, o.billing?.last_name].map(clean).filter(Boolean).join(" ") || null;
  const createdAt = wpDate(o.date_created_gmt) ?? wpDate(o.date_created, false);
  const wpCustomer = o.customer_id ? userById.get(o.customer_id) : undefined;
  const customerEmail = wpCustomer ? lower(wpCustomer.email) : email;
  if (!wpCustomer && GUEST_USERS) addUser({ email, name: customerName ?? undefined, role: "cliente", source: "guest-order" });
  const utmSource = meta(o, "_wc_order_attribution_utm_source");
  plan.orders.push({
    id,
    customer_email: customerEmail,
    email,
    customer_name: customerName,
    total: money(o.total) ?? 0,
    status,
    source: orderSource(o),
    utm: utmSource ? { source: utmSource, wp_order_id: o.id } : { wp_order_id: o.id },
    gift: false,
    created_at: createdAt,
  });
  for (const li of o.line_items ?? []) {
    const product = productById.get(li.product_id);
    const offer = product ? offerBySlug.get(product.slug) : undefined;
    const codes = voucherCodes(li);
    if (!codes.length) inc("vouchers: line items without a voucher code");
    if (!offer) {
      inc("order_items: SKIPPED, product no longer exists / not migrated");
      if (codes.length) inc("vouchers: SKIPPED, offer missing (offer_id is required)", codes.length);
      continue;
    }
    const qty = Math.min(10, Math.max(1, Number(li.quantity) || 1));
    if (Number(li.quantity) > 10) warn(`order ${id}: quantity > 10 clamped to 10`);
    const unit = Math.round((((money(li.total) ?? 0) + (money(li.total_tax) ?? 0)) / (Number(li.quantity) || 1)) * 100) / 100;
    const k = `${id}|${offer.slug}`;
    if (itemKey.has(k)) itemKey.get(k).qty = Math.min(10, itemKey.get(k).qty + qty);
    else {
      const row = { order_id: id, offer_slug: offer.slug, qty, unit_price: unit };
      itemKey.set(k, row);
      plan.order_items.push(row);
    }
    const expires = new Date(new Date(createdAt ?? Date.now()).getTime() + offer.validity_days * 864e5).toISOString();
    for (const code of codes) {
      plan.vouchers.push({
        code,
        order_id: id,
        offer_slug: offer.slug,
        vendor_slug: offer.vendor_slug,
        customer_email: customerEmail,
        holder: customerName ?? email,
        status: status === "reembolsado" ? "reembolsado" : new Date(expires) < new Date() ? "caducado" : "activo",
        expires_at: expires,
        created_at: createdAt,
      });
    }
  }
}

// Payouts (WC Vendors commissions, aggregated per vendor and month)
const payoutMap = new Map();
for (const c of src.commissions) {
  const st = lower(c.status);
  if (!["due", "paid"].includes(st)) {
    inc(`payouts: commission rows skipped (status ${st || "?"})`);
    continue;
  }
  const v = vendorByWpId.get(Number(c.vendor_id));
  if (!v) {
    inc("payouts: commission rows skipped (vendor not in vendors.json)");
    continue;
  }
  const period = String(c.time ?? "").slice(0, 7);
  if (!/^\d{4}-\d\d$/.test(period)) {
    inc("payouts: commission rows skipped (no date)");
    continue;
  }
  const net = (money(c.total_due) ?? 0) + (money(c.tax) ?? 0) + (money(c.total_shipping) ?? 0);
  const order = src.orders.find((o) => o.id === c.order_id);
  const li = order?.line_items?.find((l) => l.product_id === c.product_id);
  let gross = li ? (money(li.total) ?? 0) + (money(li.total_tax) ?? 0) : undefined;
  if (gross === undefined) {
    inc("payouts: gross unknown (order line missing), gross = net");
    gross = net;
  }
  const key = `${vendorSlugOf(v)}|${period}`;
  const p = payoutMap.get(key) ?? { vendor_slug: vendorSlugOf(v), period, gross: 0, commission: 0, net: 0, vouchers: 0, allPaid: true, paid_at: null };
  p.gross += gross;
  p.net += net;
  p.vouchers += Number(c.qty) || 1;
  if (st !== "paid") p.allPaid = false;
  else p.paid_at = wpDate(c.time, false);
  payoutMap.set(key, p);
}
for (const p of payoutMap.values()) {
  const r2 = (n) => Math.round(n * 100) / 100;
  plan.payouts.push({
    vendor_slug: p.vendor_slug, period: p.period, gross: r2(p.gross), net: r2(p.net), commission: r2(Math.max(0, p.gross - p.net)),
    vouchers: p.vouchers, status: p.allPaid ? "pagado" : "pendiente", paid_at: p.allPaid ? p.paid_at : null,
  });
}

// Partner applications (Fluent Form 3) + signed contracts (Fluent Form 5)
const vendorSlugByEmail = new Map(src.vendors.map((v) => [vendorEmail(v), vendorSlugOf(v)]));
const emails = new Set([...f3ByEmail.keys(), ...f5ByEmail.keys()]);
for (const email of emails) {
  const apps = f3ByEmail.get(email) ?? [];
  const sig = f5ByEmail.get(email)?.[0];
  if (apps.length > 1 && !ALL_APPS) inc("applications: older duplicate Form 3 entries dropped (same e-mail)", apps.length - 1);
  const list = ALL_APPS ? apps : apps.slice(0, 1);
  if (!list.length && sig) list.push(null); // signed without a Form 3 entry
  const tags = (crmByEmail.get(email)?.tags ?? []).map((t) => lower(t.title ?? t.slug));
  list.forEach((e3, i) => {
    const r = e3?.r ?? {};
    const s = i === 0 ? sig?.r : undefined;
    const signed = !!s || tags.some((t) => /contrato firmado/.test(t));
    const approved = !signed && tags.some((t) => APPROVED_TAG.test(t));
    const status = signed ? "firmada" : approved ? "aprobada" : "nueva";
    const name = r.nombre ?? s?.names ?? {};
    const addr = r.Direccion ?? s?.Direccion ?? {};
    const contract = s
      ? {
          version: "wp-form5",
          textHash: sha256(CONTRACT_TEXT),
          text: CONTRACT_TEXT,
          legalName: clean(s.nombre_de_la_empresa) ?? "",
          taxId: clean(s.input_text) ?? "",
          fiscalAddress: joinAddr(s.Direccion) ?? "",
          iban: "",
          signerName: personName(s.names) ?? "",
          signerId: looksPersonalId(s.input_text) ? clean(s.input_text) : "",
          signature: "", // Form 5 had no signature pad, only the CONFORMIDAD checkbox (see consent)
          ip: clean(sig.ip) ?? "",
          userAgent: [sig.browser, sig.device].map(clean).filter(Boolean).join(" / "),
          signedAt: sig.createdAt ?? "",
          source: "wp-fluentform-5",
          wpEntryId: sig.id,
          consent: [].concat(s.checkbox_1 ?? s.checkbox ?? []).map(String).join(" | "),
        }
      : undefined;
    const rec = {
      id: e3 ? `wp-ff3-${e3.id}` : `wp-ff5-${sig.id}`,
      createdAt: (e3 ?? sig).createdAt ?? new Date().toISOString(),
      status,
      firstName: clean(name.first_name) ?? "",
      lastName: clean(name.last_name) ?? "",
      company: clean(r.nombre_de_la_empresa ?? s?.nombre_de_la_empresa) ?? "",
      email,
      phone: clean(r.telefono_personal ?? s?.telefono_personal_1 ?? s?.telefono_empresa) ?? "",
      sector: sectorToCategory(r.Sector) ?? (vendorBySlug.get(vendorSlugByEmail.get(email))?.category ?? "experiencias"),
      address: clean(addr.address_line_1),
      city: clean(addr.city) ?? "",
      state: clean(addr.state),
      zip: clean(addr.zip),
      country: clean(r.Pais ?? s?.pais ?? addr.country),
      web: clean(r.web ?? s?.p_gina_web ?? s?.web),
      instagram: clean(r.instagram ?? r.Instagram ?? s?.instagram),
      facebook: clean(r.facebook ?? r.Facebook_1 ?? s?.facebook),
      description: clean(r.Descripci_n_breve_del_negocio) ?? "",
      lang: "es",
      token: status === "aprobada" ? newToken() : undefined, // lets the admin resend the new contract link
      contract,
      vendorSlug: vendorSlugByEmail.get(email),
      commission: signed ? COMMISSION : undefined,
      wpSource: { form3EntryId: e3?.id, form5EntryId: s ? sig.id : undefined, crmTags: tags },
    };
    if (!r.Sector && !rec.vendorSlug) inc("applications: sector unknown, defaulted to experiencias");
    plan.partner_records.push({ id: rec.id, kind: "application", status, token: rec.token ?? null, data: rec, created_at: rec.createdAt });
  });
}

plan.users = [...usersByEmail.values()];

// ---------- dry run ----------
const counts = () =>
  Object.fromEntries(Object.entries(plan).map(([k, v]) => [k === "media" ? "media (images to copy)" : k, v.length]));

if (DRY) {
  console.log(`DRY RUN — input ${IN}\nNothing is written or downloaded.\n`);
  console.log("Rows per table:");
  console.table(counts());
  console.log("By status:");
  const by = (rows, f) => rows.reduce((a, r) => ((a[f(r)] = (a[f(r)] ?? 0) + 1), a), {});
  console.log("  vendors:      ", by(plan.vendors, (r) => r.status));
  console.log("  users (role): ", by(plan.users, (r) => r.role));
  console.log("  offers:       ", by(plan.offers, (r) => r.status));
  console.log("  orders:       ", by(plan.orders, (r) => r.status));
  console.log("  applications: ", by(plan.partner_records, (r) => r.status));
  console.log("\nNotes:");
  for (const [k, v] of Object.entries(stats).sort()) console.log(`  ${String(v).padStart(4)}  ${k}`);
  for (const w of warnings) console.log(`  ! ${w}`);
  if (SAMPLES > 0) {
    console.log(`\nSamples (personal fields redacted):`);
    const show = (name, rows, keep) => {
      if (!rows.length) return;
      console.log(`\n— ${name}`);
      for (const r of rows.slice(0, SAMPLES)) console.log(JSON.stringify(redact(r, keep), null, 1).replace(/\n\s*/g, " "));
    };
    const keepOffer = new Set(["slug", "title", "short_title", "summary", "text", "description"]);
    show("vendors", plan.vendors);
    show("users / profiles", plan.users);
    show("offers", plan.offers.map((o) => ({ ...o, images: `${o.images.length} images`, conditions: `${o.conditions.length} items`, sections: o.sections.map((s) => ({ title: s.title, ...(s.list ? { list: s.list.length + " items" } : { body: (s.body ?? "").length + " chars" }) })) })), keepOffer);
    show("orders", plan.orders);
    show("order_items", plan.order_items, new Set(["slug"]));
    show("vouchers", plan.vouchers);
    show("payouts", plan.payouts);
    show("partner_records", plan.partner_records.map((r) => ({ ...r, data: { ...r.data, contract: r.data.contract ? { ...r.data.contract, text: `${r.data.contract.text.length} chars` } : undefined } })));
  }
  process.exit(0);
}

// ---------- real run ----------
const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("Missing SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY. Use --dry-run to only preview.");
  process.exit(1);
}
const { createClient } = await import("@supabase/supabase-js");
const sb = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

const summary = {};
const chunk = (arr, n = 200) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

/** Upsert; without --overwrite existing rows are left untouched (insert missing only). */
async function write(table, rows, onConflict, { forceIgnore = false, forceUpdate = false } = {}) {
  const s = (summary[table] ??= { planned: 0, sent: 0, errors: 0 });
  s.planned += rows.length;
  for (const part of chunk(rows)) {
    const { error } = await sb.from(table).upsert(part, { onConflict, ignoreDuplicates: forceUpdate ? false : forceIgnore || !OVERWRITE });
    if (error) {
      s.errors += part.length;
      console.error(`  ✗ ${table}: ${error.message}`);
    } else s.sent += part.length;
  }
}

async function idMap(table, keyCol, keys, cols = `id,${keyCol}`) {
  const m = new Map();
  for (const part of chunk([...new Set(keys)], 100)) {
    const { data, error } = await sb.from(table).select(cols).in(keyCol, part);
    if (error) throw new Error(`${table}: ${error.message}`);
    for (const r of data) m.set(r[keyCol], r.id);
  }
  return m;
}

console.log(`Import into ${SUPABASE_URL}${OVERWRITE ? " (overwrite mode)" : ""}`);

// 1. taxonomy (FK targets for vendors/offers). Never overwrites the curated rows.
if (step("taxonomy")) {
  await write("categories", CATEGORIES, "slug", { forceIgnore: true });
  await write("zones", ZONES, "slug", { forceIgnore: true });
}

// 2. media → Storage, then rewrite image URLs on the offers
const urlMap = new Map();
if (step("media") && MEDIA && plan.media.length) {
  const { error: be } = await sb.storage.getBucket(BUCKET);
  if (be) {
    const { error } = await sb.storage.createBucket(BUCKET, { public: true });
    if (error) console.error(`  ✗ bucket ${BUCKET}: ${error.message}`);
  }
  const s = (summary[`storage:${BUCKET}`] = { planned: plan.media.length, sent: 0, errors: 0 });
  for (const url of plan.media) {
    try {
      const u = new URL(url);
      const rel = u.pathname.includes("/wp-content/uploads/") ? u.pathname.split("/wp-content/uploads/")[1] : u.pathname.replace(/^\/+/, "");
      const key = `wp/${decodeURIComponent(rel)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const { error } = await sb.storage.from(BUCKET).upload(key, buf, { contentType: res.headers.get("content-type") ?? undefined, upsert: true });
      if (error) throw new Error(error.message);
      urlMap.set(url, sb.storage.from(BUCKET).getPublicUrl(key).data.publicUrl);
      s.sent++;
    } catch (e) {
      s.errors++;
      console.error(`  ✗ media ${url}: ${e.message} (old URL kept)`);
    }
  }
}
for (const o of plan.offers) o.images = o.images.map((u) => urlMap.get(u) ?? u);

// 3. vendors
let vendorIds = new Map();
if (step("vendors")) await write("vendors", plan.vendors, "slug");
vendorIds = await idMap("vendors", "slug", plan.vendors.map((v) => v.slug));

// 4. auth users + profiles
const userIds = new Map();
if (step("users")) {
  for (let page = 1; ; page++) {
    const { data, error } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`listUsers: ${error.message}`);
    for (const u of data.users) if (u.email) userIds.set(lower(u.email), u.id);
    if (data.users.length < 1000) break;
  }
  const created = new Set();
  const s = (summary["auth.users"] = { planned: plan.users.length, sent: 0, errors: 0, existing: 0 });
  for (const u of plan.users) {
    if (userIds.has(u.email)) {
      s.existing++;
      continue;
    }
    const { data, error } = await sb.auth.admin.createUser({ email: u.email, email_confirm: true, user_metadata: { name: u.name, wp_user_id: u.wp_user_id, migrated_from: "wordpress" } });
    if (error) {
      s.errors++;
      console.error(`  ✗ auth user: ${error.message}`);
      continue;
    }
    userIds.set(u.email, data.user.id);
    created.add(u.email);
    s.sent++;
  }
  // The on_auth_user_created trigger already inserted a 'cliente' profile: set role/vendor/name.
  const profiles = plan.users
    .filter((u) => userIds.has(u.email) && (OVERWRITE || created.has(u.email)))
    .map((u) => ({ id: userIds.get(u.email), name: u.name ?? null, role: u.role, vendor_id: u.vendor_slug ? vendorIds.get(u.vendor_slug) ?? null : null }));
  await write("profiles", profiles, "id", { forceUpdate: true });
} else {
  for (let page = 1; ; page++) {
    const { data, error } = await sb.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) break;
    for (const u of data.users) if (u.email) userIds.set(lower(u.email), u.id);
    if (data.users.length < 1000) break;
  }
}

// 5. offers
const strip = (o, keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
if (step("offers")) {
  const rows = plan.offers.map((o) => ({ ...strip(o, ["vendor_slug"]), vendor_id: vendorIds.get(o.vendor_slug) })).filter((o) => o.vendor_id);
  await write("offers", rows, "slug");
}
const offerIds = await idMap("offers", "slug", plan.offers.map((o) => o.slug));

// 6. orders, order items, vouchers
if (step("orders")) {
  await write("orders", plan.orders.map((o) => ({ ...strip(o, ["customer_email"]), customer_id: userIds.get(o.customer_email) ?? null })), "id");
  await write(
    "order_items",
    plan.order_items.filter((i) => offerIds.has(i.offer_slug)).map((i) => ({ order_id: i.order_id, offer_id: offerIds.get(i.offer_slug), qty: i.qty, unit_price: i.unit_price })),
    "order_id,offer_id",
  );
  await write(
    "vouchers",
    plan.vouchers
      .filter((v) => offerIds.has(v.offer_slug) && vendorIds.has(v.vendor_slug))
      .map((v) => ({
        ...strip(v, ["offer_slug", "vendor_slug", "customer_email"]),
        offer_id: offerIds.get(v.offer_slug),
        vendor_id: vendorIds.get(v.vendor_slug),
        customer_id: userIds.get(v.customer_email) ?? null,
      })),
    "code",
  );
}

// 7. payouts
if (step("payouts")) {
  await write("payouts", plan.payouts.filter((p) => vendorIds.has(p.vendor_slug)).map((p) => ({ ...strip(p, ["vendor_slug"]), vendor_id: vendorIds.get(p.vendor_slug) })), "vendor_id,period");
}

// 8. partner applications (+ signed contracts) — the app edits these, so existing rows are kept unless --overwrite
if (step("applications")) await write("partner_records", plan.partner_records, "id");

console.log("\nSummary (planned = rows mapped, sent = accepted by Supabase; without --overwrite existing rows are skipped silently):");
console.table(summary);
console.log("\nNotes:");
for (const [k, v] of Object.entries(stats).sort()) console.log(`  ${String(v).padStart(4)}  ${k}`);
for (const w of warnings) console.log(`  ! ${w}`);
const failed = Object.values(summary).some((s) => s.errors);
process.exit(failed ? 1 : 0);
