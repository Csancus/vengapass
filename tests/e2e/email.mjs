import fs from "node:fs";
import { createHmac } from "node:crypto";
import { chromium } from "playwright";
const base = "http://localhost:3311"; const out = process.argv[2];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 } })).newPage();
try {
  await p.goto(base + "/acceder");
  await p.fill("#email", "admin@vengapass.com");
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForURL("**/admin", { waitUntil: "commit" });
  await p.goto(base + "/admin/emails");
  ok((await p.locator("[role=radiogroup] [role=radio]").count()) === 5, "5 designs to choose from");
  await p.screenshot({ path: out + "/email-1.png", fullPage: true });
  // business filter: restaurants
  await p.selectOption('select[aria-label="Tipo de negocio"]', "restaurantes");
  await p.getByRole("button", { name: "Seleccionar todos" }).click();
  const n = await p.locator('input[name="to"]').count();
  ok(n > 0, "restaurants selected: " + n);
  // customers
  await p.getByRole("tab", { name: "Clientes" }).click();
  await p.getByLabel("Solo con consentimiento comercial").uncheck();
  await p.getByRole("button", { name: "Seleccionar todos" }).click();
  ok((await p.locator("text=/sin consentimiento no recibirán/").count()) === 1, "no-consent customers flagged");
  // manual + bulk warning
  await p.getByRole("tab", { name: "Otras direcciones" }).click();
  const many = Array.from({ length: 50 }, (_, i) => `persona${i}@gmail.com`).join(", ");
  await p.fill("#manual-box", many);
  ok((await p.locator("text=/Riesgo de spam/").count()) === 1, "spam warning above 50");
  ok(await p.getByRole("button", { name: /^Enviar a \d+/ }).isDisabled(), "send blocked until confirmed");
  await p.getByLabel(/Entiendo el riesgo/).check();
  // template switch + preview
  await p.getByRole("radio", { name: "Oferta destacada" }).click();
  ok((await p.inputValue("#price")) === "189 €", "offer template fields");
  await p.screenshot({ path: out + "/email-2.png", fullPage: true });
  await p.getByRole("button", { name: /^Enviar a \d+/ }).click();
  await p.waitForSelector("text=/emails preparados/", { timeout: 15000 });
  const msg = await p.locator("[role=status]").textContent();
  ok(/omitidos/.test(msg), "sent (simulated), skipped shown: " + msg.slice(0, 120));
  await p.reload();
  ok((await p.locator("text=simulado").count()) > 0, "history row");
  await p.getByRole("button", { name: "Enviarme una prueba" }).click();
  await p.waitForSelector("text=Prueba enviada a tu email");
  ok(true, "test send");
  // editor blocked
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/acceder");
  await q.locator("form", { hasText: "Editor de contenido" }).getByRole("button").click();
  await q.waitForURL("**/admin", { waitUntil: "commit" });
  await q.goto(base + "/admin/emails");
  ok(q.url().endsWith("/admin"), "editor cannot open /admin/emails");
  const r = await q.goto(base + "/baja?e=x@y.com&t=bad");
  ok((await q.locator("text=Enlace no válido").count()) === 1, "bad unsubscribe token rejected");
} catch (e) { ok(false, e.message.split("\n")[0]); }

// ---------------------------------------------------------------- review request + real ratings (memory)
const step = async (n, f) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split("\n")[0]}`); } };
const TEIDE = "tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife";
// Same HMAC as reviewToken() in src/lib/commerce/access.ts (the server reads DOWNLOAD_SECRET from .env.local).
const envVal = (k) => process.env[k] || (fs.existsSync(".env.local") ? fs.readFileSync(".env.local", "utf8").match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "") : "");
const SECRET = envVal("DOWNLOAD_SECRET") || envVal("EMAIL_UNSUB_SECRET");
const rtok = (code, exp) => createHmac("sha256", SECRET).update(`resena:${code}:${exp}`).digest("base64url").slice(0, 32);
const ldRating = async (page) => {
  for (const s of await page.locator('script[type="application/ld+json"]').allTextContents()) {
    const j = JSON.parse(s);
    if (j["@type"] === "Product" || j["@type"] === "LocalBusiness" || j["@type"] === "Restaurant") return j.aggregateRating ?? null;
  }
  return null;
};
let code;

await step("admin emails: review-request preview in 6 languages", async () => {
  await p.goto(base + "/admin/emails");
  const box = p.getByTestId("review-preview");
  ok((await box.count()) === 1, "review email preview panel");
  ok((await p.getByTestId("review-preview-subject").textContent()).startsWith("¿Qué tal en"), "Spanish subject");
  const frame = p.frameLocator('iframe[title="Vista previa del email de opinión"]');
  ok((await frame.locator('a[href*="r=5"]').count()) === 1 && (await frame.locator('a[href*="bono="]').count()) === 6, "5 star links + button to the signed form");
  ok((await frame.locator("text=No quiero recibir más emails de Vengapass").count()) === 1, "unsubscribe link");
  await box.getByRole("button", { name: "English" }).click();
  ok((await p.getByTestId("review-preview-subject").textContent()).startsWith("How was"), "English subject");
  await box.getByRole("button", { name: "Deutsch" }).click();
  ok((await p.getByTestId("review-preview-subject").textContent()).startsWith("Wie war es bei"), "German subject");
  await p.screenshot({ path: out + "/email-review-preview.png", fullPage: false });
});

await step("no stars without real reviews (product, vendor, JSON-LD)", async () => {
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/producto/" + TEIDE);
  const head = q.locator("main h1").locator("xpath=preceding-sibling::div[1]");
  ok((await head.textContent()).includes("Nuevo"), "product without reviews: 'Nuevo', no stars");
  ok((await ldRating(q)) === null, "product JSON-LD without aggregateRating");
  await q.goto(base + "/vendors/teide-moto-experience");
  ok((await ldRating(q)) === null, "vendor JSON-LD without aggregateRating");
  await q.context().close();
});

await step("buy + redeem a voucher (memory)", async () => {
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/producto/" + TEIDE);
  await q.getByRole("button", { name: "Comprar ahora" }).click();
  await q.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await q.waitForSelector("#name");
  await q.fill("#name", "Rita Resena"); await q.fill("#email", "rita.resena@example.com");
  await q.locator("input[name=terms]").check();
  await q.getByRole("button", { name: /Pagar/ }).click();
  await q.waitForURL("**/pedido-confirmado**", { timeout: 20000 });
  code = (await q.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").first().textContent()).trim().match(/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/)[0];
  await q.context().close();
  const pt = await (await b.newContext()).newPage();
  await pt.goto(base + "/acceder");
  await pt.fill("#email", "info@teidemotoexperience.com");
  await pt.getByRole("button", { name: "Enviarme el enlace" }).click();
  await pt.waitForURL((u) => !u.pathname.startsWith("/acceder"), { waitUntil: "commit" });
  await pt.goto(base + "/panel/canjear");
  await pt.fill('input[aria-label="Código del bono"]', code);
  await pt.keyboard.press("Enter");
  await pt.waitForSelector("text=Bono válido");
  await pt.getByRole("button", { name: "Canjear ahora" }).click();
  await pt.waitForSelector("text=/Ya canjeado/");
  ok(true, `voucher ${code} redeemed`);
  await pt.context().close();
});

await step("review form: token validation, one review per voucher", async () => {
  if (!SECRET) throw new Error("DOWNLOAD_SECRET / EMAIL_UNSUB_SECRET missing in .env.local");
  const q = await (await b.newContext()).newPage();
  const exp = Math.floor(Date.now() / 1000) + 60 * 86400;
  const url = (c, e, t) => `${base}/feedback?bono=${c}&e=${e}&t=${t}`;
  await q.goto(url(code, exp, "A".repeat(32)));
  ok((await q.locator("[data-review-state=invalid]").count()) === 1, "forged token → invalid link");
  await q.goto(url(code, exp + 1, rtok(code, exp)));
  ok((await q.locator("[data-review-state=invalid]").count()) === 1, "changed expiry → invalid link");
  const past = Math.floor(Date.now() / 1000) - 60;
  await q.goto(url(code, past, rtok(code, past)));
  ok((await q.locator("[data-review-state=expired]").count()) === 1 && (await q.locator("text=Este enlace ha caducado").count()) === 1, "expired token → expired message");
  await q.goto(url("VP-TEID-E189", exp, rtok("VP-TEID-E189", exp)));
  ok((await q.locator("[data-review-state=invalid]").count()) === 1, "voucher not redeemed → invalid");
  // Two tabs open on the valid link: the second submit must be refused.
  const q2 = await (await b.newContext()).newPage();
  await q.goto(url(code, exp, rtok(code, exp)) + "&r=5");
  await q2.goto(url(code, exp, rtok(code, exp)));
  ok((await q.getByTestId("voucher-review-form").count()) === 1, "valid token → review form");
  ok((await q.getByRole("radio", { name: "5 de 5 estrellas" }).getAttribute("aria-checked")) === "true", "star from the email preselected (r=5)");
  await q2.getByRole("button", { name: "Enviar opinión" }).click();
  await q2.waitForSelector("text=Elige de 1 a 5 estrellas.");
  ok(true, "no rating → error");
  await q.fill("#rv-comment", "Ruta espectacular y guía muy atento. Repetiremos.");
  await q.getByRole("button", { name: "Enviar opinión" }).click();
  await q.waitForSelector("text=¡Gracias por tu opinión!");
  ok(true, "review saved");
  await q2.getByRole("radio", { name: "3 de 5 estrellas" }).click();
  await q2.getByRole("button", { name: "Enviar opinión" }).click();
  await q2.waitForSelector("[data-review-state=reviewed]");
  ok(true, "second submit for the same voucher rejected");
  await q.goto(url(code, exp, rtok(code, exp)));
  ok((await q.locator("text=Ya has dejado tu opinión").count()) === 1, "link is single-use");
  await q.context().close(); await q2.context().close();
});

await step("real rating shows: product, card, vendor, JSON-LD, partner panel", async () => {
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/producto/" + TEIDE);
  const head = await q.locator("main h1").locator("xpath=preceding-sibling::div[1]").textContent();
  ok(head.includes("5.0") && head.includes("(1)"), "product page: 5.0 (1) — " + head.trim().slice(0, 60));
  const ld = await ldRating(q);
  ok(ld && Number(ld.ratingValue) === 5 && Number(ld.reviewCount) === 1, "product JSON-LD aggregateRating from the real review");
  await q.goto(base + "/vendors/teide-moto-experience");
  ok((await q.locator("text=Ruta espectacular y guía muy atento").count()) === 1, "vendor page lists the comment");
  const vld = await ldRating(q);
  ok(vld && Number(vld.reviewCount) === 1, "vendor JSON-LD aggregateRating");
  const card = q.locator("article", { has: q.locator(`a[href="/producto/${TEIDE}"]`) }).first();
  ok((await card.textContent()).includes("5.0"), "offer card shows the real rating");
  await q.context().close();
  const pt = await (await b.newContext()).newPage();
  await pt.goto(base + "/acceder");
  await pt.fill("#email", "info@teidemotoexperience.com");
  await pt.getByRole("button", { name: "Enviarme el enlace" }).click();
  await pt.waitForURL((u) => !u.pathname.startsWith("/acceder"), { waitUntil: "commit" });
  await pt.goto(base + "/panel/opiniones");
  ok((await pt.locator("main").textContent()).includes("Ruta espectacular"), "partner sees the review in Panel › Opiniones");
  await pt.context().close();
});

await step("admin hides the review → no stars again", async () => {
  await p.goto(base + "/admin/opiniones");
  const card = p.locator(`[data-review="${code}"]`);
  ok((await card.count()) === 1, "review listed in Admin › Opiniones");
  await card.getByRole("button", { name: "Ocultar" }).click();
  await p.locator(`[data-review="${code}"]`).getByRole("button", { name: "Mostrar" }).waitFor();
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/producto/" + TEIDE);
  ok((await q.locator("main h1").locator("xpath=preceding-sibling::div[1]").textContent()).includes("Nuevo"), "hidden review no longer counts");
  ok((await ldRating(q)) === null, "JSON-LD without aggregateRating again");
  await q.context().close();
});
await b.close();
