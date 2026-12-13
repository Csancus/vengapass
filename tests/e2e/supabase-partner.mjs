// Database mode: the partner lifecycle against the Supabase TEST project, asserted on the rows.
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-partner
// Contract link expiry + resend, commission, offer revision (diff, reject, resubmit, publish), employee role,
// redemption, payouts (hold / release / paid / current month), CSV exports, reviews, archive / restore,
// partner exit (baja → cerrado → reactivada, admin-started), activity log. Cleans up everything it created.
import {
  N, ok, step, db, b, base, sleep, ensureUser, linkLogin, adminPage, outboxItems, outboxLink, applyPartner, approvePartner, signContract,
  publishNewOffer, buy, voucherRow, patchCommerce, patchPartnerRecord, prevMonth, thisMonth, cleanupVendor, cleanupActivity,
} from "./db-helpers.mjs";

const EMAIL = `socio${N}@ejemplo-test.es`, COMPANY = `Bar Socio DB ${N}`, OFFER = `Menú socio DB ${N}`;
const STAFF = `staff${N}@ejemplo-test.es`;
const REJ_EMAIL = `rechazo${N}@ejemplo-test.es`, REJ_COMPANY = `Bar Rechazo DB ${N}`;
const withNote = async (scope, p, label, note, confirm = "Confirmar") => {
  await scope.getByRole("button", { name: label, exact: true }).click();
  await p.locator("textarea[aria-label]").last().fill(note);
  await scope.getByRole("button", { name: confirm, exact: true }).click();
  await p.waitForTimeout(1500);
};
const appRow = async () => (await db.from("partner_records").select("id, status, token, data").eq("kind", "application").eq("data->>email", EMAIL).maybeSingle()).data;
let admin, partner, staff, appId, oldToken, contractUrl, vendorSlug, vendorId, offer, newTitle;
const v = {}; // vouchers v1..v3

await step("setup: admin + application + negotiated commission", async () => {
  ({ page: admin } = await adminPage());
  await applyPartner(EMAIL, COMPANY);
  const a = await appRow();
  appId = a?.id;
  ok(a?.status === "nueva", "application row (nueva)");
  await admin.goto(`${base}/admin/solicitudes/${appId}`);
  await admin.fill("#commission", "25"); await admin.getByRole("button", { name: "Guardar" }).click();
  await admin.waitForSelector("text=Comisión guardada: 25 %");
  ok(Number((await appRow()).data.commission) === 25, "commission 25 % stored on the application");
});

await step("contract link expiry + resend", async () => {
  contractUrl = await approvePartner(admin, EMAIL, COMPANY);
  let a = await appRow();
  oldToken = a.token;
  ok(a.status === "aprobada" && !!oldToken && contractUrl.includes(oldToken), "approved: token stored, link in the outbox");
  // 20 days ago: past CONTRACT_LINK_TTL_DAYS (14)
  const past = new Date(Date.now() - 20 * 86400000).toISOString();
  await patchPartnerRecord(appId, { tokenIssuedAt: past, approvedAt: past });
  const p = await (await b.newContext()).newPage();
  await p.goto(contractUrl);
  ok((await p.locator("text=El enlace ha caducado").count()) === 1, "sign page: expired link");
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: COMPANY }).filter({ has: admin.getByRole("button", { name: "Reenviar enlace" }) }).last();
  ok((await card.locator("text=Enlace caducado").count()) === 1, "admin: 'Enlace caducado' badge");
  await card.getByRole("button", { name: "Reenviar enlace" }).click();
  await admin.waitForTimeout(1500);
  a = await appRow();
  ok(a.token && a.token !== oldToken && Date.now() - Date.parse(a.data.tokenIssuedAt) < 120000, "resend: new token + tokenIssuedAt in the database");
  await p.goto(contractUrl);
  ok((await p.locator("text=Acceso restringido").count()) === 1, "old link no longer works");
  contractUrl = await outboxLink(admin, "Finalizar el registro", EMAIL);
  ok(contractUrl.includes(a.token), "fresh link e-mailed");
  await p.context().close();
});

await step("sign → vendor with the negotiated commission", async () => {
  await signContract(contractUrl);
  const { data: vend } = await db.from("vendors").select("id, slug, status, commission").eq("name", COMPANY).maybeSingle();
  vendorSlug = vend?.slug; vendorId = vend?.id;
  ok(vend?.status === "activo" && Number(vend.commission) === 25, `vendors row activo, 25 % (${vendorSlug})`);
  const a = await appRow();
  ok(a.status === "firmada" && a.token === null && a.data.vendorSlug === vendorSlug, "application firmada, token cleared");
});

await step("application rejected with a reason", async () => {
  await applyPartner(REJ_EMAIL, REJ_COMPANY);
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: REJ_COMPANY }).filter({ has: admin.getByRole("button", { name: "Rechazar", exact: true }) }).last();
  await withNote(card, admin, "Rechazar", "Fuera de la zona de servicio");
  const { data: a } = await db.from("partner_records").select("status, token, data").eq("kind", "application").eq("data->>email", REJ_EMAIL).single();
  ok(a.status === "rechazada" && !!a.data.rejectedAt && !a.token, "application row rechazada (rejectedAt, no token)");
  ok((await (await outboxItems(admin)).filter({ hasText: REJ_EMAIL }).filter({ hasText: "Sobre tu solicitud en Vengapass" }).count()) === 1, "applicant e-mailed");
});

await step("IBAN added later from Panel › Pagos", async () => {
  partner = await linkLogin(EMAIL);
  await partner.goto(base + "/panel/pagos");
  await partner.fill("#iban", "ES12 3456"); await partner.getByRole("button", { name: "Guardar IBAN" }).click();
  await partner.waitForSelector("text=El IBAN no es válido");
  ok(!(await appRow()).data.payoutIban, "invalid IBAN refused, nothing stored");
  await partner.fill("#iban", "ES91 2100 0418 4502 0005 1332"); await partner.getByRole("button", { name: "Guardar IBAN" }).click();
  await partner.waitForSelector("text=IBAN guardado");
  ok((await appRow()).data.payoutIban === "ES9121000418450200051332", "IBAN stored on the application");
  await partner.reload();
  ok((await partner.locator("text=ES91 **** **** 1332").count()) >= 1, "shown masked");
});

await step("offer published", async () => {
  partner ??= await linkLogin(EMAIL);
  offer = await publishNewOffer(partner, admin, OFFER);
  ok(offer.status === "publicada", `offers row ${offer.id} publicada`);
});

await step("revision: live edit → pending, live offer unchanged", async () => {
  newTitle = `${OFFER} (nuevo)`;
  await partner.goto(`${base}/panel/ofertas/nueva?editar=${offer.id}`);
  await partner.waitForSelector("text=Editar oferta publicada");
  await partner.fill("input[name=title]", newTitle);
  await partner.getByRole("button", { name: "Enviar cambios a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await partner.waitForSelector("text=Cambios en revisión");
  const { data: rev } = await db.from("partner_records").select("id, status, data").eq("kind", "offer").eq("data->>revisionOf", String(offer.id)).maybeSingle();
  ok(rev?.status === "pendiente" && rev.data.title === newTitle && rev.data.previous?.title === OFFER, "revision row pendiente with the previous snapshot");
  const { data: live } = await db.from("offers").select("title").eq("id", offer.id).single();
  ok(live.title === OFFER, "offers row unchanged while in review");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(`${base}/producto/${offer.slug}`);
  ok(!(await pub.locator("h1").textContent()).includes("(nuevo)"), "public page unchanged");
  await pub.context().close();
});

await step("revision: diff, reject, resubmit, publish", async () => {
  await admin.goto(base + "/admin/ofertas");
  const li = admin.locator("[data-testid=revision]").filter({ hasText: COMPANY });
  ok((await li.locator("[data-testid=offer-diff]").textContent()).includes("(nuevo)"), "admin diff shows the new title");
  await withNote(li, admin, "Rechazar", "La foto no corresponde");
  let { data: rev } = await db.from("partner_records").select("id, status, data").eq("kind", "offer").eq("data->>revisionOf", String(offer.id)).maybeSingle();
  ok(rev.status === "rechazada" && rev.data.note === "La foto no corresponde", "revision rechazada with the note");
  ok((await (await outboxItems(admin, `Cambios no publicados: ${newTitle}`)).count()) === 1, "partner e-mailed: changes rejected");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.locator("text=Cambios rechazados").count()) >= 1, "partner sees 'Cambios rechazados'");
  newTitle = `${OFFER} (nuevo v2)`;
  await partner.getByRole("link", { name: "Corregir y reenviar" }).first().click();
  await partner.waitForSelector("text=Corregir y reenviar");
  await partner.fill("input[name=title]", newTitle);
  await partner.getByRole("button", { name: "Reenviar a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  ({ data: rev } = await db.from("partner_records").select("id, status, data").eq("kind", "offer").eq("data->>revisionOf", String(offer.id)).maybeSingle());
  ok(rev.status === "pendiente" && rev.data.title === newTitle && !!rev.data.resubmittedAt, "resubmitted: same row back to pendiente");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("[data-testid=revision]").filter({ hasText: COMPANY }).getByRole("button", { name: "Publicar cambios" }).click();
  await admin.waitForTimeout(2000);
  const { data: live } = await db.from("offers").select("title, slug").eq("id", offer.id).single();
  ok(live.title === newTitle && live.slug === offer.slug, "offers row updated, slug kept");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(`${base}/producto/${offer.slug}`);
  ok((await pub.locator("h1").textContent()).includes("(nuevo v2)"), "approved changes live on the product page");
  await pub.context().close();
  ok((await (await outboxItems(admin, `Cambios publicados: ${newTitle}`)).count()) === 1, "partner e-mailed: changes published");
});

await step("sales: three vouchers", async () => {
  for (const k of ["v1", "v2", "v3"]) {
    const r = await buy(offer.slug, { name: `Cliente ${k}`, email: `${k}-${N}@example.com` });
    v[k] = r.code; v[k + "o"] = r.orderId;
    await r.page.context().close();
  }
  const rows = await Promise.all(["v1", "v2", "v3"].map((k) => voucherRow(v[k])));
  ok(rows.every((r) => r?.status === "activo" && Number(r.data.offerId) === offer.id), "3 active vouchers in commerce_records");
});

await step("employee: only /panel/canjear, redeems own vouchers", async () => {
  await ensureUser(STAFF, { name: `Recepción ${N}`, role: "empleado", vendor_id: vendorId });
  staff = await linkLogin(STAFF);
  ok(new URL(staff.url()).pathname === "/panel/canjear", `employee magic link → /panel/canjear (${new URL(staff.url()).pathname})`);
  for (const path of ["/panel", "/panel/pagos", "/panel/ofertas", "/panel/ventas", "/admin"]) {
    await staff.goto(base + path);
    ok(new URL(staff.url()).pathname === "/panel/canjear", `employee ${path} → /panel/canjear`);
  }
  ok((await staff.request.get(base + "/panel/ventas/csv")).status() === 403, "employee blocked from the sales CSV");
  await staff.goto(base + "/panel/canjear");
  await staff.fill('input[aria-label="Código del bono"]', "VP-TEID-E189");
  await staff.keyboard.press("Enter");
  await staff.waitForSelector("text=Código no encontrado");
  ok(true, "another business's voucher looks unknown");
  await staff.fill('input[aria-label="Código del bono"]', v.v1);
  await staff.keyboard.press("Enter");
  await staff.waitForSelector("text=Bono válido");
  await staff.getByRole("button", { name: "Canjear ahora" }).click();
  await staff.waitForSelector("text=/Ya canjeado/");
  const r = await voucherRow(v.v1);
  ok(r.status === "canjeado" && r.data.redeemedBy === STAFF, "redemption by the employee saved (redeemedBy)");
});

await step("partner redeems; a code redeems only once", async () => {
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', v.v2);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=Bono válido");
  await partner.getByRole("button", { name: "Canjear ahora" }).click();
  await partner.waitForSelector("text=/Ya canjeado/");
  ok((await voucherRow(v.v2)).status === "canjeado", "v2 canjeado in the database");
  await partner.fill('input[aria-label="Código del bono"]', v.v1);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=/Ya canjeado/");
  ok((await partner.getByRole("button", { name: "Canjear ahora" }).count()) === 0, "already redeemed code cannot be redeemed again");
});

const PREV = prevMonth(1), NOW = thisMonth();
const poPrev = () => `po-${vendorSlug}-${PREV}`, poNow = () => `po-${vendorSlug}-${NOW}`;
const payoutRec = async (id) => (await db.from("partner_records").select("status, data").eq("kind", "payout").eq("id", id).maybeSingle()).data;

await step("payouts: hold → release → paid; current month cannot be paid", async () => {
  await patchCommerce("voucher", v.v1, { redeemedAt: `${PREV}-15T10:00:00.000Z` });
  await admin.goto(base + "/admin/pagos");
  const row = () => admin.locator(`tr[data-payout='${poPrev()}']`);
  ok((await row().count()) === 1, `payout ${PREV} listed (from the redeemed voucher)`);
  await withNote(row(), admin, "Retener", "Contracargo abierto en Stripe");
  let s = await payoutRec(poPrev());
  ok(s?.status === "retenido" && s.data.holdReason === "Contracargo abierto en Stripe" && s.data.heldBy, "payout row retenido with reason and who");
  await partner.goto(base + "/panel/pagos");
  ok((await partner.locator("[data-testid=held-payouts]").textContent()).includes("Contracargo abierto en Stripe"), "partner sees the hold reason");
  ok((await (await outboxItems(admin, `Liquidación ${PREV} retenida`)).filter({ hasText: EMAIL }).count()) === 1, "partner e-mailed about the hold");
  await admin.goto(base + "/admin/pagos");
  await withNote(row(), admin, "Liberar", "Resuelto");
  s = await payoutRec(poPrev());
  ok(s.status === "pendiente" && !s.data.holdReason && s.data.releasedAt, "released → pendiente");
  await admin.goto(base + "/admin/pagos");
  await row().getByRole("button", { name: "Marcar pagado" }).click();
  await admin.waitForTimeout(1500);
  s = await payoutRec(poPrev());
  ok(s.status === "pagado" && /^\d{4}-\d{2}-\d{2}$/.test(s.data.paidAt), "marked paid (paidAt)");
  await admin.goto(base + "/admin/pagos");
  await admin.locator(`tr[data-payout='${poNow()}']`).getByRole("button", { name: "Marcar pagado" }).click();
  await admin.waitForSelector(`text=El mes ${NOW} aún no ha terminado`);
  ok((await payoutRec(poNow()))?.status !== "pagado", "current month refused, nothing stored as pagado");
});

await step("CSV exports from the database", async () => {
  const r = await partner.request.get(base + "/panel/ventas/csv");
  const t = await r.text();
  ok(r.status() === 200 && t.charCodeAt(0) === 0xfeff && t.includes("pedido;codigo;cliente"), "partner sales CSV (BOM, ;)");
  ok(!t.includes(v.v3) && t.includes(`VP-••••-${v.v3.slice(-4)}`), "active code masked");
  ok(t.includes(v.v2), "redeemed code in full");
  const c = await (await partner.request.get(base + "/panel/ventas/csv?tipo=canjes")).text();
  ok(c.startsWith("﻿codigo;pedido") && c.includes(v.v1) && c.includes(v.v2), "redemptions CSV");
  const l = await (await partner.request.get(base + "/panel/pagos/csv?tipo=lineas")).text();
  ok(l.includes("periodo;codigo;pedido") && l.includes(PREV) && l.includes(v.v1), "payout lines CSV");
  const pl = await (await partner.request.get(base + "/panel/pagos/csv")).text();
  ok(pl.includes("periodo;bonos_canjeados") && pl.includes(PREV), "payouts CSV");
  const ap = await (await admin.request.get(base + "/admin/csv/pedidos")).text();
  ok(ap.charCodeAt(0) === 0xfeff && ap.includes(v.v1o) && ap.includes(v.v3o), "admin orders CSV has the orders");
  const apa = await (await admin.request.get(base + "/admin/csv/pagos")).text();
  ok(apa.split("\r\n").some((x) => x.startsWith(poPrev()) && x.includes("pagado")), "admin payouts CSV (paid)");
  const an = await (await admin.request.get(base + "/admin/csv/negocios")).text();
  ok(an.split("\r\n").some((x) => x.startsWith(vendorSlug) && x.includes(EMAIL) && x.includes("B76543214")), "admin partners CSV (owner e-mail, CIF)");
  ok((await partner.request.get(base + "/admin/csv/pedidos")).status() === 403, "partner blocked from admin CSV");
});

const REVIEW = `Muy buena experiencia ${N}, volveremos.`;
await step("review → moderation → vendor page", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/feedback?negocio=${vendorSlug}`);
  await p.getByRole("radio", { name: "4 de 5 estrellas" }).click();
  await p.fill("#fb-comment", REVIEW);
  await p.fill("#fb-name", "Pedro Test"); await p.fill("#fb-email", `pedro${N}@example.com`);
  await p.getByRole("button", { name: "Enviar opinión" }).click();
  await p.waitForSelector("text=¡Gracias por tu opinión!");
  let { data: f } = await db.from("partner_records").select("id, status, data").eq("kind", "feedback").eq("data->>vendorSlug", vendorSlug).maybeSingle();
  ok(f?.status === "nueva" && f.data.rating === 4, "feedback row (nueva, 4★)");
  await admin.goto(base + "/admin/opiniones");
  await admin.locator("div").filter({ hasText: REVIEW }).filter({ has: admin.getByRole("button", { name: "Publicar" }) }).last().getByRole("button", { name: "Publicar" }).click();
  await admin.waitForTimeout(1500);
  ({ data: f } = await db.from("partner_records").select("status").eq("id", f.id).single());
  ok(f.status === "publicada", "published in the database");
  await p.goto(`${base}/vendors/${vendorSlug}`);
  ok((await p.locator(`text=${REVIEW}`).count()) >= 1, "review on the vendor page");
  await partner.goto(base + "/panel/opiniones");
  ok((await partner.locator(`text=${REVIEW}`).count()) === 1 && (await partner.locator(`text=pedro${N}@example.com`).count()) === 0, "partner sees it, without the reviewer's e-mail");
  await p.context().close();
});

// Server actions write the row a moment after the click (slower on a loaded machine): poll instead of a fixed wait.
const offerStatusBecomes = async (id, want, ms = 15000) => {
  let st;
  for (const end = Date.now() + ms; Date.now() < end; await new Promise((r) => setTimeout(r, 300))) {
    st = (await db.from("offers").select("status").eq("id", id).single()).data?.status;
    if (st === want) break;
  }
  return st;
};

await step("pause → archive (404) → admin restore → reactivate", async () => {
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label='Pausar ${newTitle}']`).click();
  await partner.waitForTimeout(1500);
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label='Archivar ${newTitle}']`).click();
  await partner.getByRole("button", { name: "Archivar", exact: true }).click();
  ok((await offerStatusBecomes(offer.id, "archivada")) === "archivada", "offers row archivada");
  const pub = await (await b.newContext()).newPage();
  ok((await pub.goto(`${base}/producto/${offer.slug}`)).status() === 404, "archived product page → 404");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("tr").filter({ hasText: newTitle.slice(0, 30) }).getByRole("button", { name: "Restaurar" }).click();
  ok((await offerStatusBecomes(offer.id, "pausada")) === "pausada", "admin restore → pausada");
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label='Activar ${newTitle}']`).click();
  ok((await offerStatusBecomes(offer.id, "publicada")) === "publicada", "partner reactivates → publicada");
  ok((await pub.goto(`${base}/producto/${offer.slug}`)).status() === 200, "product page back (200)");
  await pub.context().close();
});

const exitRow = async () => (await db.from("partner_records").select("id, status, data").eq("kind", "exit").eq("data->>vendorSlug", vendorSlug).order("created_at", { ascending: false }).limit(1).maybeSingle()).data;
const vendorStatus = async () => (await db.from("vendors").select("status").eq("id", vendorId).single()).data.status;

await step("partner exit: baja with report", async () => {
  await partner.goto(base + "/panel/contrato");
  await partner.getByRole("button", { name: "Solicitar la baja" }).click();
  await partner.fill("#exit-reason", "Cerramos por temporada");
  await partner.locator("input[name=confirm]").check();
  await partner.getByRole("button", { name: "Confirmar la baja" }).click();
  await partner.waitForSelector("[data-testid=exit-status]");
  ok((await vendorStatus()) === "baja", "vendors.status baja");
  const { data: o } = await db.from("offers").select("status").eq("id", offer.id).single();
  ok(o.status === "pausada", "live offer paused in the database");
  const e = await exitRow();
  ok(e?.status === "baja" && e.data.requestedBy === "partner" && e.data.report.activeVouchers === 1 && e.data.pausedOffers.includes(offer.id), "exit row: baja, report (1 active voucher), paused offers");
  ok(e.data.report.pendingPayouts.some((p) => p.period === NOW), "report lists the open payout of this month");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.getByRole("link", { name: "Nueva oferta" }).count()) === 0, "no new offers in baja");
  ok((await (await outboxItems(admin, `Baja de negocio: ${COMPANY}`)).count()) === 1, "admin e-mailed with the report");
  ok((await (await outboxItems(admin, `Baja de ${COMPANY}`)).filter({ hasText: EMAIL }).count()) === 1, "partner e-mailed");
});

await step("exit: close blocked by pending payout, then closed, redeem still works, reactivated", async () => {
  await admin.goto(base + "/admin/negocios");
  const card = () => admin.locator("[data-testid=exit]").filter({ hasText: COMPANY });
  ok((await card().textContent()).includes("Bonos sin canjear"), "admin sees the exit report");
  await withNote(card(), admin, "Cerrar cuenta (liquidado)", "fin");
  ok((await exitRow()).status === "baja" && (await vendorStatus()) === "baja", "close refused while a payout is pending");
  // settle: move this month's redemption to an earlier month and pay it
  const P2 = prevMonth(2);
  await patchCommerce("voucher", v.v2, { redeemedAt: `${P2}-10T10:00:00.000Z` });
  await admin.goto(base + "/admin/pagos");
  await admin.locator(`tr[data-payout='po-${vendorSlug}-${P2}']`).getByRole("button", { name: "Marcar pagado" }).click();
  await admin.waitForTimeout(1500);
  await admin.goto(base + "/admin/negocios");
  await withNote(card(), admin, "Cerrar cuenta (liquidado)", "Todo liquidado");
  ok((await exitRow()).status === "cerrado" && (await vendorStatus()) === "cerrado", "closed: exit cerrado, vendors.status cerrado");
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', v.v3);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=Bono válido");
  await partner.getByRole("button", { name: "Canjear ahora" }).click();
  await partner.waitForSelector("text=/Ya canjeado/");
  ok((await voucherRow(v.v3)).status === "canjeado", "sold voucher still redeemable after closing");
  await admin.goto(base + "/admin/negocios");
  await withNote(card(), admin, "Reactivar", "Bienvenidos de nuevo");
  ok((await exitRow()).status === "reactivada" && (await vendorStatus()) === "activo", "reactivated: vendors.status activo");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.getByRole("link", { name: "Nueva oferta" }).count()) === 1, "partner can create offers again");
});

await step("admin starts an exit", async () => {
  await admin.goto(base + "/admin/negocios");
  const row = admin.locator("tr").filter({ hasText: COMPANY }).filter({ has: admin.getByRole("button", { name: "Dar de baja" }) });
  await withNote(row, admin, "Dar de baja", "Incumplimiento reiterado");
  const e = await exitRow();
  ok(e?.status === "baja" && e.data.requestedBy === "admin" && e.data.reason === "Incumplimiento reiterado" && (await vendorStatus()) === "baja", "admin-started exit stored");
});

await step("activity log", async () => {
  const { data } = await db.from("partner_records").select("status, data").eq("kind", "activity").ilike("data->>target", `%${N}%`);
  const acts = new Set((data ?? []).map((r) => r.status));
  for (const a of ["solicitud.comision", "solicitud.aprobar", "solicitud.rechazar", "solicitud.reenviar_enlace", "contrato.firmar", "oferta.publicar", "oferta.cambios_rechazar", "oferta.cambios_publicar", "oferta.archivar", "oferta.estado", "bono.canjear", "pago.retener", "pago.liberar", "pago.pagar", "opinion.moderar", "baja.solicitar", "baja.cerrar", "baja.reactivar"]) ok(acts.has(a), "activity row: " + a);
  await admin.goto(base + "/admin/actividad?accion=pago.retener");
  ok((await admin.locator("main").textContent()).includes(`${PREV} de ${COMPANY}`), "Admin › Actividad filtered by action shows the entry");
  await admin.goto(base + "/admin/actividad?desde=2000-01-01&hasta=2000-01-02");
  ok((await admin.locator("text=0 registros").count()) === 1, "date filter");
});

await step("cleanup", async () => {
  await cleanupVendor(vendorSlug, [EMAIL, STAFF, REJ_EMAIL]);
  await cleanupActivity(String(N));
  const { data: l1 } = await db.from("partner_records").select("id").eq("data->>email", EMAIL);
  const { data: l2 } = await db.from("partner_records").select("id").eq("data->>vendorSlug", vendorSlug ?? "-");
  const { data: vend } = await db.from("vendors").select("id").eq("name", COMPANY);
  ok(!l1?.length && !l2?.length && !vend?.length, "test partner removed");
});

await sleep(100);
await b.close();
