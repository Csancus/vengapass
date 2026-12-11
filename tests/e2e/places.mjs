// Places & Top 10 section (docs/places-spec.md) in every language that has its own content file:
// island hub, region/municipality hubs (merged into the zone page for existing zones), things-to-do pages,
// the top-10 index and the top-10 pages. Per page: 200 without redirect, one h1, a first h2 that shares the
// h1 keyword, breadcrumbs (nav + BreadcrumbList JSON-LD), the expected JSON-LD types, images with alt text and
// dimensions, internal links answering 200 (and only to sitemap pages), hreflang = the languages with a file,
// canonical, and the page listed in the sitemap. Plus: every internal link in the content markdown resolves,
// fallback languages are left out of the sitemap, the localized "things to do" segment redirects.
// Preview mode: bash tests/e2e/build.sh && bash tests/e2e/run.sh places
import { chromium } from "playwright";
import { existsSync, readFileSync, readdirSync } from "node:fs";
const base = "http://localhost:3311";
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (name, fn) => { try { await fn(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };

const LANGS = ["es", "en", "fr", "de", "it", "ru"];
// Expected public URL pieces (independent of the app's own maps on purpose).
const SEG = { es: "tenerife", en: "tenerife", fr: "tenerife", de: "teneriffa", it: "tenerife", ru: "tenerife" };
const TODO = { es: "que-hacer", en: "things-to-do", fr: "que-faire", de: "unternehmungen", it: "cosa-fare", ru: "chem-zanyatsya" };
const PHOTO = { es: "Foto", en: "Photo", fr: "Photo", de: "Bild", it: "Foto", ru: "Фото" };
// The landing that owns "what to do in Tenerife" (the island has no things-to-do page of its own).
const LANDING_TODO = { es: "/que-hacer-en-tenerife", en: "/en/tenerife-activity-deals", fr: "/fr/offres-activites-tenerife", de: "/de/unternehmungen-teneriffa", it: "/it/offerte-attivita-tenerife", ru: "/ru/chto-delat-na-tenerife" };
const pre = (l) => (l === "es" ? "" : `/${l}`);
const U = {
  island: (l) => `${pre(l)}/${SEG[l]}`,
  index: (l) => `${pre(l)}/${SEG[l]}/top-10`,
  // The island ("tenerife") is the hub at /tenerife, its things-to-do page at /tenerife/que-hacer.
  hub: (l, s) => (s === "tenerife" ? `${pre(l)}/${SEG[l]}` : `${pre(l)}/${SEG[l]}/${s}`),
  todo: (l, s) => `${U.hub(l, s)}/${TODO[l]}`,
  top: (l, t) => `${pre(l)}/${SEG[l]}/top-10/${t.slugs[l] ?? t.slugs.es}`,
};

// ---------- content the build used (tests/e2e/build.sh snapshots content/ into .next; else content/) ----------
const C = existsSync(".next/content-snapshot") ? ".next/content-snapshot" : "content";
const has = (f) => existsSync(f.replace(/^content\//, `${C}/`));
const read = (f) => (has(f) ? JSON.parse(readFileSync(f.replace(/^content\//, `${C}/`), "utf8")) : undefined);
const places = read("content/places/places.json") ?? [];
const topics = read("content/top10/topics.json") ?? [];
const images = read("content/images/images.json") ?? {};
const placeFile = (l, s) => read(`content/places/${l}/${s}.json`);
const topFile = (l, k) => read(`content/top10/${l}/${k}.json`);
const placeLangs = (s) => LANGS.filter((l) => has(`content/places/${l}/${s}.json`));
const todoLangs = (s) => (s === "tenerife" ? [] : placeLangs(s)).filter((l) => placeFile(l, s)?.todo?.items?.length);
const topicLangs = (k) => LANGS.filter((l) => has(`content/top10/${l}/${k}.json`));
const islandLangs = LANGS.filter((l) => has(`content/places/${l}/tenerife.json`) || places.some((p) => p.type === "region" && placeLangs(p.slug).includes(l)));
const indexLangs = LANGS.filter((l) => topics.some((t) => topicLangs(t.key).includes(l)));
// Photo files the build saw (list written by build.sh), else public/ now.
const PUBLIC_FILES = existsSync(`${C}/public-files.txt`) ? new Set(readFileSync(`${C}/public-files.txt`, "utf8").split(/\r?\n/).filter(Boolean)) : null;
const fileOk = (file) => (PUBLIC_FILES ? PUBLIC_FILES.has(file) : existsSync(`public${file}`));
const imageOk = (k) => !!images[k] && fileOk(images[k].file);

/** Every page of the section that should be indexable: [kind, lang, path, langs with the page, extra]. */
const pages = [];
for (const l of islandLangs) pages.push({ kind: "island", l, path: U.island(l), langs: islandLangs, cover: imageOk("tenerife-cover"), file: placeFile(l, "tenerife") });
for (const l of indexLangs) pages.push({ kind: "index", l, path: U.index(l), langs: indexLangs });
for (const p of places.filter((x) => x.slug !== "tenerife")) {
  for (const l of placeLangs(p.slug)) {
    const f = placeFile(l, p.slug);
    pages.push({ kind: p.zone ? "zone-hub" : "hub", l, path: U.hub(l, p.slug), langs: p.zone ? null : placeLangs(p.slug), place: p, file: f, cover: !p.zone && imageOk(`${p.slug}-cover`) });
  }
  for (const l of todoLangs(p.slug)) pages.push({ kind: "todo", l, path: U.todo(l, p.slug), langs: todoLangs(p.slug), place: p, file: placeFile(l, p.slug) });
}
for (const t of topics) for (const l of topicLangs(t.key)) pages.push({ kind: "top", l, path: U.top(l, t), langs: topicLangs(t.key), topic: t, file: topFile(l, t.key) });

// ---------- helpers shared with seo.mjs ----------
const STOP = new Set(`para como with from your that this what when where the and for los las del una unos unas
  pour avec dans votre vous les des une sur aux chez entre plus
  fuer für mit und der die das den dem des ein eine einen einem auf von bei zum zur ihre ihren ihr
  per con nella nelle della delle degli dello alla alle agli una uno gli sul sulla dei
  для как это что где при или без над под про ваш ваши ваше всех всё все на по в и с
  tenerife teneriffa тенерифе vengapass`.split(/\s+/).filter(Boolean));
const words = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
const stem = (w) => w.slice(0, Math.max(4, Math.min(w.length - 2, 6)));
function sharedKeyword(h1, h2) {
  const hw = words(h2);
  let sig = words(h1).filter((w) => w.length >= 4 && !STOP.has(w));
  if (!sig.length) sig = words(h1).filter((w) => w.length >= 3);
  return sig.find((w) => hw.some((x) => x.startsWith(stem(w))));
}
const ALLOWED_NOINDEX = /^\/((en|fr|de|it|ru)\/)?(condiciones-generales|terms|conditions-generales|agb|condizioni-generali|usloviya|acceder|login|connexion|anmelden|accedi|vhod|feedback|avis|otzyv|favoritos|favorites|favoris|favoriten|preferiti|izbrannoe)$/;
const STATUS = new Map();
const status = async (h) => { if (!STATUS.has(h)) STATUS.set(h, (await fetch(base + h, { redirect: "manual" })).status); return STATUS.get(h); };

const sitemapXml = await (await fetch(base + "/sitemap.xml")).text();
const SITEMAP = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
// Sitemap entries: path → { lastmod, alternates { hreflang: path } }.
const SM = new Map([...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [
  new URL(u.match(/<loc>([^<]+)<\/loc>/)[1]).pathname,
  {
    lastmod: u.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    alts: Object.fromEntries([...u.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)].map((m) => [m[1], new URL(m[2]).pathname])),
  },
]));

ok(pages.length > 0, `${pages.length} places / top-10 pages to check (${places.length} places, ${topics.length} topics in content/)`);

// ---------- 1. every page ----------
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
let credits = 0;
for (const pg of pages) {
  const tag = `${pg.l} ${pg.kind} ${pg.path}`;
  await step(tag, async () => {
    const r = await p.goto(base + pg.path);
    ok(r.status() === 200 && new URL(p.url()).pathname === pg.path, `${tag} → 200 without redirect`);
    const d = await p.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => { try { const j = JSON.parse(s.textContent); return Array.isArray(j) ? j : [j]; } catch { return []; } });
      const crumb = document.querySelector("nav[aria-label] ol");
      return {
        h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim()),
        h2: document.querySelector("h2")?.innerText.trim() ?? "",
        h2s: [...document.querySelectorAll("h2")].map((h) => h.innerText.trim()),
        ld,
        crumbs: crumb ? [...crumb.querySelectorAll("li")].map((li) => ({ text: li.innerText.trim(), href: li.querySelector("a")?.getAttribute("href") ?? null })) : [],
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        hreflang: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((a) => [a.getAttribute("hreflang"), new URL(a.href).pathname])),
        // Content photos only (public/places, public/top10); offer cards have their own checks.
        imgs: [...document.querySelectorAll("main img")].filter((i) => /\/(places|top10)\//.test(decodeURIComponent(i.getAttribute("src") ?? ""))).map((i) => ({ src: i.getAttribute("src"), alt: i.getAttribute("alt") ?? "", w: i.getAttribute("width"), h: i.getAttribute("height"), loading: i.getAttribute("loading") })),
        captions: [...document.querySelectorAll("main figcaption")].map((f) => ({ text: f.innerText.trim(), links: f.querySelectorAll("a").length })),
        links: [...document.querySelectorAll("main a[href^='/']")].map((a) => a.getAttribute("href")).filter((h) => !h.includes("?") && !h.includes("#")),
      };
    });
    ok(d.h1.length === 1, `${tag}: exactly one h1 (${d.h1.length})`);
    // The keyword is the place name for hubs ("Sur", "Tenerife" are too short or stop words for the generic check),
    // else a shared significant word or the same opening words ("Qué ver en el sur…").
    const name = pg.kind === "island" ? pg.file?.name ?? "Tenerife" : pg.file?.name;
    const opening = words(d.h1[0] ?? "").slice(0, 4).join(" ");
    // Name words may be inflected in the h2 (ru "Юг" → "юге"): compare without the last letter.
    const nameIn = (n) => words(n).filter((w) => !STOP.has(w)).every((w) => words(d.h2).some((x) => x.startsWith(w.slice(0, Math.max(2, w.length - 1)))));
    const kw = sharedKeyword(d.h1[0] ?? "", d.h2) || (name && nameIn(name) && name) || (words(d.h2).join(" ").startsWith(opening) && opening);
    ok(!!kw, `${tag}: first h2 shares the h1 keyword${kw ? ` "${kw}"` : ""} (h1 "${d.h1[0]}" / h2 "${d.h2}")`);
    // Breadcrumbs: visible trail + JSON-LD with the same number of items, absolute URLs, home of the language first.
    const bl = d.ld.find((x) => x["@type"] === "BreadcrumbList")?.itemListElement ?? [];
    ok(d.crumbs.length >= 2 && bl.length === d.crumbs.length && bl.slice(0, -1).every((i) => /^https?:\/\//.test(i.item ?? "")) && !d.crumbs.at(-1).href,
      `${tag}: breadcrumbs (${d.crumbs.map((c) => c.text).join(" › ")}) + BreadcrumbList JSON-LD`);
    ok(new URL(bl[0]?.item ?? "http://x/none").pathname === (pg.l === "es" ? "/" : `/${pg.l}`), `${tag}: breadcrumb starts at the ${pg.l} home`);
    // Parent places in the trail when they have a page in this language.
    if (pg.place?.parent && placeLangs(pg.place.parent).includes(pg.l)) {
      ok(d.crumbs.some((c) => c.href === U.hub(pg.l, pg.place.parent)), `${tag}: breadcrumb links the parent ${pg.place.parent}`);
    }
    // JSON-LD types.
    const types = new Set(d.ld.map((x) => x["@type"]));
    const want = { island: ["TouristDestination"], index: ["ItemList"], hub: ["TouristDestination"], "zone-hub": ["TouristDestination"], todo: ["ItemList"], top: ["ItemList"] }[pg.kind];
    const faq = pg.kind === "todo" ? pg.file?.todo?.faq : pg.kind === "top" ? pg.file?.faq : pg.place ? pg.file?.hub?.faq : undefined;
    if (faq?.length) want.push("FAQPage");
    ok(want.every((x) => types.has(x)), `${tag}: JSON-LD ${want.join(", ")} (found ${[...types].join(", ")})`);
    if (pg.kind === "top") {
      const list = d.ld.find((x) => x["@type"] === "ItemList");
      ok(list?.itemListElement?.length === 10, `${tag}: ItemList with 10 items (${list?.itemListElement?.length})`);
    }
    // Images: alt text and intrinsic dimensions; the hero is preloaded, the rest lazy.
    const badImg = d.imgs.filter((i) => !i.alt.trim() || !i.w || !i.h);
    ok(badImg.length === 0, `${tag}: ${d.imgs.length} images, all with alt and width/height${badImg.length ? `: ${badImg.slice(0, 3).map((i) => i.src).join(", ")}` : ""}`);
    if (pg.cover) {
      ok(d.imgs.length > 0 && d.imgs[0].loading !== "lazy", `${tag}: cover photo first, not lazy`);
      ok(d.imgs.slice(1).every((i) => i.loading === "lazy"), `${tag}: images below the hero are lazy`);
    }
    const badCap = d.captions.filter((c) => !c.text.startsWith(`${PHOTO[pg.l]}:`) || c.links < 1);
    credits += d.captions.length;
    ok(badCap.length === 0, `${tag}: ${d.captions.length} photo credits "${PHOTO[pg.l]}: author · licence" linked`);
    // Merged zone pages keep their single h1 and add the place summary.
    if (pg.kind === "zone-hub") {
      ok(d.h2s.includes(pg.file.hub.h2), `${tag}: place summary h2 "${pg.file.hub.h2}" merged into the zone page`);
      if (todoLangs(pg.place.slug).includes(pg.l)) ok(d.links.includes(U.todo(pg.l, pg.place.slug)), `${tag}: links its things-to-do page`);
    }
    if (pg.kind === "zone-hub") {
      // The zone page is the place hub here: hub h1, and "things to do" stays with the que-hacer page.
      ok(d.h1[0] === pg.file.hub.h1, `${tag}: h1 is the place hub h1 "${pg.file.hub.h1}" (got "${d.h1[0]}")`);
      const title = await p.title();
      ok(!pg.file.todo || (d.h1[0] !== pg.file.todo.h1 && !title.startsWith(pg.file.todo.metaTitle)), `${tag}: title/h1 differ from the things-to-do page ("${title}")`);
    }
    // Island hub: the island's things-to-do items are a section here, linking the "que hacer en Tenerife" landing.
    if (pg.kind === "island" && pg.file?.todo?.items?.length) {
      const items = await p.locator("main h3").allInnerTexts();
      ok(pg.file.todo.items.every((i) => items.includes(i.title)), `${tag}: ${pg.file.todo.items.length} island things-to-do items rendered as a section`);
      ok(d.links.includes(LANDING_TODO[pg.l]), `${tag}: links the landing ${LANDING_TODO[pg.l]}`);
    }
    if (pg.kind === "todo") ok(d.links.includes(U.hub(pg.l, pg.place.slug)) || !d.crumbs.length, `${tag}: links back to the place hub`);
    // hreflang = languages with a file (+ x-default → en, else es); canonical = this URL; listed in the sitemap.
    if (pg.langs) {
      const expected = Object.fromEntries(pg.langs.map((l) => [l, pg.kind === "island" ? U.island(l) : pg.kind === "index" ? U.index(l) : pg.kind === "hub" ? U.hub(l, pg.place.slug) : pg.kind === "todo" ? U.todo(l, pg.place.slug) : U.top(l, pg.topic)]));
      expected["x-default"] = expected.en ?? expected.es;
      const got = JSON.stringify(Object.entries(d.hreflang).sort());
      ok(got === JSON.stringify(Object.entries(expected).sort()), `${tag}: hreflang = ${Object.keys(expected).join(",")}${got === JSON.stringify(Object.entries(expected).sort()) ? "" : ` (got ${Object.keys(d.hreflang).join(",")})`}`);
      // Sitemap entry: the same alternates (+ x-default) and a real lastModified (content file date, not in the future).
      const e = SM.get(pg.path);
      const smAlts = JSON.stringify(Object.entries(e?.alts ?? {}).sort());
      ok(smAlts === JSON.stringify(Object.entries(expected).sort()), `${tag}: sitemap alternates = ${Object.keys(expected).join(",")}${smAlts === JSON.stringify(Object.entries(expected).sort()) ? "" : ` (got ${Object.keys(e?.alts ?? {}).join(",")})`}`);
      const lm = e?.lastmod ? Date.parse(e.lastmod) : NaN;
      ok(lm > Date.parse("2026-01-01") && lm <= Date.now() + 60_000, `${tag}: sitemap lastmod ${e?.lastmod}`);
    }
    ok(new URL(d.canonical, base).pathname === pg.path, `${tag}: canonical ${d.canonical}`);
    ok(SITEMAP.has(pg.path), `${tag}: in the sitemap`);
    // Internal links: all 200, only to sitemap pages, never to itself.
    const targets = [...new Set(d.links)].filter((h) => h !== pg.path);
    const bad = [];
    for (const h of targets) if ((await status(h)) !== 200) bad.push(`${h} ${STATUS.get(h)}`);
    ok(bad.length === 0, `${tag}: ${targets.length} internal links answer 200${bad.length ? `: ${bad.slice(0, 5).join(", ")}` : ""}`);
    const out = targets.filter((h) => !SITEMAP.has(h) && !ALLOWED_NOINDEX.test(h));
    ok(out.length === 0, `${tag}: links only to sitemap pages${out.length ? `: ${out.slice(0, 5).join(", ")}` : ""}`);
  });
}
const anyCredit = Object.values(images).some((i) => /^CC BY/i.test(i.license ?? "") && fileOk(i.file));
if (anyCredit) ok(credits > 0, `photo credit lines rendered (${credits})`);

// ---------- 2. markdown links in every content file resolve (Spanish canonical paths) ----------
await step("content links", async () => {
  const files = [];
  for (const dir of [`${C}/places`, `${C}/top10`, `${C}/categories`]) for (const l of LANGS) if (existsSync(`${dir}/${l}`)) for (const f of readdirSync(`${dir}/${l}`)) if (f.endsWith(".json")) files.push(`${dir}/${l}/${f}`);
  const links = new Map();
  for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/\]\((\/[^)\s]*)\)/g)) links.set(m[1], [...(links.get(m[1]) ?? []), f]);
  const bad = [];
  // Blog links: the post must exist, live here (200) or as an article in docs/seo/articles (imported into the blog
  // store later; until then the pages show plain text). A link matching neither is a broken link: FAIL.
  const articles = new Set();
  for (const l of LANGS) {
    const dir = `docs/seo/articles/${l}`;
    if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith(".md")) {
      const slug = readFileSync(`${dir}/${f}`, "utf8").match(/^slug:\s*"?([^"\r\n]+)/m)?.[1]?.trim() ?? f.slice(0, -3);
      articles.add(`${pre(l)}/blog/${slug}`);
    }
  }
  const notLive = [];
  for (const [h, fs] of links) {
    const s = await status(h.split("#")[0]);
    if (s === 200) continue;
    const where = `${h} ${s} (${fs[0]}${fs.length > 1 ? ` +${fs.length - 1}` : ""})`;
    (/^\/([a-z]{2}\/)?blog\/[^/]+$/.test(h) && articles.has(h) ? notLive : bad).push(where);
  }
  if (notLive.length) console.log(`INFO ${notLive.length} linked blog articles are not live in this build (plain text until published): ${notLive.join(", ")}`);
  ok(bad.length === 0, `content markdown: all ${links.size} internal link targets answer 200${bad.length ? ` — unknown: ${bad.slice(0, 8).join(", ")}` : ""}`);
  const bare = [];
  for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/\]\((?!\/|https:\/\/)([^)]*)\)/g)) bare.push(`${m[1]} (${f})`);
  ok(bare.length === 0, `content markdown: links are Spanish paths or https${bare.length ? `: ${bare.slice(0, 5).join(", ")}` : ""}`);
});

// ---------- 2b. category guides (content/categories/<lang>/<slug>.json) on the category pages ----------
// Per category and language: 200, one h1, the first h2 is still the offer listing heading, the guide is rendered
// below the offers with at least 350 words, FAQPage JSON-LD with the file's questions, every guide link answers
// 200 and is in the sitemap, and the "more ideas" block links the landing that fits the category.
const CAT_SEG = { es: "categoria-producto", en: "category", fr: "categorie", de: "kategorie", it: "categoria", ru: "kategoriya" };
const CATS = ["restaurantes", "bebidas", "dulces", "experiencias", "bienestar", "fiesta"];
const LANDING = {
  spa: { es: "/spa-tenerife", en: "/en/spa-deals-tenerife", fr: "/fr/offres-spa-tenerife", de: "/de/spa-angebote-teneriffa", it: "/it/offerte-spa-tenerife", ru: "/ru/spa-na-tenerife" },
  night: { es: "/que-hacer-en-tenerife-de-noche", en: "/en/nightlife-deals-tenerife", fr: "/fr/tenerife-la-nuit", de: "/de/nachtleben-angebote-teneriffa", it: "/it/tenerife-di-notte", ru: "/ru/skidki-na-nochnye-razvlecheniya-tenerife" },
};
const CAT_LANDING = { bienestar: LANDING.spa, fiesta: LANDING.night, bebidas: LANDING.night };
const catH1s = new Map();
for (const l of LANGS) for (const slug of CATS) {
  const path = `${pre(l)}/${CAT_SEG[l]}/${slug}`;
  const tag = `${l} category ${path}`;
  await step(tag, async () => {
    const f = read(`content/categories/${l}/${slug}.json`);
    ok(!!f, `${tag}: content/categories/${l}/${slug}.json exists`);
    if (!f) return;
    const r = await p.goto(base + path);
    ok(r.status() === 200 && new URL(p.url()).pathname === path, `${tag} → 200 without redirect`);
    const d = await p.evaluate(() => {
      const g = document.querySelector("[data-testid=category-guide]");
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => { try { const j = JSON.parse(s.textContent); return Array.isArray(j) ? j : [j]; } catch { return []; } });
      return {
        h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim()),
        h2: document.querySelector("h2")?.innerText.trim() ?? "",
        guideH2s: g ? [...g.querySelectorAll("h2")].map((h) => h.innerText.trim()) : [],
        guideText: g?.innerText ?? "",
        guideAfterOffers: !!g && [...document.querySelectorAll("main a[href*='/']")].some((a) => /\/(producto|product|produit|produkt|prodotto)\//.test(a.getAttribute("href")) && (a.compareDocumentPosition(g) & Node.DOCUMENT_POSITION_FOLLOWING)),
        guideLinks: g ? [...g.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")) : [],
        links: [...document.querySelectorAll("main a[href^='/']")].map((a) => a.getAttribute("href")),
        faq: ld.find((x) => x["@type"] === "FAQPage")?.mainEntity ?? null,
      };
    });
    ok(d.h1.length === 1, `${tag}: exactly one h1 (${d.h1.join(" | ")})`);
    catH1s.set(`${l}:${slug}`, d.h1[0]);
    ok(!!d.h2 && d.h2 !== f.h2 && !d.guideH2s.includes(d.h2), `${tag}: first h2 is the listing heading ("${d.h2}")`);
    ok(d.guideH2s[0] === f.h2 && f.sections.every((s) => d.guideH2s.includes(s.h2)), `${tag}: guide h2 + ${f.sections.length} section h2s rendered`);
    ok(d.guideAfterOffers, `${tag}: guide rendered below the offer listing`);
    const n = words(d.guideText).length;
    ok(n >= 350, `${tag}: guide has ${n} words (min 350)`);
    ok(Array.isArray(d.faq) && d.faq.length === (f.faq?.length ?? 0) && d.faq.length >= 3, `${tag}: FAQPage JSON-LD with ${d.faq?.length ?? 0} questions`);
    const targets = [...new Set(d.guideLinks)];
    ok(targets.length >= 4, `${tag}: ${targets.length} internal links in the guide`);
    const bad = [];
    for (const h of targets) if ((await status(h)) !== 200) bad.push(`${h} ${STATUS.get(h)}`);
    ok(bad.length === 0, `${tag}: guide links answer 200${bad.length ? `: ${bad.join(", ")}` : ""}`);
    const out = targets.filter((h) => !SITEMAP.has(h));
    ok(out.length === 0, `${tag}: guide links only to sitemap pages${out.length ? `: ${out.join(", ")}` : ""}`);
    if (CAT_LANDING[slug]) ok(d.links.includes(CAT_LANDING[slug][l]), `${tag}: links the landing ${CAT_LANDING[slug][l]}`);
  });
}
// The experiences category no longer shares its h1 with the "things to do in Tenerife" landing.
for (const l of LANGS) {
  await step(`${l} experiencias h1`, async () => {
    await p.goto(base + LANDING_TODO[l]);
    const landingH1 = (await p.locator("h1").first().innerText()).trim();
    const catH1 = catH1s.get(`${l}:experiencias`);
    ok(!!catH1 && catH1 !== landingH1, `${l}: experiencias h1 "${catH1}" differs from the landing h1 "${landingH1}"`);
  });
}

// ---------- 3. fallback languages, route precedence and the localized segment ----------
await step("fallbacks and routing", async () => {
  const withEs = places.find((x) => !x.zone && placeLangs(x.slug).includes("es") && placeLangs(x.slug).length < LANGS.length);
  if (withEs) {
    const l = LANGS.find((x) => !placeLangs(withEs.slug).includes(x));
    const r = await fetch(base + U.hub(l, withEs.slug));
    const html = await r.text();
    ok(r.status === 200 && !SITEMAP.has(U.hub(l, withEs.slug)) && /<meta name="robots" content="noindex/.test(html), `${l} ${withEs.slug}: fallback text answers 200, noindex, not in the sitemap`);
  }
  const todoPlace = places.find((x) => todoLangs(x.slug).includes("en"));
  if (todoPlace) {
    const r = await fetch(base + `/en/tenerife/${todoPlace.slug}/que-hacer`, { redirect: "manual" });
    ok([301, 308].includes(r.status) && new URL(r.headers.get("location"), base).pathname === U.todo("en", todoPlace.slug), `/en/…/que-hacer redirects to ${U.todo("en", todoPlace.slug)} (${r.status})`);
    const r2 = await fetch(base + `/de/tenerife/${todoPlace.slug}/unternehmungen`, { redirect: "follow" });
    ok(r2.status === 200 && new URL(r2.url).pathname === U.todo("de", todoPlace.slug), `/de/tenerife/…/unternehmungen ends at ${U.todo("de", todoPlace.slug)} (${new URL(r2.url).pathname})`);
  }
  for (const l of LANGS) {
    for (const path of [...new Set([`${U.island(l)}/${TODO[l]}`, `${pre(l)}/tenerife/que-hacer`])]) {
      const r = await fetch(base + path, { redirect: "manual" });
      ok(r.status === 301 && new URL(r.headers.get("location"), base).pathname === LANDING_TODO[l], `${path} → 301 ${LANDING_TODO[l]} (${r.status} ${r.headers.get("location")})`);
    }
  }
  ok(![...SITEMAP].some((h) => /\/(tenerife|teneriffa)\/(que-hacer|things-to-do|que-faire|unternehmungen|cosa-fare|chem-zanyatsya)$/.test(h)), "no island things-to-do page in the sitemap");
  ok((await status("/tenerife/costa-adeje/bienestar")) === 200, "zone × category page still answers 200 (/tenerife/costa-adeje/bienestar)");
  ok((await status("/tenerife/no-such-place")) === 404 && (await status("/tenerife/top-10/no-such-list")) === 404, "unknown place and top-10 slugs 404");
  ok((await status(U.island("es"))) === 200 && (await status(U.index("de"))) === 200, "island hub and top-10 index answer 200");
  // Zone pages link up to their municipality and region.
  for (const z of places.filter((x) => x.zone && x.parent)) {
    const up = [z.parent, places.find((x) => x.slug === z.parent)?.parent].filter((s) => s && placeLangs(s).includes("es"));
    if (!up.length) continue;
    const html = await (await fetch(base + U.hub("es", z.slug))).text();
    ok(up.every((s) => html.includes(`href="${U.hub("es", s)}"`)), `zone ${z.slug} links its parent places (${up.join(", ")})`);
  }
});

await b.close();
