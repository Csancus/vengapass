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
await b.close();
