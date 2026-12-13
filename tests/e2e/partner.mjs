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
  const appMail = await admin.locator("[data-testid=outbox] li").filter({ hasText: `Nueva solicitud de negocio: ${COMPANY}` }).first().textContent();
  ok(appMail.includes("Para contact@vengapass.com"), "new application notice goes to contact@vengapass.com");
  ok(!appMail.includes("De Vengapass <contact@vengapass.com>"), "admin notice itself keeps the general sender");
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: COMPANY }).filter({ has: admin.getByRole("button", { name: "Aprobar y enviar contrato" }) }).last();
  await card.getByRole("button", { name: "Aprobar y enviar contrato" }).click();
  await admin.waitForSelector("text=Pendiente de firma");
  ok(true, "approved → pending signature");
  await admin.goto(base + "/admin/emails");
  const link = admin.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().getByRole("link");
  contractUrl = await link.getAttribute("href");
  ok(/finalizar-registro\?t=/.test(contractUrl), "contract link emailed: " + contractUrl.slice(0, 40));
  const linkMail = await admin.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().textContent();
  ok(linkMail.includes("De Vengapass <contact@vengapass.com>") && linkMail.includes(`Para ${EMAIL}`), "contract link sent from contact@vengapass.com");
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
  await p.fill("#iban", "ES91 2100 0418 4502 0005 1332");
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.screenshot({ path: out + "/sign-form.png" });
  await p.waitForSelector("text=¡Cuenta activada!", { timeout: 15000 });
  ok(true, "contract signed → account activated");
  await p.goto(base + contractUrl);
  ok((await p.locator("text=Acceso restringido").count()) === 1, "link cannot be reused");
});

await step("owner admin contact@vengapass.com: signed-contract email with PDF, admin access", async () => {
  const owner = await login("contact@vengapass.com");
  ok(new URL(owner.url()).pathname.startsWith("/admin"), "contact@vengapass.com signs in to /admin (" + new URL(owner.url()).pathname + ")");
  await owner.goto(base + "/admin/emails");
  const mail = await owner.locator("[data-testid=outbox] li").filter({ hasText: `Contrato firmado: ${COMPANY}` }).first().textContent();
  ok(mail.includes("Para contact@vengapass.com"), "signed-contract notice goes to contact@vengapass.com");
  ok(/adjunto: contrato-vengapass-bar-prueba-flujo-\d{4}-\d{2}-\d{2}\.pdf/.test(mail), "signed contract attached as PDF");
  await owner.goto(base + "/admin/solicitudes");
  ok((await owner.locator("text=" + COMPANY).count()) > 0, "owner admin sees the application in Admin › Solicitudes");
  await owner.context().close();
});

await step("partner logs in with the password chosen at signing, and changes it", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/acceder");
  await p.fill("#email", EMAIL); await p.fill("#password", "Incorrecta99");
  await p.getByRole("button", { name: "Entrar", exact: true }).click();
  await p.waitForSelector("text=Email o contraseña incorrectos.");
  ok(true, "wrong password rejected");
  await p.fill("#password", "Prueba2026x");
  await p.getByRole("button", { name: "Entrar", exact: true }).click();
  await p.waitForURL((u) => u.pathname.startsWith("/panel"), { timeout: 15000 });
  ok(true, "email + password → partner panel");
  const cr = await p.request.get(base + "/panel/contrato/pdf");
  ok(cr.status() === 200 && (await cr.body()).subarray(0, 4).toString() === "%PDF", "partner downloads their contract PDF (Panel › Contrato)");
  await p.goto(base + "/panel/contrasena");
  await p.fill("#password", "NuevaClave2027"); await p.fill("#password2", "NuevaClave2027");
  await p.getByRole("button", { name: "Guardar contraseña" }).click();
  await p.waitForSelector("text=Contraseña guardada");
  ok(true, "password changed in Panel › Contraseña");
  await p.context().close();
  const q = await (await b.newContext()).newPage();
  await q.goto(base + "/acceder");
  await q.fill("#email", EMAIL); await q.fill("#password", "NuevaClave2027");
  await q.getByRole("button", { name: "Entrar", exact: true }).click();
  await q.waitForURL((u) => u.pathname.startsWith("/panel"), { timeout: 15000 });
  ok(true, "new password works");
  await q.context().close();
});

await step("admin sees contract", async () => {
  await admin.goto(base + "/admin/solicitudes");
  await admin.locator("a", { hasText: "Ver contrato firmado" }).first().click();
  await admin.waitForSelector("img[alt^='Firma de']");
  ok((await admin.locator("text=SHA-256").count()) >= 1, "signed contract with signature + hash");
  const href = await admin.getByTestId("contract-pdf").getAttribute("href");
  const r = await admin.request.get(base + href);
  const body = await r.body();
  ok(r.status() === 200 && (r.headers()["content-type"] ?? "").includes("application/pdf") && body.subarray(0, 4).toString() === "%PDF" && body.length > 5000, `contract PDF download (${body.length} bytes)`);
  const anon = await (await b.newContext()).newPage();
  const ar = await anon.request.get(base + href, { maxRedirects: 0 });
  ok([403, 307, 308, 302].includes(ar.status()) && !(ar.headers()["content-type"] ?? "").includes("pdf"), `contract PDF: no access without admin session (${ar.status()})`);
  await anon.context().close();
  await admin.screenshot({ path: out + "/flow-contract.png", fullPage: true });
});

await step("partner offer", async () => {
  const p = await login(EMAIL);
  ok(p.url().endsWith("/panel"), "new partner logs in → /panel (" + p.url() + ")");
  await p.goto(base + "/panel/contrato");
  ok((await p.locator("img[alt^='Firma de']").count()) === 1, "partner sees own contract");
  await p.goto(base + "/panel/ofertas/nueva");
  await p.fill("input[name=title]", "Menú de tapas para dos en Adeje");
  await p.fill("textarea[name=summary]", "Seis tapas canarias y dos bebidas en nuestra terraza.");
  await p.fill("input[name=originalPrice]", "40"); await p.fill("input[name=price]", "29");
  await p.fill("textarea[name=includes]", "6 tapas\n2 bebidas");
  await p.getByRole("button", { name: "Enviar a revisión" }).click();
  await p.waitForURL("**/panel/ofertas");
  await p.waitForSelector("text=En revisión");
  ok(true, "offer submitted → in review");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("li").filter({ hasText: "Menú de tapas para dos en Adeje" }).getByRole("button", { name: "Publicar" }).click();
  await admin.waitForTimeout(1500);
  await admin.goto(base + "/admin/emails");
  const href = await admin.locator("[data-testid=outbox] li").filter({ hasText: "Oferta aprobada y publicada" }).first().getByRole("link").getAttribute("href");
  const r = await admin.goto(base + href);
  ok(r.status() === 200 && (await admin.locator("h1").textContent()).includes("Menú de tapas"), "published offer page live: " + href);
});

await step("feedback", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/feedback?negocio=teide-moto-experience");
  await p.getByRole("radio", { name: "5 de 5 estrellas" }).click();
  await p.fill("#fb-comment", "Ruta preciosa y guía muy amable. Repetiremos.");
  await p.fill("#fb-name", "Marta Test"); await p.fill("#fb-email", "marta@example.com");
  await p.getByRole("button", { name: "Enviar opinión" }).click();
  await p.waitForSelector("text=¡Gracias por tu opinión!");
  ok(true, "feedback submitted");
  await admin.goto(base + "/admin/opiniones");
  await admin.getByRole("button", { name: "Publicar" }).first().click();
  await admin.waitForTimeout(1200);
  await p.goto(base + "/vendors/teide-moto-experience");
  ok((await p.locator("text=Ruta preciosa").count()) >= 1, "published review on vendor page");
});

await step("old urls + voucher email", async () => {
  const p = await (await b.newContext()).newPage();
  for (const [from, to] of [["/zona/sur", "/tenerife/costa-adeje"], ["/inicio", "/"], ["/en/complete-registration?t=x", "/en/complete-registration?t=x"]]) {
    await p.goto(base + from); ok(p.url().endsWith(to), `${from} → ${to}`);
  }
  const r = await p.goto(base + "/registro-enviado"); ok(r.status() === 200, "/registro-enviado 200");
  await p.goto(base + "/producto/circuito-spa-y-masaje-para-dos-costa-adeje");
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  ok((await p.locator("text=Es un regalo").count()) === 1, "checkout gift label fixed");
  await p.fill("#name", "Ana Bono"); await p.fill("#email", "ana.bono@example.com");
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 10000 });
  await admin.goto(base + "/admin/emails");
  ok((await admin.locator("[data-testid=outbox]").textContent()).includes("Tu código VENGA!PASS"), "voucher email generated");
});
await step("admin opens a partner panel (Ver su panel) and edits an offer", async () => {
  const a = await login("admin@vengapass.com");
  await a.goto(base + "/admin/negocios");
  await a.getByTestId("act-as-teide-moto-experience").click();
  await a.waitForURL((u) => u.pathname === "/panel");
  ok((await a.getByTestId("acting-as").textContent()).includes("Teide Moto Experience"), "admin sees Teide's panel with the acting-as banner");
  await a.goto(base + "/panel/contrasena");
  await a.fill("#password", "NoCambiar2027"); await a.fill("#password2", "NoCambiar2027");
  await a.getByRole("button", { name: "Guardar contraseña" }).click();
  await a.waitForSelector("text=aquí no se cambia ninguna contraseña");
  ok(true, "no password change while acting as a partner");
  await a.goto(base + "/admin/ofertas");
  ok(new URL(a.url()).pathname.startsWith("/panel"), "admin area closed while acting as a partner");
  await a.getByRole("button", { name: "Volver al admin" }).click();
  await a.waitForURL((u) => u.pathname === "/admin/negocios");
  ok(true, "back to the admin");
  await a.goto(base + "/admin/ofertas");
  const btn = a.locator("tr", { hasText: "Teide Moto Experience" }).locator("[data-testid^=edit-offer-]").first();
  await btn.click();
  await a.waitForURL((u) => u.pathname === "/panel/ofertas/nueva" && u.search.includes("editar="));
  const title = a.locator("input[name=title]");
  await title.waitFor({ timeout: 15000 });
  const old = await title.inputValue();
  await title.fill(old.replace(/\s*·?\s*editado$/, "") + " · editado");
  await a.getByRole("button", { name: "Enviar cambios a revisión" }).click();
  await a.waitForURL((u) => u.pathname === "/panel/ofertas", { timeout: 15000 });
  ok(true, "admin edit from the partner panel is published directly");
  await a.getByRole("button", { name: "Volver al admin" }).click();
  await a.waitForURL((u) => u.pathname === "/admin/negocios");
  await a.context().close();
});

await b.close();
