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
  const card = admin.locator("div.flex-wrap").filter({ hasText: COMPANY }).filter({ has: admin.getByRole("button", { name: "Aprobar y enviar contrato" }) }).last();
  await card.getByRole("button", { name: "Aprobar y enviar contrato" }).click();
  await admin.waitForSelector("text=Pendiente de firma");
  ok(true, "approved → pending signature");
  await admin.goto(base + "/admin/emails");
  const link = admin.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().getByRole("link");
  contractUrl = await link.getAttribute("href");
  ok(/finalizar-registro\?t=/.test(contractUrl), "contract link emailed: " + contractUrl.slice(0, 40));
});

await step("sign", async () => {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(base + "/finalizar-registro?t=invalid-token-1234567890");
  ok((await p.locator("text=Acceso restringido").count()) === 1, "bad token → restricted");
  await p.goto(base + contractUrl);
  ok((await p.inputValue("#legalName")) === COMPANY, "form prefilled from application");
  await p.fill("#taxId", "B76543214");
  await p.fill("#signerId", "12345678Z");
  await p.fill("#iban", "ES00 1234");
  ok((await p.locator("article").textContent()).includes("B76543214"), "live contract preview updates");
  const pad = p.getByTestId("signature-pad"); await pad.scrollIntoViewIfNeeded(); const bb = await pad.boundingBox();
  await p.mouse.move(bb.x + 30, bb.y + 100); await p.mouse.down();
  for (let i = 0; i < 40; i++) await p.mouse.move(bb.x + 30 + i * 8, bb.y + 100 - Math.sin(i / 3) * 40);
  await p.mouse.up();
  await p.fill("#password", "Prueba2026x"); await p.fill("#password2", "Prueba2026x"); await p.locator("input[name=accept]").check();
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.waitForSelector("text=El IBAN no es válido");
  ok(true, "invalid IBAN rejected");
  await p.fill("#iban", "");
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.screenshot({ path: out + "/sign-form.png" });
  await p.waitForSelector("text=¡Cuenta activada!", { timeout: 15000 });
  ok(true, "contract signed → account activated");
  await p.goto(base + contractUrl);
  ok((await p.locator("text=Acceso restringido").count()) === 1, "link cannot be reused");
});

await step("iban later", async () => {
  const p = await login(EMAIL);
  await p.goto(base + "/panel/pagos");
  ok((await p.locator("text=Todavía no has añadido una cuenta").count()) === 1, "no IBAN after signing");
  await p.fill("#iban", "ES12 3456"); await p.getByRole("button", { name: "Guardar IBAN" }).click();
  await p.waitForSelector("text=El IBAN no es válido"); ok(true, "bad IBAN rejected in panel");
  await p.fill("#iban", "ES91 2100 0418 4502 0005 1332"); await p.getByRole("button", { name: "Guardar IBAN" }).click();
  await p.waitForSelector("text=IBAN guardado"); ok(true, "IBAN saved later");
  await p.reload(); ok((await p.locator("text=ES91 **** **** 1332").count()) >= 1, "IBAN shown masked");
});
await b.close();
