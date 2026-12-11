// Imports the SEO blog articles (docs/seo/articles/<lang>/<slug>.md, YAML frontmatter + Markdown)
// into the blog_posts table. Upserts by id "post-<lang>-<slug>"; existing posts with the same
// (lang, slug) and another id are left alone and reported.
//
//   node scripts/import-articles.mjs --env .env.test [--dry-run] [--lang fr] [--draft]
//   node scripts/import-articles.mjs --env .env.local          (live project)
//
// Markdown supported: ## / ### headings, paragraphs, - and 1. lists, tables (turned into lists,
// so the admin editor can still edit the post), **bold**, *italic*, `code`, [links](/path),
// and raw single-line <div data-block="…"></div> (offer cards) and <figure><img …><figcaption>…</figcaption></figure>
// lines passed through. Frontmatter `cover: /blog/<group>/<name>.webp` (public/) is preferred over coverKey.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const yaml = require("js-yaml");
const { createClient } = require("@supabase/supabase-js");

const arg = (k, d) => {
  const i = process.argv.indexOf(k);
  return i > 0 ? process.argv[i + 1] : d;
};
const DRY = process.argv.includes("--dry-run");
const DRAFT = process.argv.includes("--draft");
const ONLY = arg("--lang");
const ENV = arg("--env", ".env.test");
const ROOT = arg("--root", "docs/seo/articles");
const AUTHOR = { es: "Equipo Vengapass", en: "Vengapass team", fr: "Équipe Vengapass", de: "Vengapass-Team", it: "Team Vengapass", ru: "Команда Vengapass" };

// IMG keys from the catalogue (u("<unsplash id>")).
const cat = readFileSync("src/lib/data/catalog.ts", "utf8");
const VP_BASE = cat.match(/const vp = \(\w+: string\) => `([^`$]*)\$\{/)?.[1];
const IMG = Object.fromEntries([...cat.matchAll(/^\s{2}(\w+): (u|vp)\("([^"]+)"\)/gm)].map((m) => [m[1], m[2] === "u" ? `https://images.unsplash.com/photo-${m[3]}?w=1400&q=75&auto=format&fit=crop` : `${VP_BASE}${m[3]}`]));
if (!VP_BASE) throw new Error("vp() image base not found in catalog.ts");
const OFFER_SLUGS = new Set([...cat.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u.replace(/"/g, "%22")}">${t}</a>`);
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  return out;
}
const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function mdToHtml(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let para = [];
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim()) { flush(); continue; }
    let m;
    if ((m = l.match(/^(#{2,4})\s+(.*)$/))) { flush(); const n = Math.min(m[1].length, 3); out.push(`<h${n}>${inline(m[2])}</h${n}>`); continue; }
    if (/^#\s/.test(l)) { flush(); continue; } // H1 is the post title
    if (/^\s*<div\b.*<\/div>\s*$/.test(l) || /^\s*<figure>.*<\/figure>\s*$/.test(l)) { flush(); out.push(l.trim()); continue; }
    if (/^\s*(---|\*\*\*)\s*$/.test(l)) { flush(); out.push("<hr>"); continue; }
    if (/^\s*\|/.test(l)) {
      flush();
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      i--;
      const body = rows.filter((r) => !/^\s*\|?\s*:?-{2,}/.test(r)).map(cells);
      const [head, ...rest] = body;
      const items = rest.map((r) => `<li><strong>${inline(r[0] ?? "")}</strong>${r.slice(1).map((c, k) => (c ? ` · ${head?.[k + 1] ? `${inline(head[k + 1])}: ` : ""}${inline(c)}` : "")).join("")}</li>`);
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if ((m = l.match(/^\s*([-*]|\d+\.)\s+/))) {
      flush();
      const ordered = /\d/.test(m[1]);
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^\s*([-*]|\d+\.)\s+(.*)$/))) {
        let t = m[2];
        while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i + 1])) t += " " + lines[++i].trim();
        items.push(`<li>${inline(t)}</li>`);
        i++;
      }
      i--;
      out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
      continue;
    }
    para.push(l.trim());
  }
  flush();
  return out.join("\n");
}

function parse(file, lang) {
  const raw = readFileSync(file, "utf8").replace(/^﻿/, "");
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no frontmatter`);
  const f = yaml.load(m[1]);
  const html = mdToHtml(m[2]);
  const pub = typeof f.publishedAt === "string" ? f.publishedAt : new Date(f.publishedAt).toISOString().slice(0, 10);
  const blocks = [...html.matchAll(/data-slug="([^"]+)"/g)].map((x) => x[1]);
  const bad = [...(f.relatedOffers ?? []), ...blocks].filter((s) => !OFFER_SLUGS.has(s));
  if (bad.length) throw new Error(`${file}: unknown offer slugs ${bad.join(", ")}`);
  // `cover: /blog/<group>/<name>.webp` (a file in public/) wins over the catalogue coverKey.
  if (f.cover && !(/^\/[a-z0-9/_-]+\.webp$/.test(f.cover) && existsSync(join("public", f.cover)))) throw new Error(`${file}: cover ${f.cover} not found in public/`);
  if (!f.cover && !IMG[f.coverKey]) throw new Error(`${file}: unknown coverKey ${f.coverKey}`);
  for (const m of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) if (!existsSync(join("public", m[1]))) throw new Error(`${file}: image ${m[1]} not found in public/`);
  if (f.lang !== lang) throw new Error(`${file}: lang ${f.lang} in folder ${lang}`);
  const now = new Date().toISOString();
  return {
    id: f.id || `post-${lang}-${f.slug}`, // `id:` keeps an older post (e.g. a seed article) under its slug
    group: f.group,
    lang,
    slug: f.slug,
    status: DRAFT ? "borrador" : "publicado",
    title: f.title,
    metaTitle: f.metaTitle,
    metaDescription: f.metaDescription,
    excerpt: f.excerpt,
    coverUrl: f.cover || IMG[f.coverKey],
    coverAlt: f.coverAlt ?? "",
    category: f.category,
    tags: f.tags ?? [],
    author: AUTHOR[lang],
    publishedAt: pub,
    createdAt: now,
    updatedAt: now,
    html,
    relatedOffers: f.relatedOffers ?? [],
  };
}

const posts = [];
for (const lang of ["es", "en", "fr", "de", "it", "ru"]) {
  if (ONLY && ONLY !== lang) continue;
  const dir = join(ROOT, lang);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".md"))) posts.push(parse(join(dir, f), lang));
}
console.log(`${posts.length} articles parsed`);

if (arg("--show")) {
  console.log(posts.find((p) => p.slug === arg("--show"))?.html);
  process.exit(0);
}
if (DRY) {
  for (const p of posts) console.log(`${p.lang} ${p.slug} [${p.group}] ${p.html.length} chars`);
  process.exit(0);
}

if (existsSync(ENV)) process.loadEnvFile(ENV); // CI: the variables come from the environment
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`${ENV}: Supabase URL / service role key missing`);
if (process.argv.includes("--test-only") && url.includes("jutxadykboxztvwyitux")) throw new Error("--test-only: refusing the live project");
console.log(`target: ${new URL(url).hostname.split(".")[0]}`);
const db = createClient(url, key, { auth: { persistSession: false } });

const { data: existing, error: e0 } = await db.from("blog_posts").select("id, lang, slug").is("deleted_at", null);
if (e0) throw new Error(e0.message);
let done = 0;
for (const p of posts) {
  const clash = existing.find((x) => x.lang === p.lang && x.slug === p.slug && x.id !== p.id);
  if (clash) { console.log(`skip ${p.lang}/${p.slug}: slug used by ${clash.id}`); continue; }
  const { error } = await db.from("blog_posts").upsert({
    id: p.id, group_id: p.group, lang: p.lang, slug: p.slug, status: p.status, published_at: p.publishedAt,
    deleted_at: null, data: p, updated_at: p.updatedAt,
  });
  if (error) console.log(`error ${p.id}: ${error.message}`);
  else done++;
}
console.log(`${done} upserted`);
