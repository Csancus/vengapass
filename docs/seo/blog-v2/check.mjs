// Checks blog v2 articles against SPEC.md.  node docs/seo/blog-v2/check.mjs <lang|all> [slug…]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const yaml = require("js-yaml");

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, "..", "..", "..");
const LANGS = ["es", "en", "fr", "de", "it", "ru"];
const topics = JSON.parse(readFileSync(join(DIR, "topics.json"), "utf8"));
const byGroup = Object.fromEntries(topics.map((t) => [t.group, t]));
const esLinks = new Set(readFileSync(join(DIR, "es-links.txt"), "utf8").split(/\r?\n/).filter(Boolean));
const OFFERS = new Set([
  "tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife",
  "tour-guiado-en-moto-por-anaga-bosques-miradores-y-carreteras-unicas",
  "tour-guiado-en-moto-por-la-costa-sur-de-tenerife-acantilados-los-gigantes-y-carreteras-panoramicas",
  "tour-guiado-en-moto-a-icod-de-los-vinos-y-garachico-la-ruta-mas-autentica-de-tenerife",
  "alquiler-de-moto-voge-900-dsx-en-tenerife",
  "alquiler-de-moto-voge-525-dsx-en-tenerife",
]);
const CATS = {
  es: ["Gastronomía", "Experiencias", "Zonas", "Qué hacer"],
  en: ["Food and drink", "Experiences", "Areas", "Things to do"],
  fr: ["Gastronomie", "Expériences", "Régions", "Que faire"],
  de: ["Essen und Trinken", "Erlebnisse", "Regionen", "Unternehmungen"],
  it: ["Gastronomia", "Esperienze", "Zone", "Cosa fare"],
  ru: ["Еда и напитки", "Впечатления", "Районы", "Чем заняться"],
};
const FAQ = { es: "Preguntas frecuentes", en: "Frequently asked questions", fr: "Questions fréquentes", de: "Häufige Fragen", it: "Domande frequenti", ru: "Частые вопросы" };
const KEYS = ["group", "lang", "slug", "title", "metaTitle", "metaDescription", "excerpt", "cover", "coverAlt", "category", "tags", "publishedAt", "relatedOffers", "primaryKeyword", "secondaryKeywords"];

function load(lang, file) {
  const raw = readFileSync(join(DIR, lang, file), "utf8").replace(/^﻿/, "");
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { err: "no frontmatter" };
  let f;
  try { f = yaml.load(m[1]); } catch (e) { return { err: "YAML: " + e.message.split("\n")[0] }; }
  const body = m[2];
  const lines = body.split(/\r?\n/);
  const h2 = lines.filter((l) => /^## /.test(l)).map((l) => l.slice(3).trim());
  const h3 = lines.filter((l) => /^### /.test(l)).length;
  const figs = [...body.matchAll(/<figure><img src="([^"]+)" alt="([^"]*)"><figcaption>([^<]*)<\/figcaption><\/figure>/g)].map((x) => ({ src: x[1], alt: x[2], cap: x[3] }));
  const rawFigs = (body.match(/<figure/g) || []).length;
  const links = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((x) => x[1]);
  const offers = [...body.matchAll(/data-slug="([^"]+)"/g)].map((x) => x[1]);
  const li = lines.filter((l) => /^\s*(-|\d+\.) /.test(l)).length;
  const tr = lines.filter((l) => /^\|/.test(l) && !/^\|[\s:|-]+\|$/.test(l)).length;
  const text = body.replace(/<[^>]+>/g, " ").replace(/\]\([^)]*\)/g, "]").replace(/[#*|\[\]_`>-]/g, " ");
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const faqIdx = lines.findIndex((l) => l.trim() === `## ${FAQ[lang]}`);
  let faqQ = 0;
  if (faqIdx >= 0) for (const l of lines.slice(faqIdx + 1)) { if (/^## /.test(l)) break; if (/^### /.test(l)) faqQ++; }
  return { f, body, h2, h3, figs, rawFigs, links, offers, li, tr, words, faqIdx, faqQ, h1: lines.some((l) => /^# /.test(l)) };
}

const masters = {};
function master(group) {
  if (group in masters) return masters[group];
  const d = join(DIR, "es");
  masters[group] = null;
  if (existsSync(d)) for (const file of readdirSync(d).filter((x) => x.endsWith(".md"))) {
    const a = load("es", file);
    if (a.f?.group === group) masters[group] = a;
  }
  return masters[group];
}

const want = process.argv[2] || "all";
const slugs = process.argv.slice(3);
let problems = 0, files = 0;
for (const lang of want === "all" ? LANGS : [want]) {
  const d = join(DIR, lang);
  if (!existsSync(d)) continue;
  const seen = {};
  for (const file of readdirSync(d).filter((x) => x.endsWith(".md"))) {
    if (slugs.length && !slugs.includes(file.replace(/\.md$/, ""))) continue;
    files++;
    const out = [];
    const a = load(lang, file);
    if (a.err) { console.log(`${lang}/${file}: ${a.err}`); problems++; continue; }
    const f = a.f;
    for (const k of KEYS) if (f[k] === undefined || f[k] === null || f[k] === "") { if (!(k === "relatedOffers" && Array.isArray(f[k]))) out.push(`missing ${k}`); }
    if (f.lang !== lang) out.push(`lang ${f.lang} in folder ${lang}`);
    const t = byGroup[f.group];
    if (!t) out.push(`unknown group ${f.group}`);
    if (`${f.slug}.md` !== file) out.push(`file name != slug`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug || "") || (f.slug || "").length > 60) out.push(`bad slug ${f.slug}`);
    if (t?.existingSlugs?.[lang] && t.existingSlugs[lang] !== f.slug) out.push(`slug must stay ${t.existingSlugs[lang]}`);
    if (t?.keepIds?.[lang] ? f.id !== t.keepIds[lang] : f.id) out.push(`id must be ${t?.keepIds?.[lang] ?? "absent"}`);
    if (seen[f.group]) out.push(`second article for ${f.group} (${seen[f.group]})`);
    seen[f.group] = file;
    if ((f.title || "").length > 70) out.push(`title ${f.title.length} > 70`);
    if ((f.metaTitle || "").length > 60) out.push(`metaTitle ${f.metaTitle.length} > 60`);
    const md = (f.metaDescription || "").length;
    if (md < 130 || md > 165) out.push(`metaDescription ${md} chars (140–160)`);
    if (!CATS[lang].includes(f.category)) out.push(`category "${f.category}" not in ${CATS[lang].join(" / ")}`);
    if (!/^\/[a-z0-9/_-]+\.webp$/.test(f.cover || "") || !existsSync(join(ROOT, "public", f.cover || "x"))) out.push(`cover not found ${f.cover}`);
    if (!(f.publishedAt instanceof Date ? f.publishedAt.getFullYear() === 2026 : String(f.publishedAt).startsWith("2026"))) out.push(`publishedAt ${f.publishedAt}`);
    for (const o of [...(f.relatedOffers || []), ...a.offers]) if (!OFFERS.has(o)) out.push(`offer slug not allowed ${o}`);
    if (a.h1) out.push(`H1 (# ) in body`);
    if (a.rawFigs !== a.figs.length) out.push(`malformed <figure> (${a.rawFigs} vs ${a.figs.length} valid)`);
    if (a.figs.length !== 3) out.push(`${a.figs.length} figures (need 3)`);
    for (const g of a.figs) {
      if (!existsSync(join(ROOT, "public", g.src))) out.push(`figure not found ${g.src}`);
      if (!g.alt.trim() || !g.cap.trim()) out.push(`figure without alt/caption ${g.src}`);
      if (g.src === f.cover) out.push(`cover repeated as figure`);
    }
    if (a.faqIdx < 0) out.push(`no "## ${FAQ[lang]}"`);
    else if (a.faqQ !== 5) out.push(`FAQ has ${a.faqQ} questions (need 5)`);
    if (a.h2.length < 7 || a.h2.length > 11) out.push(`${a.h2.length} H2 (7–11 incl. FAQ)`);
    let site = 0, blog = 0;
    for (const l of a.links) {
      if (l.startsWith("blog:")) { blog++; if (!byGroup[l.slice(5)]) out.push(`unknown blog group ${l}`); if (l.slice(5) === f.group) out.push(`links to itself`); }
      else if (l.startsWith("/")) { site++; if (!esLinks.has(l.replace(/#.*$/, ""))) out.push(`link not in es-links.txt: ${l}`); }
      else out.push(`external/other link ${l}`);
    }
    if (site + blog < 6 || site + blog > 12) out.push(`${site + blog} internal links (6–10)`);
    if (blog < 2) out.push(`${blog} blog links (2–3)`);
    if (lang === "es") {
      if (a.words < 1550 || a.words > 2150) out.push(`${a.words} words (1600–2000)`);
    } else {
      const m = master(f.group);
      if (!m) out.push(`no es master yet for ${f.group}`);
      else {
        const r = a.words / m.words;
        if (r < 0.85 || r > 1.15) out.push(`${a.words} words = ${(r * 100).toFixed(0)} % of master ${m.words}`);
        if (a.h2.length !== m.h2.length) out.push(`H2 ${a.h2.length} vs master ${m.h2.length}`);
        if (a.h3 !== m.h3) out.push(`H3 ${a.h3} vs master ${m.h3}`);
        if (a.figs.map((x) => x.src).join() !== m.figs.map((x) => x.src).join()) out.push(`figures differ from master`);
        if (f.cover !== m.f.cover) out.push(`cover differs from master`);
        if ([...a.links].sort().join() !== [...m.links].sort().join()) out.push(`link targets differ from master`);
        if (a.offers.join() !== m.offers.join()) out.push(`offer cards differ from master`);
        if ((f.relatedOffers || []).join() !== (m.f.relatedOffers || []).join()) out.push(`relatedOffers differ from master`);
        if (a.li !== m.li) out.push(`list items ${a.li} vs master ${m.li}`);
        if (a.tr !== m.tr) out.push(`table rows ${a.tr} vs master ${m.tr}`);
      }
    }
    if (out.length) { problems += out.length; console.log(`${lang}/${file} (${a.words} w):\n  - ${out.join("\n  - ")}`); }
  }
}
console.log(`${files} files, ${problems} problems`);
process.exit(problems ? 1 : 0);
