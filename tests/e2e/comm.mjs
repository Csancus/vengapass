import { chromium } from "playwright";
const base = "http://localhost:3311"; const out = process.argv[2];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (n, f) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split("\n")[0]}`); } };
const b = await chromium.launch();
const login = async (email) => {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(base + "/acceder");
  await p.fill("#email", email);
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForLoadState("networkidle");
  return p;
};
const EMAIL = `bar${Date.now() % 100000}@ejemplo-test.es`;
const COMPANY = "Bar Prueba Flujo";
let admin, contractUrl;

await step("apply", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/registro-de-vendedor");
  for (const [k, v] of Object.entries({ firstName: "Lola", lastName: "Prueba", company: COMPANY, email: EMAIL, phone: "600123123", address: "Calle Mayor 5", city: "Adeje", zip: "38670", description: "Bar de tapas de prueba para el flujo completo." })) await p.fill(`#${k}`, v);
  await p.selectOption("#sector", "restaurantes");
  await p.locator("form input[type=checkbox][required]").check();
  await p.getByRole("button", { name: "Solicitar alta" }).click();
  await p.waitForURL("**/registro-enviado", { timeout: 15000 });
  ok(true, "application → /registro-enviado");
});

await step("approve", async () => {
  admin = await login("admin@vengapass.com");
  await admin.goto(base + "/admin/emails");
  ok((await admin.locator("[data-testid=outbox]").textContent()).includes(`Nueva solicitud de negocio: ${COMPANY}`), "admin notified of new application");
  await admin.goto(base + "/admin/solicitudes");
  await admin.locator("div.min-w-0").filter({ hasText: COMPANY }).last().getByRole("link", { name: "Ver ficha" }).click();
  await admin.fill("#commission", "22.5"); await admin.getByRole("button", { name: "Guardar" }).click();
  await admin.waitForSelector("text=Comisión guardada: 22.5 %"); ok(true, "commission set per partner");
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: COMPANY }).filter({ has: admin.getByRole("button", { name: "Aprobar y enviar contrato" }) }).last();
  await card.getByRole("button", { name: "Aprobar y enviar contrato" }).click();
  await admin.waitForSelector("text=Pendiente de firma");
  ok(true, "approved → pending signature");
  await admin.goto(base + "/admin/emails");
  const link = admin.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().getByRole("link");
  contractUrl = await link.getAttribute("href");
  ok(/finalizar-registro\?t=/.test(contractUrl), "contract link emailed: " + contractUrl.slice(0, 40));
});

await step("sign with commission", async () => {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(base + contractUrl);
  ok((await p.locator("article").textContent()).includes("22.5 %"), "contract shows negotiated commission");
  await p.fill("#taxId", "B76543214"); await p.fill("#signerId", "12345678Z");
  const pad = p.getByTestId("signature-pad"); await pad.scrollIntoViewIfNeeded(); const bb = await pad.boundingBox();
  await p.mouse.move(bb.x + 30, bb.y + 100); await p.mouse.down();
  for (let i = 0; i < 40; i++) await p.mouse.move(bb.x + 30 + i * 8, bb.y + 100 - Math.sin(i / 3) * 40);
  await p.mouse.up(); await p.fill("#password", "Prueba2026x"); await p.fill("#password2", "Prueba2026x"); await p.locator("input[name=accept]").check();
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.waitForSelector("text=¡Cuenta activada!", { timeout: 15000 });
  await admin.goto(base + "/admin/solicitudes");
  await admin.locator("div.min-w-0").filter({ hasText: COMPANY }).last().getByRole("link", { name: "Ver contrato firmado" }).click(); await admin.waitForSelector("text=Comisión pactada");
  ok((await admin.locator("text=fijada en el contrato firmado").count()) === 1, "commission locked after signing");
  const q = await login(EMAIL); await q.goto(base + "/panel/pagos");
  ok((await q.locator("text=22.5 %").count()) >= 1, "partner panel shows 22.5 %");
});
await step("sign-in email design (Admin › Emails)", async () => {
  await admin.goto(base + "/admin/emails");
  const pv = admin.getByTestId("login-preview");
  ok((await pv.textContent()).includes("Tu enlace para entrar en Vengapass"), "login email preview (ES subject)");
  await pv.getByRole("button", { name: "Deutsch" }).click();
  ok((await pv.textContent()).includes("Dein Anmeldelink für Vengapass"), "login email preview switches to DE");
  await pv.getByRole("checkbox").check();
  ok((await pv.textContent()).includes("Bestätige deine E-Mail"), "welcome variant for new accounts");
  const html = await pv.locator("iframe").getAttribute("srcdoc");
  ok(html.includes("Bestätigen und anmelden") && html.includes("token_hash=EJEMPLO"), "preview iframe has the button and the link");
});

await step("SEPA payout file", async () => {
  await admin.goto(base + "/admin/pagos");
  const sepa = admin.getByTestId("sepa");
  ok((await sepa.textContent()).includes("SEPA_DEBTOR_IBAN"), "SEPA panel asks for the debtor IBAN when not configured");
  const r = await admin.request.get(base + "/admin/sepa");
  ok(r.status() === 409, "SEPA download refused without a debtor account (409)");
  const anon = await (await b.newContext()).request.get(base + "/admin/sepa", { maxRedirects: 0 });
  ok(anon.status() !== 200, "SEPA file not available without admin session");
});

await step("ad landings: buyers + businesses in 6 languages", async () => {
  const LPS = { es: ["ofertas-tenerife", "negocios-tenerife"], en: ["tenerife-deals", "tenerife-business"], fr: ["bons-plans-tenerife", "professionnels-tenerife"], de: ["teneriffa-angebote", "partner-teneriffa"], it: ["offerte-tenerife", "aziende-tenerife"], ru: ["skidki-tenerife", "biznes-tenerife"] };
  const p = await (await b.newContext()).newPage();
  const bad = [];
  for (const [lang, [b2c, b2b]] of Object.entries(LPS)) {
    for (const slug of [b2c, b2b]) {
      const r = await p.goto(`${base}/lp/${slug}`);
      const h1 = await p.locator("h1").count();
      const robots = await p.locator('meta[name="robots"]').getAttribute("content");
      const htmlLang = await p.locator("div[lang]").first().getAttribute("lang");
      const ok1 = r.status() === 200 && h1 === 1 && /noindex/.test(robots ?? "") && htmlLang === lang;
      const ok2 = slug === b2c ? (await p.locator("#ofertas a[href*='/']").count()) > 0 : (await p.locator("#alta form").count()) === 1;
      if (!ok1 || !ok2) bad.push(`${slug} (${r.status()}, h1 ${h1}, ${robots}, ${htmlLang})`);
    }
  }
  ok(!bad.length, `12 ad landings (offers / signup form, noindex, right language)${bad.length ? `: ${bad.join(", ")}` : ""}`);
});

await b.close();
