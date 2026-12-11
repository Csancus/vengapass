// On-page SEO structure in all six languages: one h1, a first h2 that repeats the H1's keyword, title and
// description lengths, canonical, breadcrumbs (visible nav + BreadcrumbList JSON-LD) where they belong.
// Contextual internal links (keyword anchors to other indexable pages, all 200, no self links) and the footer
// "latest guides" links. Then every URL of /sitemap.xml: one h1, title and description, no duplicates across URLs.
// Preview mode: bash tests/e2e/build.sh && bash tests/e2e/run.sh seo
import { chromium } from "playwright";
const base = "http://localhost:3311";
const b = await chromium.launch();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (name, fn) => { try { await fn(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };

const LANGS = ["es", "en", "fr", "de", "it", "ru"];
const PRODUCT = "circuito-spa-y-masaje-para-dos-costa-adeje";
const VENDOR = "oceano-spa";
// Expected public URLs per language (independent of the app's own maps on purpose). blogPost is picked from the blog index.
const U = {
  es: { home: "/", shop: "/tienda", category: "/categoria-producto/restaurantes", zone: "/tenerife/costa-adeje", zoneCat: "/tenerife/costa-adeje/bienestar", landing: "/que-hacer-en-tenerife", product: `/producto/${PRODUCT}`, vendor: `/vendors/${VENDOR}`, vendors: "/negocios", blog: "/blog", legal: "/aviso-legal", b2b: "/para-negocios", login: "/acceder" },
  en: { home: "/en", shop: "/en/shop", category: "/en/category/restaurantes", zone: "/en/tenerife/costa-adeje", zoneCat: "/en/tenerife/costa-adeje/bienestar", landing: "/en/tenerife-activity-deals", product: `/en/product/${PRODUCT}`, vendor: `/en/vendors/${VENDOR}`, vendors: "/en/businesses", blog: "/en/blog", legal: "/en/legal-notice", b2b: "/en/for-businesses", login: "/en/login" },
  fr: { home: "/fr", shop: "/fr/boutique", category: "/fr/categorie/restaurantes", zone: "/fr/tenerife/costa-adeje", zoneCat: "/fr/tenerife/costa-adeje/bienestar", landing: "/fr/offres-activites-tenerife", product: `/fr/produit/${PRODUCT}`, vendor: `/fr/etablissements/${VENDOR}`, vendors: "/fr/commerces", blog: "/fr/blog", legal: "/fr/mentions-legales", b2b: "/fr/professionnels", login: "/fr/connexion" },
  de: { home: "/de", shop: "/de/shop", category: "/de/kategorie/restaurantes", zone: "/de/teneriffa/costa-adeje", zoneCat: "/de/teneriffa/costa-adeje/bienestar", landing: "/de/unternehmungen-teneriffa", product: `/de/produkt/${PRODUCT}`, vendor: `/de/anbieter/${VENDOR}`, vendors: "/de/unternehmen", blog: "/de/blog", legal: "/de/impressum", b2b: "/de/fuer-unternehmen", login: "/de/anmelden" },
  it: { home: "/it", shop: "/it/negozio", category: "/it/categoria/restaurantes", zone: "/it/tenerife/costa-adeje", zoneCat: "/it/tenerife/costa-adeje/bienestar", landing: "/it/offerte-attivita-tenerife", product: `/it/prodotto/${PRODUCT}`, vendor: `/it/attivita/${VENDOR}`, vendors: "/it/locali", blog: "/it/blog", legal: "/it/note-legali", b2b: "/it/per-le-aziende", login: "/it/accedi" },
  ru: { home: "/ru", shop: "/ru/magazin", category: "/ru/kategoriya/restaurantes", zone: "/ru/tenerife/costa-adeje", zoneCat: "/ru/tenerife/costa-adeje/bienestar", landing: "/ru/chto-delat-na-tenerife", product: `/ru/produkt/${PRODUCT}`, vendor: `/ru/zavedeniya/${VENDOR}`, vendors: "/ru/kompanii", blog: "/ru/blog", legal: "/ru/pravovaya-informatsiya", b2b: "/ru/dlya-biznesa", login: "/ru/vhod" },
};
// Search-intent landings audited one by one (brunch, romantic dinner, birthday, Valentine's, plus the family and
// rainy-day deals pages that must not clash with their top-10 lists). Each must also have ≥ 3 inlinks from other pages' <main>.
const LANDINGS = {
  es: ["/brunch-tenerife", "/cena-romantica-tenerife", "/celebrar-cumpleanos-tenerife", "/san-valentin-tenerife", "/planes-con-ninos-tenerife", "/que-hacer-en-tenerife-cuando-llueve"],
  en: ["/en/brunch-deals-tenerife", "/en/romantic-dinner-tenerife", "/en/birthday-ideas-tenerife", "/en/valentines-day-tenerife", "/en/family-deals-tenerife", "/en/rainy-day-tenerife"],
  fr: ["/fr/offres-brunch-tenerife", "/fr/diner-romantique-tenerife", "/fr/anniversaire-tenerife", "/fr/saint-valentin-tenerife", "/fr/offres-famille-tenerife", "/fr/offres-jour-de-pluie-tenerife"],
  de: ["/de/brunch-angebote-teneriffa", "/de/romantisches-abendessen-teneriffa", "/de/geburtstag-feiern-teneriffa", "/de/valentinstag-teneriffa", "/de/familien-angebote-teneriffa", "/de/regentag-angebote-teneriffa"],
  it: ["/it/offerte-brunch-tenerife", "/it/cena-romantica-tenerife", "/it/festeggiare-compleanno-tenerife", "/it/san-valentino-tenerife", "/it/offerte-famiglie-tenerife", "/it/offerte-giorno-di-pioggia-tenerife"],
  ru: ["/ru/skidki-na-branch-tenerife", "/ru/romanticheskiy-uzhin-tenerife", "/ru/den-rozhdeniya-na-tenerife", "/ru/den-svyatogo-valentina-tenerife", "/ru/skidki-dlya-semey-tenerife", "/ru/skidki-v-dozhdlivyy-den-tenerife"],
};
const NEW_LANDINGS = Object.values(LANDINGS).flatMap((ps) => ps.slice(0, 4));
const CRUMBS = new Set(["category", "zone", "zoneCat", "landing", "product", "vendor", "vendors", "blog", "blogPost", "legal"]);
const NO_CRUMBS = new Set(["home", "login"]);
// Minimum number of contextual links (in <main>, to other indexable pages) per page type.
const MIN_LINKS = { home: 8, shop: 6, category: 6, zone: 6, zoneCat: 4, landing: 6, product: 4, vendor: 3, vendors: 4, blog: 6, blogPost: 4, b2b: 3 };
// Anchor texts that say nothing about the target.
const GENERIC = /^(click here|here|more|read more|see more|learn more|ver más|leer más|más|aquí|haz clic aquí|en savoir plus|lire la suite|plus|ici|mehr|weiterlesen|hier|altro|leggi di più|scopri di più|qui|ещё|подробнее|читать далее|здесь|→)$/i;

// Words that never carry the keyword (articles, prepositions, brand, the island itself) in the six languages.
const STOP = new Set(`para como with from your that this what when where the and for los las del una unos unas
  pour avec dans votre vous les des une sur aux chez entre plus
  fuer für mit und der die das den dem des ein eine einen einem auf von bei zum zur ihre ihren ihr
  per con nella nelle della delle degli dello alla alle agli una uno gli sul sulla dei
  для как это что где при или без над под про ваш ваши ваше всех всё все на по в и с
  tenerife teneriffa тенерифе vengapass`.split(/\s+/).filter(Boolean));
const words = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
const stem = (w) => w.slice(0, Math.max(4, Math.min(w.length - 2, 6)));
/** A significant H1 word (4+ letters, not a stop word) whose stem appears in the H2. */
function sharedKeyword(h1, h2) {
  const hw = words(h2);
  let sig = words(h1).filter((w) => w.length >= 4 && !STOP.has(w));
  if (!sig.length) sig = words(h1).filter((w) => w.length >= 3); // e.g. "Where to eat in Tenerife"
  return sig.find((w) => hw.some((x) => x.startsWith(stem(w))));
}

async function audit(p, l, kind, path) {
  const r = await p.goto(base + path);
  const tag = `${l} ${kind} ${path}`;
  ok(r.status() === 200, `${tag} → 200`);
  const d = await p.evaluate(() => {
    const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter((h) => !h.closest("[hidden],template"));
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => { try { const j = JSON.parse(s.textContent); return Array.isArray(j) ? j : [j]; } catch { return []; } });
    const crumb = document.querySelector('nav[aria-label] ol');
    return {
      h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim()),
      h2: document.querySelector("h2")?.innerText.trim() ?? "",
      levels: hs.map((h) => Number(h.tagName[1])),
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      nav: !!crumb && crumb.closest("nav").getAttribute("aria-label").length > 0,
      navLast: crumb ? { linked: !!crumb.querySelector("li:last-child a"), current: crumb.querySelector("li:last-child [aria-current=page]") !== null } : null,
      ldCrumbs: ld.filter((x) => x["@type"] === "BreadcrumbList").map((x) => x.itemListElement),
      links: [...document.querySelectorAll("main a[href^='/']")].map((a) => ({
        href: a.getAttribute("href"),
        text: (a.innerText || a.getAttribute("aria-label") || a.querySelector("img")?.alt || "").replace(/\s+/g, " ").trim(),
      })),
    };
  });
  ok(d.h1.length === 1, `${tag}: exactly one h1 (${d.h1.length}: ${d.h1.join(" | ").slice(0, 80)})`);
  const kw = sharedKeyword(d.h1[0] ?? "", d.h2);
  ok(!!kw, `${tag}: first h2 shares the h1 keyword${kw ? ` "${kw}"` : ""} (h1 "${d.h1[0]}" / h2 "${d.h2}")`);
  const firstH2 = d.levels.indexOf(2);
  ok(firstH2 >= 0 && !d.levels.slice(0, firstH2).some((x) => x > 2), `${tag}: no h3+ before the first h2`);
  ok(d.title.length >= 10 && d.title.length <= 65 && !/Vengapass.*\|\s*Vengapass/i.test(d.title), `${tag}: title ${d.title.length} chars "${d.title}"`);
  ok(d.desc.length >= 50 && d.desc.length <= 160, `${tag}: description ${d.desc.length} chars`);
  ok(!!d.canonical, `${tag}: canonical ${d.canonical ? new URL(d.canonical).pathname : "missing"}`);
  if (CRUMBS.has(kind)) {
    ok(d.nav && d.navLast && !d.navLast.linked && d.navLast.current, `${tag}: breadcrumb nav (ol, current item not linked)`);
    const items = d.ldCrumbs[0] ?? [];
    ok(items.length >= 2 && items.slice(0, -1).every((i) => /^https?:\/\//.test(i.item ?? "")), `${tag}: BreadcrumbList JSON-LD with absolute URLs (${items.length} items)`);
    const home = items[0]?.item ? new URL(items[0].item).pathname : "";
    ok(home === (l === "es" ? "/" : `/${l}`), `${tag}: breadcrumb starts at the ${l} home (${home})`);
  }
  if (NO_CRUMBS.has(kind)) ok(!d.nav && d.ldCrumbs.length === 0, `${tag}: no breadcrumbs`);
  // Internal links in the page body: never to itself, keyword anchors, indexable targets (in the sitemap), all 200.
  const here = new URL(p.url()).pathname;
  const body = d.links.filter((x) => !x.href.includes("?") && !x.href.includes("#"));
  ok(!body.some((x) => x.href === here), `${tag}: no link to itself`);
  const generic = body.filter((x) => GENERIC.test(x.text.replace(/[→›»]/g, "").trim()) || !x.text);
  ok(generic.length === 0, `${tag}: no generic or empty anchor texts${generic.length ? `: ${generic.slice(0, 4).map((x) => `"${x.text}" ${x.href}`).join(", ")}` : ""}`);
  if (MIN_LINKS[kind]) {
    const targets = [...new Set(body.map((x) => x.href))].filter((h) => h !== here);
    const indexable = targets.filter((h) => SITEMAP.has(h));
    ok(indexable.length >= MIN_LINKS[kind], `${tag}: ${indexable.length} internal links to indexable pages (min ${MIN_LINKS[kind]})`);
    const notIndexable = targets.filter((h) => !SITEMAP.has(h) && !ALLOWED_NOINDEX.test(h));
    ok(notIndexable.length === 0, `${tag}: no links to pages outside the sitemap${notIndexable.length ? `: ${notIndexable.slice(0, 5).join(", ")}` : ""}`);
    const bad = [];
    for (const h of targets) if (!STATUS.has(h)) STATUS.set(h, (await fetch(base + h)).status);
    for (const h of targets) if (STATUS.get(h) !== 200) bad.push(`${h} ${STATUS.get(h)}`);
    ok(bad.length === 0, `${tag}: every internal link answers 200${bad.length ? `: ${bad.slice(0, 5).join(", ")}` : ""}`);
  }
  return d;
}

// Indexable pages = the sitemap. Links to legal pages, login, cart and favourites are fine (noindex, follow).
const sitemapXml = await (await fetch(base + "/sitemap.xml")).text();
const SITEMAP = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
const ALLOWED_NOINDEX = /^\/((en|fr|de|it|ru)\/)?(condiciones-generales|terms|conditions-generales|agb|condizioni-generali|usloviya|acceder|login|connexion|anmelden|accedi|vhod|feedback|avis|otzyv|favoritos|favorites|favoris|favoriten|preferiti|izbrannoe)$|\/blog\/rss\.xml$/;
const STATUS = new Map();

// 1. Representative pages in every language.
for (const l of LANGS) {
  await step(`pages ${l}`, async () => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    for (const [kind, path] of Object.entries(U[l])) {
      await step(`${l} ${kind}`, () => audit(p, l, kind, path));
      if (kind === "blog") {
        // A post in this language, or the fallback (English) post the index links to.
        const hrefs = (await p.locator("main a[href*='/blog/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).filter((h) => !h.endsWith("/rss.xml"));
        const own = hrefs.find((h) => h.startsWith(l === "es" ? "/blog/" : `/${l}/blog/`));
        const post = own ?? hrefs.find((h) => /\/blog\/[^/]+$/.test(h));
        ok(!!post, `${l} blog index links to a post (${post})`);
        if (post) await step(`${l} blogPost`, () => audit(p, own ? l : post.startsWith("/blog/") ? "es" : post.split("/")[1], "blogPost", post));
      }
    }
    await p.close();
  });
}

// 1b. The search-intent landings: same audit as the representative landing, all in the sitemap, and their H1
// differs from every top-10 H1 of the language (the top-10 lists own the informational query).
for (const l of LANGS) {
  await step(`intent landings ${l}`, async () => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    const top10 = new Set();
    for (const h of [...SITEMAP].filter((x) => x.includes("/top-10/") && (l === "es" ? !/^\/(en|fr|de|it|ru)\//.test(x) : x.startsWith(`/${l}/`)))) {
      const html = await (await fetch(base + h)).text();
      const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
      if (m) top10.add(m[1].replace(/<[^>]+>/g, "").trim().toLowerCase());
    }
    for (const path of LANDINGS[l]) {
      ok(SITEMAP.has(path), `${l} landing ${path} is in the sitemap`);
      const d = await audit(p, l, "landing", path);
      ok(!top10.has((d?.h1[0] ?? "").toLowerCase()), `${l} landing ${path}: H1 differs from the top-10 H1s ("${d?.h1[0]}")`);
    }
    await p.close();
  });
}

// 2. Footer: the latest guides of the page language (from the blog store), each one 200; none from other languages.
for (const l of LANGS) {
  await step(`footer ${l}`, async () => {
    const p = await (await b.newContext()).newPage();
    await p.goto(base + U[l].blog);
    const prefix = l === "es" ? "/blog/" : `/${l}/blog/`;
    const own = [...new Set((await p.locator("main a[href*='/blog/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).filter((h) => h.startsWith(prefix) && !h.endsWith("/rss.xml")))];
    await p.goto(base + U[l].home);
    const foot = (await p.locator("footer [data-testid=footer-blog] a").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).filter((h) => /\/blog\/[^/]+$/.test(h));
    if (own.length) {
      ok(foot.length >= Math.min(4, own.length) && foot.every((h) => h.startsWith(prefix)), `${l} footer lists ${foot.length} latest ${l} guides`);
      const bad = [];
      for (const h of foot) { const r = await fetch(base + h); if (r.status !== 200) bad.push(`${h} ${r.status}`); }
      ok(bad.length === 0, `${l} footer guide links answer 200${bad.length ? `: ${bad.join(", ")}` : ""}`);
    } else ok(foot.length === 0, `${l} footer: no guides from other languages (no ${l} posts)`);
    const n = await p.locator("footer a[href^='/']").count();
    ok(n >= 25 && n <= 55, `${l} footer has ${n} internal links (25–55)`);
    // "Tenerife" column of the Places section: island guide, regions, top-10 index (where indexable), all in the sitemap.
    const ten = await p.locator("footer [data-testid=footer-tenerife] a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    ok(ten.every((h) => SITEMAP.has(h)), `${l} footer Tenerife column: ${ten.length} links, all in the sitemap`);
    await p.close();
  });
}

// 3. Every URL in the sitemap: one h1, title and description; no duplicate titles or descriptions.
await step("sitemap crawl", async () => {
  const paths = [...SITEMAP];
  ok(paths.length > 50, `sitemap lists ${paths.length} URLs`);
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const res = [];
  const queue = [...paths];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let path; (path = queue.shift()); ) {
      const r = await fetch(base + path);
      const html = await r.text();
      const head = html.slice(0, html.indexOf("</head>") + 1 || undefined);
      const main = html.slice(html.indexOf("<main"), html.indexOf("</main>") + 1 || undefined);
      res.push({
        path,
        status: r.status,
        h1: (html.match(/<h1[\s>]/g) ?? []).length,
        title: decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
        desc: decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
        links: new Set([...main.matchAll(/<a[^>]+href="(\/[^"?#]*)"/g)].map((m) => m[1])),
      });
    }
  }));
  const bad = (f) => res.filter(f).map((x) => x.path);
  const report = (list, msg) => ok(list.length === 0, `${msg}${list.length ? `: ${list.length} — ${list.slice(0, 6).join(", ")}` : ""}`);
  report(bad((x) => x.status !== 200), `sitemap: all ${res.length} URLs answer 200`);
  report(bad((x) => x.h1 !== 1), "sitemap: every page has exactly one h1");
  report(bad((x) => x.title.length < 10), "sitemap: every page has a title");
  report(bad((x) => x.desc.length < 50), "sitemap: every page has a description");
  report(bad((x) => x.title.length > 65), "sitemap: titles at most 65 characters");
  report(bad((x) => x.desc.length > 160), "sitemap: descriptions at most 160 characters");
  report(bad((x) => /Vengapass.*\|\s*Vengapass/i.test(x.title)), "sitemap: no double brand in titles");
  // Inlinks of the new search-intent landings: linked from the body of at least 3 other indexable pages.
  for (const path of NEW_LANDINGS) {
    const from = res.filter((x) => x.path !== path && x.links.has(path)).map((x) => x.path);
    ok(from.length >= 3, `sitemap: ${path} has ${from.length} inlinks from other pages (min 3)${from.length ? `: ${from.slice(0, 4).join(", ")}` : ""}`);
  }
  for (const key of ["title", "desc"]) {
    const seen = new Map();
    for (const x of res) seen.set(x[key], [...(seen.get(x[key]) ?? []), x.path]);
    const dups = [...seen.entries()].filter(([v, ps]) => v && ps.length > 1);
    ok(dups.length === 0, `sitemap: no duplicate ${key === "title" ? "titles" : "descriptions"}${dups.length ? ` (${dups.length}): ${dups.slice(0, 5).map(([v, ps]) => `"${v.slice(0, 50)}" ${ps.join(" ")}`).join(" ; ")}` : ""}`);
  }
});

await b.close();
