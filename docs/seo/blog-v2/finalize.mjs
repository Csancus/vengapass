// Turns staged blog v2 articles into publishable files.
//   node docs/seo/blog-v2/finalize.mjs [--write]
// - Spanish link paths -> the language's path (link-map.json, from the sitemap's hreflang alternates)
// - blog:g-xxx -> /<lang>/blog/<slug of that group in the language>
// - <figure> short form -> width/height + localised licence credit; cover credit line at the end
// Without --write it only reports. With --write it writes docs/seo/articles/<lang>/<slug>.md and
// removes older files of the same group with another slug.
import { readFileSync, readdirSync, existsSync, writeFileSync, unlinkSync, openSync, readSync, closeSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const yaml = require("js-yaml");

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, "..", "..", "..");
const OUT = join(ROOT, "docs", "seo", "articles");
const WRITE = process.argv.includes("--write");
const LANGS = ["es", "en", "fr", "de", "it", "ru"];
const linkMap = JSON.parse(readFileSync(join(DIR, "link-map.json"), "utf8"));
const images = JSON.parse(readFileSync(join(ROOT, "content", "images", "images.json"), "utf8"));
const byFile = Object.fromEntries(Object.values(images).map((v) => [v.file, v]));

// Blog photo credits from docs/seo/image-credits.md
const credits = {};
for (const l of readFileSync(join(ROOT, "docs", "seo", "image-credits.md"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^\| `public(\/[^`]+)` \|[^|]*\|[^|]*\| \[source\]\((.+?)\) \| ([^|]+) \| ([^|]+) \|/);
  if (m) credits[m[1]] = { source: m[2], author: m[3].trim(), license: m[4].trim() };
}
for (const v of Object.values(images)) credits[v.file] = { source: v.source, author: v.author, license: v.license };

function webpSize(file) {
  const fd = openSync(file, "r"); const b = Buffer.alloc(30); readSync(fd, b, 0, 30, 0); closeSync(fd);
  const t = b.toString("ascii", 12, 16);
  if (t === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === "VP8L") { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  return null;
}
const LBL = { es: "Foto", en: "Photo", fr: "Photo ", de: "Foto", it: "Foto", ru: "Фото" };
const COVER = { es: "Foto de portada", en: "Cover photo", fr: "Photo de couverture ", de: "Titelbild", it: "Foto di copertina", ru: "Фото на обложке" };
const PREFIX = { es: "", en: "/en", fr: "/fr", de: "/de", it: "/it", ru: "/ru" };

function read(lang, file) {
  const raw = readFileSync(join(DIR, lang, file), "utf8").replace(/^﻿/, "");
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  return { fm: m[1], f: yaml.load(m[1]), body: m[2] };
}

const staged = {};
for (const lang of LANGS) {
  const d = join(DIR, lang);
  if (!existsSync(d)) continue;
  for (const file of readdirSync(d).filter((x) => x.endsWith(".md"))) {
    const a = read(lang, file);
    (staged[lang] ||= {})[a.f.group] = { file, ...a };
  }
}
// Existing (already published) slugs, for blog links to groups not staged in a language.
const existing = {};
for (const lang of LANGS) {
  const d = join(OUT, lang);
  if (!existsSync(d)) continue;
  for (const file of readdirSync(d).filter((x) => x.endsWith(".md"))) {
    const s = readFileSync(join(d, file), "utf8");
    const g = s.match(/^group:\s*(\S+)/m)?.[1];
    if (g) ((existing[lang] ||= {})[g] ||= []).push(file);
  }
}

let problems = 0, written = 0;
const report = (m) => { problems++; console.log(m); };
for (const lang of Object.keys(staged)) {
  for (const [group, a] of Object.entries(staged[lang])) {
    let body = a.body;
    body = body.replace(/\]\(([^)\s]+)\)/g, (all, href) => {
      if (href.startsWith("blog:")) {
        const g = href.slice(5);
        const slug = staged[lang]?.[g]?.f.slug;
        if (!slug) { report(`${lang}/${a.file}: blog link to ${g}, not staged in ${lang}`); return all; }
        return `](${PREFIX[lang]}/blog/${slug})`;
      }
      if (href.startsWith("/")) {
        const [p, hash] = href.split("#");
        const to = linkMap[p]?.[lang];
        if (!to) { report(`${lang}/${a.file}: no ${lang} path for ${p}`); return all; }
        return `](${to}${hash ? "#" + hash : ""})`;
      }
      return all;
    });
    body = body.replace(/<figure><img src="([^"]+)" alt="([^"]*)"><figcaption>([^<]*)<\/figcaption><\/figure>/g, (all, src, alt, cap) => {
      const size = byFile[src] ? [byFile[src].w, byFile[src].h] : webpSize(join(ROOT, "public", src));
      const c = credits[src];
      if (!c) report(`${lang}/${a.file}: no credit for ${src}`);
      const credit = c ? ` ${LBL[lang]}: <a href="${c.source}">${c.author}</a> · ${c.license}` : "";
      const capText = cap.trim().replace(/\.?$/, ".");
      return `<figure><img src="${src}" alt="${alt}" width="${size?.[0]}" height="${size?.[1]}"><figcaption>${capText}${credit}</figcaption></figure>`;
    });
    const cc = credits[a.f.cover];
    if (!cc) report(`${lang}/${a.file}: no credit for cover ${a.f.cover}`);
    body = body.replace(/\s+$/, "") + (cc ? `\n\n*${COVER[lang]}: [${cc.author}](${cc.source}) · ${cc.license}*\n` : "\n");
    const out = `---\n${a.fm.replace(/\r/g, "")}\n---\n\n${body.replace(/^\s+/, "")}`;
    if (WRITE) {
      writeFileSync(join(OUT, lang, a.file), out, "utf8");
      for (const old of existing[lang]?.[group] ?? []) if (old !== a.file) { unlinkSync(join(OUT, lang, old)); console.log(`removed ${lang}/${old}`); }
      written++;
    }
  }
}
console.log(`${problems} problems${WRITE ? `, ${written} written` : ""}`);
process.exit(problems ? 1 : 0);
