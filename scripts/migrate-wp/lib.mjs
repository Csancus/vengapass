// Shared helpers for the WordPress → Supabase migration (export.mjs / import.mjs).
import fs from "node:fs";
import path from "node:path";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

export const DEFAULT_DATA_DIR = fileURLToPath(new URL("./data", import.meta.url));

/** Tiny argv parser: --flag, --key value, --key=value. */
export function parseArgs(argv = process.argv.slice(2)) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const eq = a.indexOf("=");
    if (eq > 0) out[a.slice(2, eq)] = a.slice(eq + 1);
    else if (argv[i + 1] !== undefined && !argv[i + 1].startsWith("--")) out[a.slice(2)] = argv[++i];
    else out[a.slice(2)] = true;
  }
  return out;
}

export function readJson(file) {
  if (!fs.existsSync(file)) return undefined;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Accepts the different list envelopes the WP plugins return and gives back a plain array. */
export function asList(j) {
  if (!j) return [];
  if (Array.isArray(j)) return j;
  if (Array.isArray(j.data)) return j.data; // Fluent Forms (Laravel paginator)
  if (j.subscribers) return asList(j.subscribers); // FluentCRM
  if (Array.isArray(j.items)) return j.items;
  return [];
}

// ---------- text ----------
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", euro: "€", iexcl: "¡", iquest: "¿" };
export function decodeEntities(s) {
  return String(s ?? "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

/** HTML → plain text, keeping line breaks for block elements and <br>. */
export function htmlToText(html) {
  return decodeEntities(
    String(html ?? "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<li[^>]*>/gi, "\n• ")
      .replace(/<\/(p|div|h\d|li|ul|ol|tr|section|blockquote)>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[ \t ]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const BULLET = /^(•|-|\*|·|✅|✔️?|☑️?|👉|➡️?|▶️?|🔹|🔸|✓|•)\s*/u;

/** Turns a block of text into {body} or {list} depending on whether it looks like a bullet list. */
export function textToSection(title, text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return title ? { title } : null;
  const bullets = lines.filter((l) => BULLET.test(l));
  if (lines.length >= 2 && bullets.length >= Math.ceil(lines.length * 0.6)) {
    return { title, list: lines.map((l) => l.replace(BULLET, "").trim()).filter(Boolean) };
  }
  return { title, body: lines.join("\n") };
}

/**
 * Product description HTML → OfferSection[] ({title, body?, list?}).
 * Splits on <h1-h6>; text before the first heading becomes an "Descripción" section.
 */
export function htmlToSections(html) {
  const src = String(html ?? "");
  const parts = src.split(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
  const sections = [];
  const intro = htmlToText(parts[0]);
  if (intro) sections.push(textToSection("Descripción", intro));
  for (let i = 1; i < parts.length; i += 2) {
    const title = htmlToText(parts[i]).replace(/\n/g, " ").trim();
    const s = textToSection(title, htmlToText(parts[i + 1] ?? ""));
    if (s && (s.body || s.list)) sections.push(s);
  }
  return sections.filter(Boolean);
}

export const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export const slugify = (s) => norm(s).replace(/\s+/g, "-").slice(0, 90);

export function shortTitle(title, max = 60) {
  const t = decodeEntities(title).trim();
  const head = t.split(/\s[–—|:-]\s|:\s/)[0].trim();
  const base = head.length >= 8 ? head : t;
  if (base.length <= max) return base;
  return base.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

export const sha256 = (s) => createHash("sha256").update(String(s ?? ""), "utf8").digest("hex");
export const newToken = () => randomBytes(24).toString("base64url");

/** WP "YYYY-MM-DD HH:MM:SS" (no TZ) → ISO. gmt=true means the value is already UTC. */
export function wpDate(s, gmt = true) {
  if (!s) return undefined;
  const iso = String(s).replace(" ", "T");
  const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(iso) ? iso : iso + (gmt ? "Z" : ""));
  return isNaN(d) ? undefined : d.toISOString();
}

export const money = (v) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : undefined;
};

export const meta = (obj, key) => (obj?.meta_data ?? []).find((m) => m.key === key)?.value;

// ---------- taxonomy of the new site (mirrors src/lib/data/catalog.ts) ----------
export const CATEGORIES = [
  { slug: "restaurantes", label: "Gastro", name: "Restaurantes", sort: 1 },
  { slug: "bebidas", label: "Bebidas", name: "Bebidas y cócteles", sort: 2 },
  { slug: "dulces", label: "Dulces", name: "Dulces y cafés", sort: 3 },
  { slug: "experiencias", label: "Experiencias", name: "Experiencias y actividades", sort: 4 },
  { slug: "bienestar", label: "Bienestar", name: "Spa y bienestar", sort: 5 },
  { slug: "fiesta", label: "Fiesta", name: "Fiesta y ocio nocturno", sort: 6 },
];
export const CATEGORY_SLUGS = new Set(CATEGORIES.map((c) => c.slug));

export const ZONES = [
  { slug: "costa-adeje", name: "Costa Adeje", area: "Sur" },
  { slug: "los-cristianos", name: "Los Cristianos", area: "Sur" },
  { slug: "playa-de-las-americas", name: "Playa de las Américas", area: "Sur" },
  { slug: "los-gigantes", name: "Los Gigantes", area: "Sur" },
  { slug: "el-medano", name: "El Médano", area: "Sur" },
  { slug: "teide", name: "Parque Nacional del Teide", area: "Interior" },
  { slug: "puerto-de-la-cruz", name: "Puerto de la Cruz", area: "Norte" },
  { slug: "la-orotava", name: "La Orotava", area: "Norte" },
  { slug: "garachico", name: "Garachico", area: "Norte" },
  { slug: "santa-cruz-de-tenerife", name: "Santa Cruz de Tenerife", area: "Metropolitana" },
  { slug: "la-laguna", name: "San Cristóbal de La Laguna", area: "Metropolitana" },
  { slug: "anaga", name: "Anaga", area: "Norte" },
];

// Ordered: more specific names first. Matched against normalized city/address/title text
// (never against the province "Santa Cruz de Tenerife", which every address contains).
const ZONE_ALIASES = [
  ["puerto-de-la-cruz", ["puerto de la cruz"]],
  ["playa-de-las-americas", ["playa de las americas", "las americas"]],
  ["costa-adeje", ["costa adeje", "adeje", "la caleta", "playa del duque", "torviscas", "fanabe", "puerto colon", "callao salvaje", "armenime"]],
  ["los-gigantes", ["los gigantes", "puerto santiago", "santiago del teide", "guia de isora", "playa san juan", "alcala", "tamaimo", "costa sur"]],
  ["los-cristianos", ["los cristianos", "arona", "valle san lorenzo", "chayofa"]],
  ["el-medano", ["el medano", "granadilla", "san isidro", "golf del sur", "san miguel de abona", "las chafiras", "abades", "arico", "poris"]],
  ["garachico", ["garachico", "icod", "los silos", "buenavista del norte", "el tanque"]],
  ["la-orotava", ["la orotava", "orotava", "los realejos", "santa ursula", "la victoria de acentejo", "la matanza"]],
  ["anaga", ["anaga", "taganana", "san andres", "las teresitas"]],
  ["la-laguna", ["la laguna", "san cristobal", "tegueste", "tacoronte", "bajamar", "punta del hidalgo", "el sauzal"]],
  ["teide", ["teide", "vilaflor", "las canadas"]],
  ["santa-cruz-de-tenerife", ["santa cruz", "candelaria", "el rosario", "arafo", "guimar", "radazul", "tabaiba"]],
];

const PROVINCE = /\bsanta cruz de tenerife\b/g;

/** All zones mentioned in the texts, in alias order. */
export function guessZones(...texts) {
  const hay = " " + texts.map((t) => norm(t).replace(PROVINCE, " ")).join(" | ") + " ";
  const found = [];
  for (const [slug, aliases] of ZONE_ALIASES) {
    if (aliases.some((a) => hay.includes(" " + a + " "))) found.push(slug);
  }
  return found;
}
export const guessZone = (...texts) => guessZones(...texts)[0] ?? null;

/** Fluent Form 3 "Sector" → category slug. */
export function sectorToCategory(sector) {
  const s = norm(sector);
  if (!s) return undefined;
  if (/gastro|restaur|comida|cocina/.test(s)) return "restaurantes";
  if (/bebida|coctel|bar|vino|bodega/.test(s)) return "bebidas";
  if (/dulce|cafe|pasteler|helad/.test(s)) return "dulces";
  if (/spa|bienestar|masaje|belleza|wellness/.test(s)) return "bienestar";
  if (/fiesta|evento|noche|ocio/.test(s)) return "fiesta";
  if (/experiencia|aventura|tour|actividad|excursion/.test(s)) return "experiencias";
  return undefined;
}

// ---------- redaction for dry-run samples ----------
export function maskEmail(e) {
  const [u, d] = String(e ?? "").split("@");
  if (!d) return maskStr(e);
  const dot = d.lastIndexOf(".");
  return `${u[0] ?? ""}***@${d[0] ?? ""}***${dot > 0 ? d.slice(dot) : ""}`;
}
export function maskStr(s) {
  const v = String(s ?? "");
  return v ? `${v[0]}*** (${v.length})` : "";
}

const PERSONAL = new Set([
  "email", "name", "firstName", "lastName", "first_name", "last_name", "company", "phone", "address", "fiscalAddress",
  "taxId", "tax_id", "tax_name", "legalName", "signerName", "signerId", "iban", "payoutIban", "ip", "userAgent", "holder",
  "customer_name", "description", "text", "signature", "web", "instagram", "facebook", "zip", "city", "state", "slug",
  "vendorSlug", "consent", "code", "token", "wpEmail", "textHash", "id", "customer_id", "vendor_id", "order_id",
]);

/** Deep copy with personal values masked; long strings truncated. keep = keys to leave as is. */
export function redact(v, keep = new Set(), key = "") {
  if (v === null || v === undefined) return v;
  if (Array.isArray(v)) return v.slice(0, 5).map((x) => redact(x, keep, key)).concat(v.length > 5 ? [`… +${v.length - 5}`] : []);
  if (typeof v === "object") {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = redact(x, keep, k);
    return o;
  }
  if (!keep.has(key) && (PERSONAL.has(key) || /email|name|slug|phone|address/i.test(key))) {
    if (typeof v === "number") return "***";
    return /email/i.test(key) ? maskEmail(v) : maskStr(v);
  }
  if ((key === "lat" || key === "lng") && typeof v === "number") return Math.round(v * 10) / 10;
  if (typeof v === "string" && v.length > 80) return v.slice(0, 77) + "…";
  return v;
}
