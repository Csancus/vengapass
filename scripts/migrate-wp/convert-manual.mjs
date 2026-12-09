#!/usr/bin/env node
// Converts the files you can download by hand from WP-admin into the JSON files import.mjs reads
// (the same shapes export.mjs writes from the REST API). Use it when the REST export is not possible.
//
//   node scripts/migrate-wp/convert-manual.mjs --from <folder> [--out <dir>]
//
// Inputs (found in --from by content, or given one by one):
//   --xml <file>          Tools › Export › All content (WordPress WXR .xml)
//   --forms <a.json,b.json>  Fluent Forms › Entries › Export (JSON). Form 3 / Form 5 told apart by form_id.
//   --commissions <file>  WC Vendors › Commissions › Export (CSV, ";" separated)
//   --out <dir>           default scripts/migrate-wp/data (git-ignored: it holds personal data)
//
// Writes: products.json, product_authors.json, users.json, vendors.json, orders.json, commissions.json,
//         entries3.json, entries5.json, manifest.json.
//
// What a WXR export cannot contain, and how it is filled in:
//   - WC Vendors shop data (user meta): vendors = authors of products or vendor ids on orders that exist
//     as authors; shop name/phone/web from their Form 5 / Form 3 entry (same e-mail); shop_slug =
//     slug of that name. The old /vendors/{slug} may differ: check vendors.json before importing.
//   - order line items (woocommerce_order_items table): rebuilt from the PDF vouchers (yeepdf_vc_order),
//     which carry order id, product id, price and code.
//   - HPOS orders: only orders WordPress also kept as posts are in the XML.
//   - user roles: admin (id 1) → administrator; product authors / vendor ids → vendor; any other author
//     → administrator, so import.mjs skips them unless --include-admins (no accounts created by guess).
import fs from "node:fs";
import path from "node:path";
import { parseArgs, DEFAULT_DATA_DIR, decodeEntities, slugify } from "./lib.mjs";

const args = parseArgs();
const OUT = path.resolve(String(args.out ?? DEFAULT_DATA_DIR));
const FROM = args.from ? path.resolve(String(args.from)) : undefined;

// ---------- locate inputs ----------
const filesIn = (dir) => (dir && fs.existsSync(dir) ? fs.readdirSync(dir).map((f) => path.join(dir, f)).filter((f) => fs.statSync(f).isFile()) : []);
const candidates = filesIn(FROM);
const pick = (flag, test) => (args[flag] ? String(args[flag]).split(",").map((f) => path.resolve(f)) : candidates.filter(test));
const xmlFiles = pick("xml", (f) => /\.xml$/i.test(f) && fs.readFileSync(f, "utf8").slice(0, 2000).includes("WordPress eXtended RSS"));
const formFiles = pick("forms", (f) => {
  if (!/\.json$/i.test(f)) return false;
  try {
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    return Array.isArray(j) && j[0] && "form_id" in j[0] && "response" in j[0];
  } catch {
    return false;
  }
});
const csvFiles = pick("commissions", (f) => /\.csv$/i.test(f) && /^Pedido;Producto;/i.test(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
if (xmlFiles.length !== 1) {
  console.error(`Need exactly one WordPress .xml export (found ${xmlFiles.length}). Use --from <folder> or --xml <file>.`);
  process.exit(1);
}

// ---------- WXR parsing (regex: WXR is regular, every value is a CDATA or plain text node) ----------
const xml = fs.readFileSync(xmlFiles[0], "utf8");
const cdata = (s) => (s ?? "").replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1");
const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? cdata(m[1]) : "";
};
const tagAll = (block, name) => [...block.matchAll(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g"))].map((m) => m[1]);

const authors = tagAll(xml, "wp:author").map((a) => ({
  id: Number(tag(a, "wp:author_id")),
  login: tag(a, "wp:author_login"),
  email: tag(a, "wp:author_email"),
  display: decodeEntities(tag(a, "wp:author_display_name")),
  first: decodeEntities(tag(a, "wp:author_first_name")),
  last: decodeEntities(tag(a, "wp:author_last_name")),
}));
const authorByLogin = new Map(authors.map((a) => [a.login, a]));

const items = tagAll(xml, "item").map((b) => {
  const meta = {};
  for (const m of tagAll(b, "wp:postmeta")) meta[tag(m, "wp:meta_key")] = tag(m, "wp:meta_value");
  const cats = [...b.matchAll(/<category domain="([^"]+)" nicename="([^"]*)">([\s\S]*?)<\/category>/g)].map((m) => ({
    domain: m[1],
    slug: m[2],
    name: decodeEntities(cdata(m[3])),
  }));
  return {
    id: Number(tag(b, "wp:post_id")),
    type: tag(b, "wp:post_type"),
    status: tag(b, "wp:status"),
    name: decodeEntities(tag(b, "title")),
    slug: tag(b, "wp:post_name"),
    author: tag(b, "dc:creator"),
    parent: Number(tag(b, "wp:post_parent")) || 0,
    date: tag(b, "wp:post_date"),
    dateGmt: tag(b, "wp:post_date_gmt"),
    content: tag(b, "content:encoded"),
    excerpt: tag(b, "excerpt:encoded"),
    url: tag(b, "wp:attachment_url"),
    meta,
    cats,
  };
});
const ofType = (t) => items.filter((i) => i.type === t);
const attachmentUrl = new Map(ofType("attachment").map((a) => [a.id, a.url]));

/** PHP serialize() of a flat int/string array → values. Enough for wcv_vendor_ids / wcv_product_ids. */
const phpList = (s) => [...String(s ?? "").matchAll(/i:\d+;(?:i:(\d+)|s:\d+:"([^"]*)");/g)].map((m) => m[1] ?? m[2]);
const toMetaData = (meta, keep) => Object.entries(meta).filter(([k]) => keep(k)).map(([key, value]) => ({ key, value }));

// ---------- forms ----------
const forms = { 3: [], 5: [] };
for (const f of formFiles) {
  for (const e of JSON.parse(fs.readFileSync(f, "utf8"))) {
    const id = Number(e.form_id);
    if (forms[id]) forms[id].push(e);
  }
}
for (const k of [3, 5]) forms[k].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))); // newest first
const lower = (s) => String(s ?? "").trim().toLowerCase();
const latestByEmail = (list) => {
  const m = new Map();
  for (const e of list) {
    const k = lower(e.response?.email);
    if (k && !m.has(k)) m.set(k, e.response);
  }
  return m;
};
const f3ByEmail = latestByEmail(forms[3]);
const f5ByEmail = latestByEmail(forms[5]);

// ---------- products ----------
const wpProducts = ofType("product");
const products = wpProducts.map((p) => {
  const m = p.meta;
  const imageIds = [m._thumbnail_id, ...String(m._product_image_gallery ?? "").split(",")].map(Number).filter(Boolean);
  const images = [...new Set(imageIds)].map((id) => ({ id, src: attachmentUrl.get(id) })).filter((i) => i.src);
  const stock = Number(m._stock);
  return {
    id: p.id,
    name: p.name,
    slug: p.slug.replace(/__trashed$/, ""),
    status: p.status,
    featured: false,
    description: p.content,
    short_description: p.excerpt,
    price: m._price ?? "",
    regular_price: m._regular_price ?? "",
    sale_price: m._sale_price ?? "",
    manage_stock: m._manage_stock === "yes",
    stock_quantity: Number.isFinite(stock) && m._stock !== "" ? stock : null,
    categories: p.cats.filter((c) => c.domain === "product_cat").map((c) => ({ slug: c.slug, name: c.name })),
    zona: p.cats.filter((c) => c.domain === "zona").map((c) => c.slug),
    images,
    date_created: p.date,
    date_created_gmt: p.dateGmt,
    meta_data: toMetaData(m, (k) => /^_wpgmp_|^_?service_location$|^_purchase_note$/.test(k)),
  };
});
const productIdsByAuthorId = new Map();
const productAuthors = wpProducts.map((p) => {
  const a = authorByLogin.get(p.author);
  if (a && p.status !== "trash") productIdsByAuthorId.set(a.id, [...(productIdsByAuthorId.get(a.id) ?? []), p.id]);
  return { id: p.id, author: a?.id ?? 0 };
});

// ---------- orders (+ line items from vouchers) ----------
const vouchersByOrder = new Map();
for (const v of ofType("yeepdf_vc_order")) {
  const oid = Number(v.meta._order_id);
  if (!oid) continue;
  vouchersByOrder.set(oid, [...(vouchersByOrder.get(oid) ?? []), v]);
}
const subOrders = ofType("shop_order_vendor");
const orderVendorIds = new Set();
const orders = ofType("shop_order").map((o) => {
  const m = o.meta;
  for (const id of phpList(m.wcv_vendor_ids)) orderVendorIds.add(Number(id));
  const byProduct = new Map();
  for (const v of vouchersByOrder.get(o.id) ?? []) {
    const pid = Number(v.meta._product_id);
    const li = byProduct.get(pid) ?? { product_id: pid, quantity: 0, total: 0, total_tax: "0", codes: [] };
    li.quantity++;
    li.total += Number(v.meta._price) || 0;
    li.codes.push(v.meta._code || v.name);
    byProduct.set(pid, li);
  }
  return {
    id: o.id,
    number: String(o.id),
    status: o.status.replace(/^wc-/, ""),
    total: m._order_total ?? "0",
    total_tax: m._order_tax ?? "0",
    customer_id: Number(m._customer_user) || 0,
    date_created: o.date,
    date_created_gmt: o.dateGmt,
    billing: {
      email: m._billing_email ?? "",
      first_name: m._billing_first_name ?? "",
      last_name: m._billing_last_name ?? "",
      phone: m._billing_phone ?? "",
    },
    meta_data: toMetaData(m, (k) => k.startsWith("_wc_order_attribution_")),
    line_items: [...byProduct.values()].map(({ codes, ...li }) => ({
      ...li,
      total: String(li.total),
      meta_data: [{ key: "_yeepdf_voucher_id", display_key: "Voucher", display_value: codes.join(", ") }],
    })),
  };
});
const vendorIdOfOrder = new Map(subOrders.map((s) => [s.parent, Number(s.meta.wcv_vendor_id) || undefined]));
const productIdsOfOrder = new Map(subOrders.map((s) => [s.parent, phpList(s.meta.wcv_product_ids).map(Number)]));

// ---------- users + vendors ----------
const vendorIds = new Set([...productIdsByAuthorId.keys(), ...orderVendorIds]);
const users = authors.map((a) => ({
  id: a.id,
  email: a.email,
  name: a.display,
  first_name: a.first,
  last_name: a.last,
  username: a.login,
  roles: vendorIds.has(a.id) ? ["vendor"] : ["administrator"],
}));
const vendors = authors
  .filter((a) => vendorIds.has(a.id))
  .map((a) => {
    const s = f5ByEmail.get(lower(a.email));
    const app = f3ByEmail.get(lower(a.email));
    const shopName = (s?.nombre_de_la_empresa || app?.nombre_de_la_empresa || a.display || "").trim();
    const addr = (s?.Direccion && typeof s.Direccion === "object" ? s.Direccion : app?.Direccion) ?? {};
    return {
      id: a.id,
      email: a.email,
      display_name: a.display,
      shop_name: shopName,
      shop_slug: slugify(shopName) || `vendor-${a.id}`,
      shop_slug_guessed: true,
      store_url: s?.p_gina_web || app?.web || "",
      store_phone: s?.telefono_empresa || "",
      store_address: addr.address_line_1 ?? "",
      store_address2: addr.address_line_2 ?? "",
      store_city: addr.city ?? "",
      store_postcode: addr.zip ?? "",
      shop_description: app?.Descripci_n_breve_del_negocio ?? "",
      status: "active",
    };
  });
const missingVendorIds = [...orderVendorIds].filter((id) => !authors.some((a) => a.id === id));

// ---------- commissions ----------
const productByName = new Map(products.map((p) => [lower(p.name), p]));
const authorOfProduct = new Map(productAuthors.map((p) => [p.id, p.author]));
const commissions = [];
for (const f of csvFiles) {
  const lines = fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const head = lines.shift().split(";").map(lower);
  for (const line of lines) {
    const r = Object.fromEntries(line.split(";").map((v, i) => [head[i], v.trim()]));
    const orderId = Number(r.pedido);
    const product = productByName.get(lower(r.producto));
    const productId = product?.id ?? productIdsOfOrder.get(orderId)?.[0] ?? 0;
    const [d, mo, y] = String(r.fecha).split("/");
    commissions.push({
      order_id: orderId,
      product_id: productId,
      product_name: r.producto === "-" ? "" : r.producto,
      vendor_id: authorOfProduct.get(productId) || vendorIdOfOrder.get(orderId) || 0,
      qty: Number(r.cantidad) || 1,
      total_due: r.comision?.replace(",", "."),
      total_shipping: r.envios?.replace(",", "."),
      tax: "0",
      status: r.estado,
      time: y ? `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")} 00:00:00` : "",
    });
  }
}

// ---------- write ----------
fs.mkdirSync(OUT, { recursive: true });
const out = {
  products,
  product_authors: productAuthors,
  users,
  vendors,
  orders,
  commissions,
  entries3: forms[3],
  entries5: forms[5],
};
for (const [name, data] of Object.entries(out)) fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(data, null, 2));
const counts = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length]));
fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify({ source: "convert-manual", createdAt: new Date().toISOString(), inputs: { xml: path.basename(xmlFiles[0]), forms: formFiles.map((f) => path.basename(f)), commissions: csvFiles.map((f) => path.basename(f)) }, counts }, null, 2),
);

console.log(`Written to ${OUT}`);
console.table(counts);
const notes = [];
if (!formFiles.length) notes.push("No Fluent Forms JSON found: vendors get no shop data, no applications.");
if (!csvFiles.length) notes.push("No WC Vendors commissions CSV found.");
for (const v of vendors) notes.push(`vendor ${v.id} (${v.display_name}): shop_slug "${v.shop_slug}" is derived from the shop name; edit vendors.json if the old /vendors/ URL was different.`);
if (missingVendorIds.length) notes.push(`vendor id(s) ${missingVendorIds.join(", ")} appear on orders but are not in the XML (not post authors): their payouts are skipped.`);
const orphanVouchers = [...vouchersByOrder.keys()].filter((id) => !orders.some((o) => o.id === id));
if (orphanVouchers.length) notes.push(`${orphanVouchers.length} voucher(s) belong to orders not in the XML (orders ${orphanVouchers.join(", ")}): not imported.`);
const ordersInCsv = new Set(commissions.map((c) => c.order_id));
const missingOrders = [...ordersInCsv].filter((id) => !orders.some((o) => o.id === id));
if (missingOrders.length) notes.push(`${missingOrders.length} order(s) in the commissions CSV are not in the XML (HPOS orders are not exported as posts).`);
const others = users.filter((u) => u.roles[0] === "administrator" && u.id !== 1);
if (others.length) notes.push(`author(s) ${others.map((u) => `${u.id} ${u.name}`).join(", ")} own no products: marked administrator, so import.mjs skips them by default.`);
if (notes.length) console.log("\nNotes:\n- " + notes.join("\n- "));
