#!/usr/bin/env node
// Read-only export of the old WordPress site (WooCommerce + WC Vendors + Fluent Forms + FluentCRM)
// into one JSON file per resource. Only GET requests are ever sent.
//
//   WP_URL=https://vengapass.com WP_USER=admin WP_APP_PASSWORD="xxxx xxxx xxxx xxxx" \
//     node scripts/migrate-wp/export.mjs [--out scripts/migrate-wp/data] [--only products,orders]
//
// Optional env: WP_COMMISSIONS_PATH (REST path of the WC Vendors commissions list, if the defaults fail).
import fs from "node:fs";
import path from "node:path";
import { parseArgs, DEFAULT_DATA_DIR } from "./lib.mjs";

const args = parseArgs();
const OUT = path.resolve(String(args.out ?? DEFAULT_DATA_DIR));
const ONLY = args.only ? new Set(String(args.only).split(",")) : null;
const PER_PAGE = 100;

const { WP_URL, WP_USER, WP_APP_PASSWORD } = process.env;
if (!WP_URL || !WP_USER || !WP_APP_PASSWORD) {
  console.error("Missing env: WP_URL, WP_USER, WP_APP_PASSWORD (application password of an admin user).");
  process.exit(1);
}
const BASE = WP_URL.replace(/\/+$/, "");
const AUTH = "Basic " + Buffer.from(`${WP_USER}:${WP_APP_PASSWORD.replace(/\s+/g, "")}`).toString("base64");

async function get(pathAndQuery) {
  const url = BASE + pathAndQuery;
  const res = await fetch(url, { method: "GET", headers: { Authorization: AUTH, Accept: "application/json" } });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status} ${pathAndQuery}: ${text.slice(0, 200).replace(/\s+/g, " ")}`);
  try {
    return { body: JSON.parse(text), headers: res.headers };
  } catch {
    throw new Error(`Not JSON from ${pathAndQuery} (is the REST route enabled?)`);
  }
}

const withQuery = (p, q) => p + (p.includes("?") ? "&" : "?") + new URLSearchParams(q).toString();

/**
 * Fetches every page. Understands the three pagination styles in use:
 * WP core / WooCommerce (X-WP-TotalPages header), Laravel paginator (body.last_page, Fluent Forms / FluentCRM)
 * and plain arrays without headers (stops on a short page).
 */
async function getAll(p, { listKey } = {}) {
  const items = [];
  let envelope = null;
  for (let page = 1; page < 1000; page++) {
    const { body, headers } = await get(withQuery(p, { per_page: PER_PAGE, page }));
    const container = listKey ? body?.[listKey] : body;
    const list = Array.isArray(container) ? container : Array.isArray(container?.data) ? container.data : null;
    if (!list) {
      if (page === 1) return body; // not a list endpoint: return as is
      break;
    }
    if (page === 1 && !Array.isArray(container)) envelope = { ...container };
    items.push(...list);
    const totalPages = Number(headers.get("x-wp-totalpages")) || Number(container?.last_page) || 0;
    if (totalPages ? page >= totalPages : list.length < PER_PAGE) break;
  }
  if (!envelope) return items;
  // Keep the plugin's envelope shape so the files look like a single big page.
  const flat = { ...envelope, current_page: 1, last_page: 1, data: items, total: items.length, per_page: items.length };
  for (const k of ["first_page_url", "last_page_url", "next_page_url", "prev_page_url", "links", "from", "to"]) delete flat[k];
  return listKey ? { [listKey]: flat } : flat;
}

async function firstWorking(paths, opts) {
  const errors = [];
  for (const p of paths) {
    try {
      const r = await getAll(p, opts);
      return { data: r, path: p };
    } catch (e) {
      errors.push(e.message);
    }
  }
  throw new Error(errors.join(" | "));
}

const RESOURCES = [
  { name: "vendors", paths: ["/wp-json/wcvendors/v1/vendors"] },
  { name: "users", paths: ["/wp-json/wp/v2/users?context=edit"] },
  { name: "products", paths: ["/wp-json/wc/v3/products?status=any"] },
  // Product → author (WC Vendors vendor = post author). The WC REST product has no author field.
  { name: "product_authors", paths: ["/wp-json/wp/v2/product?status=any&context=edit&_fields=id,slug,author", "/wp-json/wp/v2/product?_fields=id,slug,author"] },
  { name: "orders", paths: ["/wp-json/wc/v3/orders?status=any"] },
  {
    name: "commissions",
    paths: [
      ...(process.env.WP_COMMISSIONS_PATH ? [process.env.WP_COMMISSIONS_PATH] : []),
      "/wp-json/wcvendors/v1/commissions",
      "/wp-json/wcvendors/v1/commission",
      "/wp-json/wcv/v1/commissions",
      "/wp-json/wcvendors-pro/v1/commissions",
    ],
  },
  { name: "entries3", paths: ["/wp-json/fluentform/v1/submissions?form_id=3", "/wp-json/fluentform/v1/forms/3/entries"] },
  { name: "entries5", paths: ["/wp-json/fluentform/v1/submissions?form_id=5", "/wp-json/fluentform/v1/forms/5/entries"] },
  { name: "form5", single: true, paths: ["/wp-json/fluentform/v1/forms/5"] }, // field definitions + the contract HTML
  { name: "crm", listKey: "subscribers", paths: ["/wp-json/fluent-crm/v2/subscribers"] },
];

fs.mkdirSync(OUT, { recursive: true });
const manifest = { exportedAt: new Date().toISOString(), source: BASE, resources: {} };
console.log(`Export from ${BASE} → ${OUT}`);

for (const r of RESOURCES) {
  if (ONLY && !ONLY.has(r.name)) continue;
  try {
    let result;
    if (r.single) {
      const { body } = await get(r.paths[0]);
      result = { data: body, path: r.paths[0] };
    } else {
      result = await firstWorking(r.paths, { listKey: r.listKey });
    }
    fs.writeFileSync(path.join(OUT, `${r.name}.json`), JSON.stringify(result.data, null, 2));
    const count = Array.isArray(result.data)
      ? result.data.length
      : (result.data?.[r.listKey]?.data ?? result.data?.data)?.length ?? 1;
    manifest.resources[r.name] = { ok: true, path: result.path, count };
    console.log(`  ✓ ${r.name.padEnd(16)} ${String(count).padStart(5)}  (${result.path})`);
  } catch (e) {
    manifest.resources[r.name] = { ok: false, error: e.message };
    console.warn(`  ✗ ${r.name.padEnd(16)} skipped: ${e.message}`);
  }
}

fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log("\nDone. The data folder contains personal data: keep it local and delete it after the migration.");
