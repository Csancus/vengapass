import { chromium } from "playwright";
const base = "http://localhost:3311";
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
const VENDOR = "info@teidemotoexperience.com";
const outboxHas = async (p, text) => { await p.goto(base + "/admin/emails"); return (await p.locator("[data-testid=outbox]").textContent()).includes(text); };
const withNote = async (scope, p, label, note, confirm = "Confirmar") => {
  await scope.getByRole("button", { name: label, exact: true }).click();
  await p.locator("textarea[aria-label]").last().fill(note);
  await scope.getByRole("button", { name: confirm, exact: true }).click();
  await p.waitForTimeout(1200);
};
let admin, partner, offerId, slug, oldTitle;

await step("link expiry", async () => {
  admin = await login("admin@vengapass.com");
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: "Studio Yoga Adeje" }).filter({ has: admin.getByRole("button", { name: "Reenviar enlace" }) }).last();
  ok((await card.locator("text=Enlace caducado").count()) === 1, "expired badge on approved application");
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/finalizar-registro?t=demo-enlace-caducado-app-4");
  ok((await p.locator("text=El enlace ha caducado").count()) === 1, "sign page: expired message");
  ok((await p.locator("a[href^='mailto:info@vengapass.com?subject=']").count()) === 1, "sign page: mailto info@");
  await card.getByRole("button", { name: "Reenviar enlace" }).click();
  await admin.waitForTimeout(1200);
  await admin.goto(base + "/admin/solicitudes");
  ok((await admin.locator("div.flex-wrap").filter({ hasText: "Studio Yoga Adeje" }).locator("text=Enlace caducado").count()) === 0, "badge gone after resend");
  await admin.goto(base + "/admin/emails");
  const href = await admin.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().getByRole("link").getAttribute("href");
  await p.goto(href.startsWith("http") ? href : base + href);
  ok((await p.locator("#legalName").count()) === 1, "fresh link opens the sign form");
  await p.goto(base + "/finalizar-registro?t=demo-enlace-caducado-app-4");
  ok((await p.locator("text=Acceso restringido").count()) === 1, "old token no longer works");
});

await step("edit live offer → revision", async () => {
  partner = await login(VENDOR);
  await partner.goto(base + "/panel/ofertas");
  const edit = partner.locator("a[title=Editar]").first();
  offerId = (await edit.getAttribute("href")).split("=")[1];
  const view = await partner.locator("tr").filter({ has: partner.locator(`a[href='/panel/ofertas/nueva?editar=${offerId}']`) }).locator("a[title=Ver]").getAttribute("href");
  slug = view.split("/").pop();
  await edit.click();
  await partner.waitForSelector("text=Editar oferta publicada");
  oldTitle = await partner.inputValue("input[name=title]");
  await partner.fill("input[name=title]", oldTitle + " (nuevo)");
  await partner.getByRole("button", { name: "Enviar cambios a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await partner.waitForSelector("text=Cambios en revisión");
  ok(true, "revision submitted, shown as 'Cambios en revisión'");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(base + "/producto/" + slug);
  ok((await pub.locator("h1").textContent()).trim() === oldTitle.trim() || !(await pub.locator("h1").textContent()).includes("(nuevo)"), "live offer unchanged while in review");
  await pub.close();
});

await step("admin diff + reject + resubmit + publish", async () => {
  await admin.goto(base + "/admin/ofertas");
  const li = admin.locator("[data-testid=revision]").first();
  ok((await li.locator("[data-testid=offer-diff]").textContent()).includes("(nuevo)"), "admin sees diff with new title");
  await withNote(li, admin, "Rechazar", "La foto no corresponde");
  ok(await outboxHas(admin, "Cambios no publicados"), "partner emailed: changes rejected");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.locator("text=Cambios rechazados").count()) === 1, "partner sees rejected changes");
  await partner.getByRole("link", { name: "Corregir y reenviar" }).first().click();
  await partner.waitForSelector("text=Corregir y reenviar");
  await partner.fill("input[name=title]", oldTitle + " (nuevo v2)");
  await partner.getByRole("button", { name: "Reenviar a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await partner.waitForSelector("text=Cambios en revisión");
  ok(true, "rejected → fixed → resubmitted (pendiente)");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("[data-testid=revision]").first().getByRole("button", { name: "Publicar cambios" }).click();
  await admin.waitForTimeout(1500);
  const pub = await (await b.newContext()).newPage();
  await pub.goto(base + "/producto/" + slug);
  ok((await pub.locator("h1").textContent()).includes("(nuevo v2)"), "approved changes live on product page");
  await pub.close();
  ok(await outboxHas(admin, "Cambios publicados"), "partner emailed: changes published");
});

await step("pause + archive + restore", async () => {
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label^='Pausar']`).first().click();
  await partner.waitForTimeout(1200);
  await partner.goto(base + "/panel/ofertas");
  const archiveBtn = partner.locator(`button[aria-label^='Archivar']`).first();
  const name = (await archiveBtn.getAttribute("aria-label")).replace("Archivar ", "");
  await archiveBtn.click();
  await partner.getByRole("button", { name: "Archivar", exact: true }).click();
  await partner.waitForTimeout(1200);
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.locator("text=/Archivadas \\(\\d+\\)/").count()) === 1, "archived section shown: " + name);
  const row = partner.locator("tr").filter({ hasText: name });
  ok((await row.locator("text=archivada").count()) >= 1, "offer has status archivada");
  await admin.goto(base + "/admin/ofertas");
  const arow = admin.locator("tr").filter({ hasText: name.slice(0, 30) }).filter({ has: admin.getByRole("button", { name: "Restaurar" }) });
  ok((await arow.count()) === 1, "admin sees archived offer with Restaurar");
  await arow.getByRole("button", { name: "Restaurar" }).click();
  await admin.waitForTimeout(1200);
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.locator("text=/Archivadas \\(/").count()) === 0, "restored (pausada) by admin");
});

await step("archived offer 404", async () => {
  // archive the edited offer and check its public page is gone, vouchers stay in sales
  await partner.goto(base + "/panel/ofertas");
  const pz = partner.locator(`tr:has(a[href='/panel/ofertas/nueva?editar=${offerId}']) button[aria-label^='Pausar']`);
  if (await pz.count()) { await pz.click(); await partner.waitForTimeout(1200); }
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`tr:has(a[href='/panel/ofertas/nueva?editar=${offerId}']) button[aria-label^='Archivar']`).click();
  await partner.getByRole("button", { name: "Archivar", exact: true }).click();
  await partner.waitForTimeout(1200);
  const pub = await (await b.newContext()).newPage();
  const r = await pub.goto(base + "/producto/" + slug);
  ok(r.status() === 404, "archived product page → 404");
  await pub.close();
  await partner.goto(base + "/panel/canjear");
  ok((await partner.locator("body").textContent()).length > 0, "redeem page still works");
});

await step("payout hold", async () => {
  await admin.goto(base + "/admin/pagos");
  const row = admin.locator("tr").filter({ hasText: "Teide Moto" }).filter({ has: admin.getByRole("button", { name: "Retener" }) }).first();
  const id = await row.getAttribute("data-payout");
  await withNote(row, admin, "Retener", "Contracargo abierto en Stripe");
  await admin.goto(base + "/admin/pagos");
  ok((await admin.locator(`tr[data-payout='${id}']`).textContent()).includes("retenido"), "payout retenido");
  await partner.goto(base + "/panel/pagos");
  ok((await partner.locator("[data-testid=held-payouts]").textContent()).includes("Contracargo abierto en Stripe"), "partner sees hold reason");
  ok(await outboxHas(admin, "retenida"), "partner emailed about hold");
  await admin.goto(base + "/admin/pagos");
  await withNote(admin.locator(`tr[data-payout='${id}']`), admin, "Liberar", "Resuelto");
  await admin.goto(base + "/admin/pagos");
  ok((await admin.locator(`tr[data-payout='${id}']`).textContent()).includes("pendiente"), "payout released → pendiente");
});

await step("csv", async () => {
  const r = await partner.request.get(base + "/panel/ventas/csv");
  const t = await r.text();
  ok(r.status() === 200 && t.charCodeAt(0) === 0xfeff && t.includes("pedido;codigo;cliente"), "partner sales CSV (BOM, ;)");
  ok(!t.includes("VP-TEID-E189") && t.includes("VP-••••-E189"), "active codes masked in CSV");
  ok((r.headers()["content-type"] ?? "").includes("text/csv"), "content-type text/csv");
  const c = await (await partner.request.get(base + "/panel/ventas/csv?tipo=canjes")).text();
  ok(c.startsWith("\uFEFFcodigo;pedido"), "redemptions CSV");
  const l = await (await partner.request.get(base + "/panel/pagos/csv?tipo=lineas")).text();
  ok(l.includes("periodo;codigo;pedido") && l.split("\r\n").length > 2, "payout lines CSV");
  const pl = await (await partner.request.get(base + "/panel/pagos/csv")).text();
  ok(pl.includes("periodo;bonos_canjeados"), "payouts CSV");
  for (const k of ["pedidos", "pagos", "negocios"]) {
    const a = await admin.request.get(base + "/admin/csv/" + k);
    ok(a.status() === 200 && (await a.text()).charCodeAt(0) === 0xfeff, `admin ${k} CSV`);
  }
  ok((await partner.request.get(base + "/admin/csv/pedidos")).status() === 403, "partner blocked from admin CSV");
});

await step("reviews page", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/feedback?negocio=teide-moto-experience");
  await p.getByRole("radio", { name: "4 de 5 estrellas" }).click();
  await p.fill("#fb-comment", "Muy buena experiencia con el guía.");
  await p.fill("#fb-name", "Pedro Test"); await p.fill("#fb-email", "pedro@example.com");
  await p.getByRole("button", { name: "Enviar opinión" }).click();
  await p.waitForSelector("text=¡Gracias por tu opinión!");
  await admin.goto(base + "/admin/opiniones");
  await admin.getByRole("button", { name: "Publicar" }).first().click();
  await admin.waitForTimeout(1200);
  await partner.goto(base + "/panel/opiniones");
  ok((await partner.locator("text=Muy buena experiencia").count()) === 1, "partner sees published review");
  ok((await partner.locator("[data-testid=rating-dist]").textContent()).includes("4 ★"), "rating distribution");
  ok((await partner.locator("text=pedro@example.com").count()) === 0, "reviewer email not shown to partner");
});

await step("roles + activity", async () => {
  await admin.goto(base + "/admin/usuarios");
  await admin.getByLabel("Rol de Marcos Editor").selectOption("cliente");
  await admin.waitForTimeout(1200);
  await admin.goto(base + "/admin/usuarios");
  await admin.getByLabel("Rol de Marcos Editor").selectOption("editor");
  await admin.waitForTimeout(1200);
  await admin.goto(base + "/admin/actividad");
  const txt = await admin.locator("main").textContent();
  for (const a of ["Rol de usuario cambiado", "Enlace de contrato reenviado", "Cambios de oferta publicados", "Cambios de oferta rechazados", "Oferta archivada", "Pago retenido", "Pago liberado", "Opinión moderada"]) ok(txt.includes(a), "activity: " + a);
  await admin.goto(base + "/admin/actividad?accion=pago.retener");
  ok((await admin.locator("text=1 registros").count()) === 1, "activity filter by action");
  await admin.goto(base + "/admin/actividad?desde=2000-01-01&hasta=2000-01-02");
  ok((await admin.locator("text=0 registros").count()) === 1, "activity filter by date");
});

await step("partner exit", async () => {
  await partner.goto(base + "/panel/contrato");
  await partner.getByRole("button", { name: "Solicitar la baja" }).click();
  await partner.fill("#exit-reason", "Cerramos por temporada");
  await partner.locator("input[name=confirm]").check();
  await partner.getByRole("button", { name: "Confirmar la baja" }).click();
  await partner.waitForSelector("[data-testid=exit-status]");
  ok(true, "exit requested → baja");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.getByRole("link", { name: "Nueva oferta" }).count()) === 0, "no new offers in baja");
  ok((await partner.locator("button[aria-label^='Pausar']").count()) === 0, "no published offers left");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(base + "/tienda");
  ok((await pub.locator("a[href*='teide']").count()) === 0 || !(await pub.locator("body").textContent()).includes("Teide Moto"), "offers gone from shop");
  await pub.close();
  ok(await outboxHas(admin, "Baja de negocio: Teide Moto"), "admin emailed with report");
  ok((await admin.locator("[data-testid=outbox]").textContent()).includes("Baja de Teide Moto"), "partner emailed");
  await admin.goto(base + "/admin/negocios");
  const ex = admin.locator("[data-testid=exit]").first();
  ok((await ex.textContent()).includes("Bonos sin canjear"), "admin sees exit report");
  await withNote(ex, admin, "Cerrar cuenta (liquidado)", "fin");
  await admin.goto(base + "/admin/negocios");
  ok((await admin.locator("[data-testid=exit]").first().textContent()).includes("baja"), "close blocked while payouts pending");
  // settle pending payouts, then close
  await admin.goto(base + "/admin/pagos");
  for (;;) {
    const btn = admin.locator("tr").filter({ hasText: "Teide Moto" }).getByRole("button", { name: "Marcar pagado" }).first();
    if (!(await btn.count())) break;
    await btn.click(); await admin.waitForTimeout(1000); await admin.goto(base + "/admin/pagos");
  }
  await admin.goto(base + "/admin/negocios");
  await withNote(admin.locator("[data-testid=exit]").first(), admin, "Cerrar cuenta (liquidado)", "Todo liquidado");
  await admin.goto(base + "/admin/negocios");
  ok((await admin.locator("[data-testid=exit]").first().textContent()).includes("cerrado"), "account closed after settlement");
  await partner.goto(base + "/panel/canjear");
  ok(partner.url().endsWith("/panel/canjear"), "redeem still reachable after close");
  await withNote(admin.locator("[data-testid=exit]").first(), admin, "Reactivar", "Bienvenidos de nuevo");
  await admin.goto(base + "/admin/negocios");
  ok((await admin.locator("[data-testid=exit]").first().textContent()).includes("reactivada"), "reactivated");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.getByRole("link", { name: "Nueva oferta" }).count()) === 1, "partner can create offers again");
});

await step("admin starts exit", async () => {
  await admin.goto(base + "/admin/negocios");
  const row = admin.locator("tr").filter({ has: admin.getByRole("button", { name: "Dar de baja" }) }).nth(1);
  const nm = (await row.locator("td").first().textContent()).trim();
  await withNote(row, admin, "Dar de baja", "Incumplimiento reiterado");
  await admin.goto(base + "/admin/negocios");
  ok((await admin.locator("[data-testid=exit]").first().textContent()).includes("Iniciada por administración"), "admin-started exit: " + nm.slice(0, 30));
});
await b.close();
