import { chromium } from "playwright";
const base = "http://localhost:3311";
const out = process.argv[2];
const b = await chromium.launch();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (name, fn) => { try { await fn(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };
const TEIDE = "tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife";

// 1. purchase flow (ES)
await step("purchase", async () => {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(base + "/producto/circuito-spa-y-masaje-para-dos-costa-adeje");
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.fill("#name", "Ana Prueba");
  await p.fill("#email", "ana@example.com");
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 10000 });
  await p.waitForTimeout(800);
  const code = await p.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").first().textContent();
  ok(/VP-/.test(code ?? ""), "checkout → confirmation with voucher " + code);
  ok((await p.locator("img[alt*='QR']").count()) > 0, "QR rendered");
});

// 1b. purchase flow (EN)
await step("purchase EN", async () => {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(base + "/en/product/circuito-spa-y-masaje-para-dos-costa-adeje");
  await p.getByRole("button", { name: "Buy now" }).click();
  await p.waitForURL("**/en/checkout", { waitUntil: "commit" });
  await p.fill("#name", "Ann Test");
  await p.fill("#email", "ann@example.com");
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pay/ }).click();
  await p.waitForURL("**/en/order-confirmed**", { timeout: 10000 });
  await p.waitForTimeout(800);
  ok((await p.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").count()) > 0, "EN checkout → /en/order-confirmed with voucher");
  await p.screenshot({ path: out + "/e2e-confirm-en.png" });
});

// 2. email login (demo) + role redirect
await step("login", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/panel");
  ok(p.url().includes("/acceder?next=%2Fpanel"), "proxy redirects anonymous /panel to login");
  ok((await p.locator("#password").count()) === 1 && (await p.getByRole("button", { name: "Enviarme el enlace" }).count()) === 1, "login: password field + email-link option");
  await p.fill("#email", "nadie@example.com");
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForSelector("text=/solo funcionan los emails/");
  ok((await p.inputValue("#email")) === "nadie@example.com", "unknown email explained in demo, email kept");
  await p.fill("#email", "info@teidemotoexperience.com");
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForURL("**/panel", { waitUntil: "commit" });
  ok(true, "vendor email login → /panel");
  await p.goto(base + "/admin");
  ok(p.url().endsWith("/panel"), "vendor cannot open /admin");
  await p.goto(base + "/panel/canjear");
  await p.fill('input[aria-label="Código del bono"]', "vpteide189");
  await p.keyboard.press("Enter");
  await p.waitForSelector("text=Bono válido");
  await p.getByRole("button", { name: "Canjear ahora" }).click();
  await p.waitForSelector("text=/Ya canjeado/");
  ok(true, "redeem VP-TEID-E189 → valid → redeemed");
  ok(!/VP-(?!XXXX)[A-Z0-9]{4}-(?!E189)[A-Z0-9]{4}/.test(await p.content()), "no other voucher codes in the redeem page");
  await p.reload();
  await p.fill('input[aria-label="Código del bono"]', "VP-TEID-E189");
  await p.keyboard.press("Enter");
  await p.waitForSelector("text=/Ya canjeado/");
  ok(true, "redemption saved on the server (still redeemed after reload)");
  await p.fill('input[aria-label="Código del bono"]', "VP-XXXX-0000");
  await p.keyboard.press("Enter");
  await p.waitForSelector("text=Código no encontrado");
  ok(true, "unknown code → not found");
});

// 2b. EN account
await step("account EN", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/en/account");
  ok(p.url().includes("/en/login?next=%2Fen%2Faccount"), "anonymous /en/account → /en/login");
  await p.fill("#email", "sofia@example.com");
  await p.getByRole("button", { name: "Email me a login link" }).click();
  await p.waitForURL("**/en/account", { waitUntil: "commit" });
  await p.waitForLoadState("domcontentloaded");
  ok((await p.locator("html").getAttribute("lang")) === "en", "customer lands on English account");
  await p.goto(base + "/en/account/vouchers");
  ok(p.url().endsWith("/en/account/vouchers") && (await p.locator("text=/voucher/i").count()) > 0, "EN vouchers tab works");
});

// 3. roles
await step("roles", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/acceder");
  await p.locator("form", { hasText: "Empleado del negocio" }).getByRole("button").click();
  await p.waitForURL("**/panel/canjear", { waitUntil: "commit" });
  await p.goto(base + "/panel/pagos");
  ok(p.url().endsWith("/panel/canjear"), "employee blocked from /panel/pagos");
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/acceder");
  await q.locator("form", { hasText: "Editor de contenido" }).getByRole("button").click();
  await q.waitForURL("**/admin", { waitUntil: "commit" });
  await q.goto(base + "/admin/pagos");
  ok(q.url().endsWith("/admin"), "editor blocked from /admin/pagos");
  await q.goto(base + "/admin/seo");
  ok(q.url().endsWith("/admin/seo"), "editor can open /admin/seo");
});

// 4. SEO + i18n routing
await step("seo", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/tenerife/el-medano/fiesta");
  ok(/noindex/.test((await p.locator('meta[name="robots"]').getAttribute("content")) ?? ""), "thin zone×category page noindex");
  await p.goto(base + "/producto/" + TEIDE);
  const ld = await p.locator('script[type="application/ld+json"]').allTextContents();
  ok(ld.some((x) => x.includes('"Product"')), "Product JSON-LD present");
  ok(!ld.some((x) => x.includes("aggregateRating")), "no aggregateRating for the real partner");
  ok((await p.locator('link[rel="canonical"]').getAttribute("href"))?.endsWith("/producto/" + TEIDE), "canonical keeps old WP URL");
  const alt = await p.locator('link[rel="alternate"][hreflang="en"]').getAttribute("href");
  ok(alt?.endsWith("/en/product/" + TEIDE), "hreflang en → " + alt);
  await p.goto(base + "/en/product/" + TEIDE);
  ok((await p.locator("html").getAttribute("lang")) === "en" && (await p.locator("h1").textContent())?.length > 5, "EN product renders: " + (await p.locator("h1").textContent()));
  ok((await p.locator('link[rel="canonical"]').getAttribute("href"))?.endsWith("/en/product/" + TEIDE), "EN canonical");
  await p.goto(base + "/en/tenerife-activity-deals");
  ok((await p.locator("h1").count()) > 0 && p.url().endsWith("/en/tenerife-activity-deals"), "EN landing slug works");
  await p.goto(base + "/en/blog/ride-motorbike-to-teide-guide");
  ok((await p.locator("h1").count()) > 0, "EN blog post works");
  await p.goto(base + "/es/tienda");
  ok(p.url().endsWith("/tienda") && !p.url().includes("/es/"), "/es/tienda redirects to /tienda");
  await p.goto(base + "/en/tienda");
  ok(p.url().endsWith("/en/shop"), "/en/tienda redirects to /en/shop");
  await p.goto(base + "/");
  await p.locator("header button[aria-haspopup]").first().click();
  await p.locator('header [role=menu] a[hreflang="en"]').click();
  await p.waitForURL("**/en", { waitUntil: "commit" });
  ok(true, "language switch ES → EN");
  const s = await (await p.goto(base + "/sitemap.xml")).text();
  ok(s.includes("/tenerife/costa-adeje") && s.includes("/en/category/restaurantes") && s.includes("hreflang"), "sitemap has the languages + hreflang");
  ok((await p.goto(base + "/no-existe-esto")).status() === 404, "unknown slug → 404");
  ok((await p.goto(base + "/en/no-such-page")).status() === 404, "unknown EN slug → 404");
  await p.goto(base + "/compra");
  ok(p.url().endsWith("/carrito"), "old /compra redirects to /carrito");
  for (const path of ["/politica-de-privacidad", "/en/privacy-policy", "/en/terms", "/politica-de-cookies-ue"]) {
    const r = await p.goto(base + path);
    ok(r.status() === 200 && (await p.locator("article h1").count()) > 0, "legal page " + path);
  }
});

// 5. new features
await step("features", async () => {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(base + "/tienda");
  await p.locator("button[aria-label='Guardar en favoritos']").first().click();
  await p.goto(base + "/favoritos");
  await p.waitForTimeout(500);
  ok((await p.locator("article").count()) === 1, "favourite saved and listed");
  await p.goto(base + "/contacto");
  await p.fill("#c-name", "Test");
  await p.fill("#c-email", "t@example.com");
  await p.fill("#c-msg", "Hola, quiero saber más sobre los bonos.");
  await p.getByRole("button", { name: "Enviar mensaje" }).click();
  await p.waitForSelector("text=Mensaje enviado");
  ok(true, "contact form submits");
  await p.goto(base + "/mapa");
  await p.waitForSelector(".leaflet-marker-icon", { timeout: 10000 });
  ok((await p.locator(".leaflet-marker-icon").count()) > 3, "map shows pins: " + (await p.locator(".leaflet-marker-icon").count()));
  await p.screenshot({ path: out + "/e2e-map.png" });
  ok((await p.locator("a[aria-label='Escríbenos por WhatsApp']").count()) === 1, "WhatsApp button present");
  const og = await p.goto(base + "/en/opengraph-image");
  ok(og.status() === 200 && og.headers()["content-type"]?.includes("image/png"), "OG image renders");
  await p.goto(base + "/en/product/" + TEIDE);
  await p.waitForSelector(".leaflet-marker-icon", { timeout: 10000 });
  ok(true, "product page map");
});
await b.close();
