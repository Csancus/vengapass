import { chromium } from "playwright";
const base = "http://localhost:3311";
const b = await chromium.launch();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (name, fn) => { try { await fn(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };
const TEIDE = "tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife";
const SPA = "circuito-spa-y-masaje-para-dos-costa-adeje";

async function login(email) {
  const ctx = await b.newContext({ viewport: { width: 1400, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(base + "/acceder");
  await p.fill("#email", email);
  await p.getByRole("button", { name: "Enviarme el enlace" }).click();
  await p.waitForURL((u) => !u.pathname.startsWith("/acceder"), { waitUntil: "commit" });
  await p.waitForLoadState("domcontentloaded");
  return p;
}
const pdfOk = async (resp) => resp.status() === 200 && (resp.headers()["content-type"] ?? "").includes("application/pdf") && (await resp.body()).subarray(0, 5).toString() === "%PDF-";

const admin = await login("admin@vengapass.com");
const partner = await login("info@teidemotoexperience.com");

// 6. coupons: admin + partner
await step("admin coupons", async () => {
  const p = admin;
  await p.goto(base + "/admin/cupones");
  ok((await p.locator("nav a[href='/admin/cupones']").count()) > 0, "admin nav has Cupones");
  await p.fill("#cp-code", "test10");
  await p.selectOption("#cp-kind", "percent");
  await p.fill("#cp-value", "10");
  await p.fill("#cp-min", "10");
  await p.getByRole("button", { name: "Crear cupón" }).click();
  await p.waitForSelector("text=Cupón TEST10 creado.");
  await p.fill("#cp-code", "FIESTA5");
  await p.selectOption("#cp-kind", "fixed");
  await p.fill("#cp-value", "5");
  await p.fill("#cp-min", "");
  await p.selectOption("#cp-cat", "fiesta");
  await p.getByRole("button", { name: "Crear cupón" }).click();
  await p.waitForSelector("text=Cupón FIESTA5 creado.");
  await p.fill("#cp-code", "TEST10");
  await p.fill("#cp-value", "3");
  await p.getByRole("button", { name: "Crear cupón" }).click();
  await p.waitForSelector("text=/Ya existe un cupón/");
  ok(true, "admin creates % and fixed/category coupons; duplicate code rejected");
  await p.goto(base + "/admin/cupones");
  ok((await p.locator("td", { hasText: "TEST10" }).count()) === 1 && (await p.locator("td", { hasText: "FIESTA5" }).count()) === 1, "coupons listed");
  // edit: set max uses 5 on TEST10
  await p.locator("tr", { hasText: "TEST10" }).getByRole("link", { name: "Editar" }).click();
  await p.waitForSelector("text=Editar cupón TEST10");
  await p.fill("#cp-max", "5");
  await p.getByRole("button", { name: "Guardar cambios" }).click();
  await p.waitForSelector("text=Cupón TEST10 guardado.");
  await p.goto(base + "/admin/cupones");
  ok(await p.locator("tr", { hasText: "TEST10" }).locator("td", { hasText: "0 / 5" }).count() === 1, "coupon edited (max uses 0 / 5)");
  // disable + re-enable a throwaway coupon
  await p.fill("#cp-code", "OFF1");
  await p.fill("#cp-value", "1");
  await p.getByRole("button", { name: "Crear cupón" }).click();
  await p.waitForSelector("text=Cupón OFF1 creado.");
  await p.goto(base + "/admin/cupones");
  await p.locator("tr", { hasText: "OFF1" }).getByRole("button", { name: "Desactivar" }).click();
  await p.waitForSelector("tr:has-text('OFF1') >> text=inactivo");
  ok(true, "coupon disabled");
});

await step("partner coupons", async () => {
  const p = partner;
  await p.goto(base + "/panel/cupones");
  ok((await p.locator("nav a[href='/panel/cupones']").count()) > 0, "panel nav has Cupones");
  ok((await p.locator("#cp-vendor").count()) === 0, "partner cannot pick another business");
  await p.fill("#cp-code", "TEIDE20");
  await p.fill("#cp-value", "20");
  await p.getByRole("button", { name: "Crear cupón" }).click();
  await p.waitForSelector("text=Cupón TEIDE20 creado.");
  await p.goto(base + "/panel/cupones");
  ok((await p.locator("td", { hasText: "TEIDE20" }).count()) === 1 && (await p.locator("td", { hasText: "TEST10" }).count()) === 0, "partner sees only own coupons");
  await admin.goto(base + "/admin/cupones");
  ok((await admin.locator("tr", { hasText: "TEIDE20" }).locator("text=creado por el negocio").count()) === 1, "admin sees partner coupon (Teide only)");
});

let guestOrder = "", guestCode = "", guestPdf = "";
await step("guest checkout + coupon + voucher PDF", async () => {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + "/producto/" + TEIDE);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#coupon");
  const totalBefore = await p.getByRole("button", { name: /Pagar/ }).textContent();
  await p.fill("#coupon", "nope");
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector("text=Este cupón no existe.");
  await p.fill("#coupon", "FIESTA5");
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector("text=Este cupón no vale para los productos del carrito.");
  await p.fill("#coupon", "OFF1");
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector("text=Este cupón ya no está activo.");
  ok(true, "invalid / not applicable / disabled coupons rejected");
  await p.fill("#coupon", "teide20");
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector('text="Descuento"');
  const totalAfter = await p.getByRole("button", { name: /Pagar/ }).textContent();
  ok(totalBefore !== totalAfter, `coupon shows discount: ${totalBefore} → ${totalAfter}`);
  await p.fill("#name", "Gustavo Invitado");
  await p.fill("#email", "gustavo@example.com");
  await p.fill("#nif", "12345678Z");
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  guestOrder = new URL(p.url()).searchParams.get("pedido");
  guestCode = (await p.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").first().textContent()).trim();
  ok(/^VP\d+$/.test(guestOrder) && /^VP-/.test(guestCode), `order ${guestOrder} voucher ${guestCode}`);
  const link = p.getByRole("link", { name: "Descargar PDF" }).first();
  guestPdf = await link.getAttribute("href");
  const r = await p.request.get(base + guestPdf);
  ok(await pdfOk(r), "voucher PDF downloads (signed link, guest) " + (await r.body()).length + " bytes");
  // reload with only the URL key: the server returns the vouchers
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await p.waitForSelector(`text=${guestCode}`);
  ok(true, "confirmation page rebuilt from server (access key)");
  const anon = await (await b.newContext()).newPage();
  const r2 = await anon.request.get(`${base}/api/bonos/${guestCode}/pdf`);
  ok(r2.status() === 403, "voucher PDF without token / not owner → 403");
  const r3 = await anon.request.get(`${base}/api/bonos/${guestCode}/pdf?t=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`);
  ok(r3.status() === 403, "forged token → 403");
  const r4 = await partner.request.get(`${base}/api/bonos/${guestCode}/pdf`);
  ok(r4.status() === 403, "partner cannot download customer voucher PDF");
  const ra = await admin.request.get(`${base}/api/bonos/${guestCode}/pdf`);
  ok(await pdfOk(ra), "admin can download voucher PDF");
  const rEn = await anon.request.get(base + guestPdf.replace("lang=es", "lang=en"));
  ok(await pdfOk(rEn), "EN voucher PDF");
});

await step("customer account: vouchers + invoice", async () => {
  const p = await login("sofia@example.com");
  await p.goto(base + "/producto/" + SPA);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.fill("#name", "Sofía Hernández");
  await p.fill("#email", "sofia@example.com");
  await p.fill("#coupon", "TEST10");
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector('text="Descuento"');
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  const order = new URL(p.url()).searchParams.get("pedido");
  await p.evaluate(() => localStorage.clear());
  await p.goto(base + "/mi-cuenta/bonos");
  const links = p.getByRole("link", { name: "Descargar PDF" });
  ok((await links.count()) > 0, "Mis bonos lists vouchers with PDF link (" + (await links.count()) + ")");
  const href = await links.first().getAttribute("href");
  ok(!href.includes("&t="), "account link is unsigned (session auth)");
  ok(await pdfOk(await p.request.get(base + href)), "owner downloads voucher PDF from Mis bonos");
  await p.goto(base + "/mi-cuenta/pedidos");
  const row = p.locator("tr", { hasText: order });
  ok((await row.locator("text=/Cupón TEST10/").count()) === 1, "Pedidos shows coupon on new order");
  const inv = await row.getByRole("link", { name: /PDF/ }).getAttribute("href");
  ok(await pdfOk(await p.request.get(base + inv)), "invoice PDF from Mi cuenta › Pedidos");
  ok((await partner.request.get(base + inv)).status() === 403, "partner cannot download customer invoice");
  const seedInv = await p.locator("tbody tr").last().getByRole("link", { name: /PDF/ }).getAttribute("href").catch(() => null);
  if (seedInv) ok(await pdfOk(await p.request.get(base + seedInv)), "invoice for an older (demo) order");
  await p.goto(base + "/en/account/orders");
  const invEn = await p.locator("tr", { hasText: order }).getByRole("link", { name: /PDF/ }).getAttribute("href");
  ok(invEn.includes("lang=en") && (await pdfOk(await p.request.get(base + invEn))), "EN invoice PDF");
});

await step("admin orders + emails", async () => {
  const p = admin;
  await p.goto(base + "/admin/pedidos?q=" + guestOrder);
  const row = p.locator("tr", { hasText: guestOrder });
  ok((await row.locator("text=TEIDE20").count()) === 1, "admin order shows coupon");
  const inv = row.getByRole("link", { name: /^F\d{4}-\d{6}$/ });
  ok((await inv.count()) === 1, "admin order shows sequential invoice number " + (await inv.textContent()));
  ok(await pdfOk(await p.request.get(base + (await inv.getAttribute("href")))), "admin downloads invoice PDF");
  await p.goto(base + "/admin/emails");
  const out = p.locator("[data-testid=outbox]");
  ok((await out.locator("li", { hasText: `Tu código VENGA!PASS · pedido ${guestOrder}` }).count()) === 1, "voucher email in outbox");
  const sale = out.locator("li", { hasText: `Nueva venta en VENGA!PASS · 1 bono · pedido ${guestOrder}` });
  ok((await sale.count()) === 1 && (await sale.locator("text=info@teidemotoexperience.com").count()) === 1, "sale notification to the partner owner");
});

await step("partner sale visible", async () => {
  await partner.goto(base + "/panel/ventas");
  ok((await partner.locator("tr", { hasText: guestOrder }).locator("text=151,20").count()) > 0, "new voucher in Panel › Ventas at the discounted price");
});

let payBefore = 0;
await step("no-show redeem", async () => {
  await partner.goto(base + "/panel/pagos");
  const cell = partner.locator("tr", { hasText: "2026-12" });
  payBefore = (await cell.count()) ? Number((await cell.locator("td").nth(1).textContent()).trim()) : 0;
  const p = admin;
  await p.goto(base + "/admin/bonos?q=" + guestCode);
  const row = p.locator("tr", { hasText: guestCode });
  await row.getByRole("button", { name: "No-show" }).click();
  await row.locator("input[name=reference]").fill("RES-4411 / " + guestOrder);
  await row.getByRole("button", { name: "Marcar canjeado" }).click();
  await p.waitForSelector("text=/No-show · ref. RES-4411/");
  await p.goto(base + "/admin/bonos?q=" + guestCode);
  const r2 = p.locator("tr", { hasText: guestCode });
  ok((await r2.locator("text=canjeado").count()) > 0 && (await r2.locator("text=/No-show · ref. RES-4411/").count()) === 1 && (await r2.locator("text=admin@vengapass.com").count()) === 1, "voucher canjeado with reason, reference and who");
  ok((await r2.getByRole("button", { name: "No-show" }).count()) === 0, "no second no-show");
  await partner.goto(base + "/panel/pagos");
  const c2 = partner.locator("tr", { hasText: "2026-12" });
  const after = Number((await c2.locator("td").nth(1).textContent()).trim());
  ok(after === payBefore + 1, `no-show counts in partner payout (Dec vouchers ${payBefore} → ${after})`);
  await p.goto(base + "/admin/bonos?estado=no-show");
  ok((await p.locator("tbody tr").count()) >= 1, "filter by no-show");
});


let shortSlug = "";
await step("short-validity offer for reminder", async () => {
  await partner.goto(base + "/panel/ofertas/nueva");
  await partner.fill("input[name=title]", "Prueba recordatorio caducidad corta");
  await partner.fill("textarea[name=summary]", "Oferta de prueba con validez de 7 días.");
  await partner.fill("input[name=originalPrice]", "50");
  await partner.fill("input[name=price]", "30");
  await partner.fill("input[name=validityDays]", "7");
  await partner.getByRole("button", { name: "Enviar a revisión" }).click();
  await partner.waitForTimeout(1500);
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("li", { hasText: "Prueba recordatorio caducidad corta" }).getByRole("button", { name: "Publicar" }).click();
  await admin.waitForTimeout(1500);
  await admin.goto(base + "/admin/emails");
  const href = await admin.locator("[data-testid=outbox] li", { hasText: "Oferta aprobada y publicada: Prueba recordatorio" }).getByRole("link").first().getAttribute("href");
  shortSlug = href.split("/producto/")[1];
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/producto/" + shortSlug);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.fill("#name", "Rita Recordatorio");
  await p.fill("#email", "rita@example.com");
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  const txt = await p.locator("text=/Válido hasta/").first().textContent();
  ok(true, "bought 7-day offer: " + txt.split("·").pop().trim());
});

await step("cron expiry", async () => {
  const anon = await (await b.newContext()).newPage();
  ok((await anon.request.get(base + "/api/cron/expire-vouchers")).status() === 401, "cron without secret → 401");
  ok((await anon.request.get(base + "/api/cron/expire-vouchers", { headers: { Authorization: "Bearer wrong" } })).status() === 401, "cron wrong secret → 401");
  const r = await anon.request.get(base + "/api/cron/expire-vouchers", { headers: { Authorization: "Bearer testcron" } });
  const j = await r.json();
  ok(r.status() === 200 && j.ok && j.reminded >= 1, "cron runs and sends reminder: " + JSON.stringify(j));
  const j2 = await (await anon.request.get(base + "/api/cron/expire-vouchers", { headers: { Authorization: "Bearer testcron" } })).json();
  ok(j2.reminded === 0, "reminder sent only once: " + JSON.stringify(j2));
  await admin.goto(base + "/admin/emails");
  ok((await admin.locator("[data-testid=outbox] li", { hasText: "Tu bono caduca el" }).locator("text=rita@example.com").count()) === 1, "expiry reminder email in outbox");
});

// Formerly demo-only features, preview (memory) mode.
const buyOne = async (slug, email) => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/producto/" + slug);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#name");
  await p.fill("#name", "Rafa Reembolso"); await p.fill("#email", email);
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  const orderId = new URL(p.url()).searchParams.get("pedido");
  const code = (await p.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").first().textContent()).trim().match(/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/)[0];
  await p.context().close();
  return { orderId, code };
};
const soldTotal = async () => {
  await partner.goto(base + "/panel/ofertas");
  const cells = await partner.locator("tbody tr td:nth-child(4)").allTextContents();
  return cells.reduce((s, x) => s + (Number(x.trim()) || 0), 0);
};
const refundIn = async (orderId) => {
  await admin.goto(`${base}/admin/pedidos?q=${orderId}`);
  const row = admin.locator("tr", { hasText: orderId });
  await row.getByRole("button", { name: "Reembolsar" }).click();
  await row.locator("textarea").fill("Prueba de reembolso");
  await row.getByRole("button", { name: "Confirmar" }).click();
  await admin.waitForTimeout(1500);
};
let r1, r2;
await step("sold counter + refund (memory)", async () => {
  const before = await soldTotal();
  r1 = await buyOne(TEIDE, "rafa@example.com");
  r2 = await buyOne(TEIDE, "rafa2@example.com");
  ok((await soldTotal()) === before + 2, `sold counter +2 in Panel › Mis ofertas (${before} → ${before + 2})`);
  await refundIn(r1.orderId);
  await admin.goto(`${base}/admin/pedidos?q=${r1.orderId}`);
  const row = admin.locator("tr", { hasText: r1.orderId });
  ok((await row.locator("text=reembolsado").count()) >= 1 && (await row.getByRole("button", { name: "Reembolsar" }).count()) === 0, "order reembolsado in Admin › Pedidos");
  await admin.goto(`${base}/admin/bonos?q=${r1.code}`);
  ok((await admin.locator("tr", { hasText: r1.code }).locator("text=reembolsado").count()) >= 1, "voucher reembolsado in Admin › Bonos");
  await admin.goto(base + "/admin/emails");
  ok((await admin.locator("[data-testid=outbox] li", { hasText: `Reembolso de tu pedido ${r1.orderId}` }).count()) === 1, "refund e-mail to the customer (outbox)");
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', r1.code);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=/reembolsado/i");
  ok((await partner.getByRole("button", { name: "Canjear ahora" }).count()) === 0, "refunded voucher cannot be redeemed");
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', r2.code);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=Bono válido");
  await partner.getByRole("button", { name: "Canjear ahora" }).click();
  await partner.waitForSelector("text=/Ya canjeado/");
  await refundIn(r2.orderId);
  await admin.goto(`${base}/admin/pedidos?q=${r2.orderId}`);
  ok((await admin.locator("tr", { hasText: r2.orderId }).getByRole("button", { name: "Reembolsar" }).count()) === 1, "order with a redeemed voucher is not refunded");
  await admin.goto(base + "/admin/actividad?accion=pedido.reembolsar");
  ok((await admin.locator("main").textContent()).includes(r1.orderId), "Admin › Actividad: pedido.reembolsar");
});

await step("business details, team, photo hint (memory)", async () => {
  await partner.goto(base + "/panel/negocio");
  await partner.fill("#bz-description", "Rutas guiadas en moto por el Teide con guía local y paradas para fotos.");
  await partner.fill("#bz-hours", "L–S 9:00–19:00");
  await partner.getByRole("button", { name: "Guardar", exact: true }).click();
  await partner.waitForSelector("text=Datos guardados");
  const pub = await (await b.newContext()).newPage();
  // ISR: the first visit after the save may still be the regeneration in flight; a real visitor sees it on reload.
  let shown = false;
  for (let i = 0; i < 4 && !shown; i++) {
    await pub.goto(base + "/vendors/teide-moto-experience");
    shown = (await pub.locator("main").textContent()).includes("paradas para fotos");
    if (!shown) await pub.waitForTimeout(1000);
  }
  ok(shown, "public business page shows the saved description");
  await pub.context().close();
  await partner.goto(base + "/panel/equipo");
  await partner.fill("#inv-name", "Pepe Taller");
  await partner.fill("#inv-email", "pepe.taller@example.com");
  await partner.getByRole("button", { name: "Enviar invitación" }).click();
  await partner.waitForSelector("text=Invitación enviada a pepe.taller@example.com");
  ok((await partner.locator("tr", { hasText: "pepe.taller@example.com" }).count()) === 1, "invited employee listed");
  await partner.fill("#inv-name", "Laura"); await partner.fill("#inv-email", "admin@vengapass.com");
  await partner.getByRole("button", { name: "Enviar invitación" }).click();
  await partner.waitForSelector("text=otra cuenta profesional");
  ok(true, "staff account cannot be invited");
  const emp = await login("pepe.taller@example.com");
  ok(new URL(emp.url()).pathname === "/panel/canjear", "invited employee logs in → /panel/canjear");
  await emp.goto(base + "/panel/negocio");
  ok(new URL(emp.url()).pathname === "/panel/canjear", "employee kept to /panel/canjear");
  await partner.goto(base + "/panel/equipo");
  await partner.locator("tr", { hasText: "pepe.taller@example.com" }).getByRole("button", { name: "Quitar" }).click();
  await partner.waitForTimeout(1500);
  await emp.goto(base + "/panel/canjear");
  ok(new URL(emp.url()).pathname === "/mi-cuenta", "removed employee loses the panel");
  await partner.goto(base + "/panel/ofertas/nueva");
  ok((await partner.locator("input[type=file]").count()) === 0 && (await partner.locator("text=En la vista previa no se pueden subir fotos").count()) === 1, "no upload in the preview, link field + hint");
});

await step("profile (memory)", async () => {
  const c = await login("sofia@example.com");
  await c.goto(base + "/mi-cuenta/perfil");
  await c.fill("#pf-name", "Sofía H. Prueba");
  await c.fill("#pf-city", "Adeje");
  await c.locator("input[name=marketing]").uncheck();
  await c.getByRole("button", { name: "Guardar cambios" }).click();
  await c.waitForSelector("text=Perfil actualizado");
  await c.reload();
  ok((await c.inputValue("#pf-name")) === "Sofía H. Prueba" && (await c.inputValue("#pf-city")) === "Adeje" && !(await c.locator("input[name=marketing]").isChecked()), "profile saved (name, town, consent off)");
  await admin.goto(base + "/admin/emails");
  await admin.getByRole("tab", { name: "Clientes" }).click();
  await admin.fill('input[aria-label="Buscar contacto"]', "sofia@example.com");
  ok((await admin.locator("ul li label").filter({ hasText: "sofia@example.com" }).locator("span.chip", { hasText: /^acepta$/ }).count()) === 0, "Admin › Emails follows the withdrawn consent");
});

await b.close();
