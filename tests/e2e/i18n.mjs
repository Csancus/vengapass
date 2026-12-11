// Multilingual site (es at the root, en/fr/de/it/ru under their prefix with translated segments).
// Preview mode: bash tests/e2e/build.sh && bash tests/e2e/run.sh i18n
import { chromium } from "playwright";
const base = "http://localhost:3311";
const out = process.argv[2];
const b = await chromium.launch();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (name, fn) => { try { await fn(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };

const PRODUCT = "circuito-spa-y-masaje-para-dos-costa-adeje";
const VENDOR = "oceano-spa";
const LANGS = ["es", "en", "fr", "de", "it", "ru"];
// Expected public URLs per language (independent of the app's own maps on purpose).
const U = {
  es: { home: "/", shop: "/tienda", product: "/producto/", vendor: "/vendors/", zone: "/tenerife/costa-adeje", landing: "/que-hacer-en-tenerife", legal: "/aviso-legal", cart: "/carrito", checkout: "/finalizar-pedido", confirm: "/pedido-confirmado", blog: "/blog", subject: "Tu código VENGA!PASS · pedido" },
  en: { home: "/en", shop: "/en/shop", product: "/en/product/", vendor: "/en/vendors/", zone: "/en/tenerife/costa-adeje", landing: "/en/tenerife-activity-deals", legal: "/en/legal-notice", cart: "/en/cart", checkout: "/en/checkout", confirm: "/en/order-confirmed", blog: "/en/blog", subject: "Your VENGA!PASS voucher · order" },
  fr: { home: "/fr", shop: "/fr/boutique", product: "/fr/produit/", vendor: "/fr/etablissements/", zone: "/fr/tenerife/costa-adeje", landing: "/fr/offres-activites-tenerife", legal: "/fr/mentions-legales", cart: "/fr/panier", checkout: "/fr/commande", confirm: "/fr/commande-confirmee", blog: "/fr/blog", subject: "Votre bon VENGA!PASS · commande" },
  de: { home: "/de", shop: "/de/shop", product: "/de/produkt/", vendor: "/de/anbieter/", zone: "/de/teneriffa/costa-adeje", landing: "/de/unternehmungen-teneriffa", legal: "/de/impressum", cart: "/de/warenkorb", checkout: "/de/kasse", confirm: "/de/bestellung-bestaetigt", blog: "/de/blog", subject: "Dein VENGA!PASS-Gutschein · Bestellung" },
  it: { home: "/it", shop: "/it/negozio", product: "/it/prodotto/", vendor: "/it/attivita/", zone: "/it/tenerife/costa-adeje", landing: "/it/offerte-attivita-tenerife", legal: "/it/note-legali", cart: "/it/carrello", checkout: "/it/cassa", confirm: "/it/ordine-confermato", blog: "/it/blog", subject: "Il tuo buono VENGA!PASS · ordine" },
  ru: { home: "/ru", shop: "/ru/magazin", product: "/ru/produkt/", vendor: "/ru/zavedeniya/", zone: "/ru/tenerife/costa-adeje", landing: "/ru/chto-delat-na-tenerife", legal: "/ru/pravovaya-informatsiya", cart: "/ru/korzina", checkout: "/ru/oformlenie-zakaza", confirm: "/ru/zakaz-podtverzhden", blog: "/ru/blog", subject: "Ваш купон VENGA!PASS · заказ" },
};
const productPath = (l) => U[l].product + PRODUCT;
const pathOf = (url) => new URL(url).pathname;
const BAD = /\bundefined\b|\[object Object\]|\bNaN\b/;

async function pageChecks(p, l, path, label) {
  const r = await p.goto(base + path);
  const text = await p.locator("body").innerText();
  ok(r.status() === 200 && pathOf(p.url()) === path, `${l} ${label} ${path} → 200 without redirect`);
  ok((await p.locator("html").getAttribute("lang")) === l, `${l} ${label}: <html lang="${l}">`);
  ok((await p.locator("h1").count()) > 0 && !BAD.test(text), `${l} ${label}: h1, no undefined/NaN text`);
  if (l === "ru") {
    const hrefs = await p.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    ok(hrefs.every((h) => !/[А-яЁё]|%D0|%D1/i.test(h)), `ru ${label}: no Cyrillic in internal URLs`);
  }
}

// 1. Every language: home, shop, product, vendor, zone, landing, legal page.
for (const l of LANGS) {
  await step(`pages ${l}`, async () => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    await pageChecks(p, l, U[l].home, "home");
    await pageChecks(p, l, U[l].shop, "shop");
    await pageChecks(p, l, productPath(l), "product");
    await pageChecks(p, l, U[l].vendor + VENDOR, "vendor");
    await pageChecks(p, l, U[l].zone, "zone");
    await pageChecks(p, l, U[l].landing, "landing");
    await pageChecks(p, l, U[l].legal, "legal");
    ok((await p.locator("article h1").count()) > 0 && !/\[Pending|\[Pendiente/.test(l === "es" || l === "en" ? "" : await p.locator("article").innerText()), `${l} legal page translated (no untranslated pending marker)`);
    await p.close();
  });
}

// 2. SEO tags on the product page of every language: canonical, hreflang for all six, x-default → English.
await step("hreflang + canonical", async () => {
  const p = await (await b.newContext()).newPage();
  for (const l of LANGS) {
    await p.goto(base + productPath(l));
    const canon = await p.locator('link[rel="canonical"]').getAttribute("href");
    ok(canon && pathOf(new URL(canon, base).href) === productPath(l), `${l} canonical → ${canon}`);
    const alts = Object.fromEntries(await p.locator('link[rel="alternate"][hreflang]').evaluateAll((ls) => ls.map((x) => [x.getAttribute("hreflang"), new URL(x.href).pathname])));
    ok(LANGS.every((x) => alts[x] === productPath(x)), `${l} hreflang lists all 6 languages`);
    ok(alts["x-default"] === productPath("en"), `${l} x-default → English (${alts["x-default"]})`);
    ok((await p.locator('meta[property="og:locale"]').getAttribute("content"))?.startsWith(l), `${l} og:locale`);
  }
  // Zone page: the German island segment is translated too.
  await p.goto(base + U.de.zone);
  ok((await p.locator('link[rel="alternate"][hreflang="es"]').getAttribute("href"))?.endsWith("/tenerife/costa-adeje"), "de zone hreflang es → /tenerife/costa-adeje");
  // Blog index of a language without posts: English list shown, not offered in hreflang.
  await p.goto(base + U.fr.blog);
  ok((await p.locator('link[rel="alternate"][hreflang="fr"]').count()) === 0, "fr blog (no posts) not listed in hreflang");
  ok((await p.locator(`a[href^="/en/blog/"]`).count()) > 0, "fr blog falls back to the English guides");
  await p.close();
});

// 3. Sitemap: every language with hreflang alternates; empty blog languages left out.
await step("sitemap", async () => {
  const p = await (await b.newContext()).newPage();
  const s = await (await p.goto(base + "/sitemap.xml")).text();
  for (const l of LANGS) ok(s.includes(`${productPath(l)}</loc>`) && s.includes(`hreflang="${l}"`), `sitemap has ${l} product + hreflang`);
  ok(s.includes(`${U.de.zone}</loc>`) && s.includes(`${U.ru.landing}</loc>`), "sitemap has localized zone and landing URLs");
  ok(!s.includes(`${U.fr.blog}</loc>`) && s.includes(`${U.en.blog}</loc>`), "sitemap: /fr/blog (no posts) left out, /en/blog listed");
  ok(/hreflang="x-default" href="[^"]*\/en\/product\//.test(s), "sitemap x-default → English");
  await p.close();
});

// 4. Language switch keeps the page.
await step("language switch", async () => {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const order = ["es", "fr", "de", "it", "ru", "en", "es"];
  for (let i = 0; i < order.length - 1; i++) {
    const [from, to] = [order[i], order[i + 1]];
    await p.goto(base + productPath(from));
    await p.locator("header button[aria-haspopup]").first().click();
    await p.locator(`header [role=menu] a[hreflang="${to}"]`).click();
    await p.waitForURL(`**${productPath(to)}`, { waitUntil: "commit" });
    ok(true, `switch ${from} → ${to} keeps the product page`);
  }
  await p.goto(base + U.it.shop);
  await p.locator("header button[aria-haspopup]").first().click();
  ok((await p.locator("header [role=menu] a").allInnerTexts()).join("|") === "Español|English|Français|Deutsch|Italiano|Русский", "switch lists the 6 native names");
  await p.close();
});

// 5. Cart → checkout → confirmation in every language; order language drives the voucher e-mail.
const orders = {};
for (const l of LANGS) {
  await step(`checkout ${l}`, async () => {
    // Mobile viewport: the "buy now" button lives in the sticky bar of the product page.
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await p.goto(base + productPath(l));
    await p.locator("[data-testid=buy-now]").click();
    await p.waitForURL(`**${U[l].checkout}`, { waitUntil: "commit" });
    await p.goto(base + U[l].cart);
    await p.locator(`main a[href="${productPath(l)}"]`).first().waitFor({ timeout: 10000 }).catch(() => {}); // cart hydrates from localStorage
    ok((await p.locator(`a[href="${productPath(l)}"]`).count()) > 0 && !BAD.test(await p.locator("body").innerText()), `${l} cart lists the product with a localized link`);
    await p.goto(base + U[l].checkout);
    await p.fill("#name", `Test ${l.toUpperCase()}`);
    await p.fill("#email", `i18n-${l}@example.com`);
    await p.locator("input[name=terms]").check();
    await p.locator("form button.btn-primary.w-full").click();
    await p.waitForURL(`**${U[l].confirm}?**`, { timeout: 15000 });
    await p.waitForSelector("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/", { timeout: 10000 });
    orders[l] = new URL(p.url()).searchParams.get("pedido");
    const pdf = await p.locator("a[href*='/api/bonos/']").first().getAttribute("href");
    ok(!!orders[l] && pdf?.includes(`lang=${l}`), `${l} confirmation with voucher, PDF link lang=${l} (order ${orders[l]})`);
    const r = await p.request.get(base + pdf);
    ok(r.status() === 200 && r.headers()["content-type"]?.includes("pdf"), `${l} voucher PDF downloads`);
    ok(!BAD.test(await p.locator("body").innerText()), `${l} confirmation page has no undefined text`);
    if (l === "fr") await p.screenshot({ path: out + "/i18n-confirm-fr.png" });
    await p.close();
  });
}
await step("voucher e-mails in the order language", async () => {
  const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 } })).newPage();
  await p.goto(base + "/acceder");
  await p.fill("#email", "admin@vengapass.com");
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForURL("**/admin", { waitUntil: "commit" });
  await p.goto(base + "/admin/emails");
  const box = p.locator("[data-testid=outbox]");
  for (const l of LANGS) {
    if (!orders[l]) { ok(false, `${l}: no order to look up`); continue; }
    ok((await box.locator("li", { hasText: `${U[l].subject} ${orders[l]}` }).count()) === 1, `${l} voucher e-mail subject: "${U[l].subject} ${orders[l]}"`);
  }
  await p.close();
});

// 6. Language suggestion bar (navigator.languages), dismissible and remembered; no redirect.
await step("suggestion bar", async () => {
  const ctx = await b.newContext({ locale: "de-DE", viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + "/tienda");
  ok(pathOf(p.url()) === "/tienda", "no automatic redirect for a German browser");
  const bar = p.locator("[data-lang-suggest=de]");
  await bar.waitFor({ timeout: 5000 });
  ok((await bar.locator("a").getAttribute("href")) === U.de.shop, "bar suggests the same page in German: " + (await bar.locator("a").getAttribute("href")));
  ok(/Deutsch/.test(await bar.innerText()), "bar text is in the suggested language");
  await bar.locator("button").click();
  ok((await bar.count()) === 0, "bar dismissed");
  await p.reload();
  await p.waitForTimeout(800);
  ok((await p.locator("[data-lang-suggest]").count()) === 0, "dismissal remembered after reload");
  await ctx.close();
  const es = await (await b.newContext({ locale: "es-ES" })).newPage();
  await es.goto(base + "/");
  await es.waitForTimeout(800);
  ok((await es.locator("[data-lang-suggest]").count()) === 0, "no bar when the browser language matches the page");
  await es.goto(base + U.ru.home);
  await es.locator("[data-lang-suggest=es]").waitFor({ timeout: 5000 });
  ok((await es.locator("[data-lang-suggest=es] a").getAttribute("href")) === "/", "Spanish browser on /ru gets a suggestion for /");
  await es.close();
});

// 7. Redirects and Spanish root URLs.
await step("redirects + Spanish root", async () => {
  const p = await (await b.newContext()).newPage();
  for (const [from, to] of [
    ["/en/tienda", "/en/shop"],
    ["/en/producto/" + PRODUCT, "/en/product/" + PRODUCT],
    ["/fr/tienda", "/fr/boutique"],
    ["/de/producto/" + PRODUCT, "/de/produkt/" + PRODUCT],
    ["/de/tenerife/costa-adeje", "/de/teneriffa/costa-adeje"],
    ["/it/carrito", "/it/carrello"],
    ["/ru/tienda", "/ru/magazin"],
    ["/es/tienda", "/tienda"],
    ["/zona/sur", "/tenerife/costa-adeje"],
  ]) {
    await p.goto(base + from);
    ok(pathOf(p.url()) === to, `${from} → ${to} (${pathOf(p.url())})`);
  }
  for (const path of ["/", "/tienda", "/producto/" + PRODUCT, "/tenerife/costa-adeje", "/que-hacer-en-tenerife", "/aviso-legal", "/blog"]) {
    const r = await p.goto(base + path);
    ok(r.status() === 200 && pathOf(p.url()) === path && (await p.locator("html").getAttribute("lang")) === "es", `Spanish root URL unchanged: ${path}`);
  }
  ok((await p.goto(base + "/fr/no-existe")).status() === 404, "unknown /fr page → 404");
  ok((await p.goto(base + "/fr/blog/rss.xml")).status() === 200, "RSS per language: /fr/blog/rss.xml");
  await p.close();
});

await b.close();
