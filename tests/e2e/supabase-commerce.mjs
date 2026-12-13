// Database mode: customer area, document access, RLS, no-show, admin coupons, voucher expiry cron,
// against the Supabase TEST project (simulated payment, no Stripe keys).
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-commerce
// Asserts on commerce_records / profiles and on what the anon key may read (RLS). Cleans up after itself.
import { N, ok, step, db, b, base, sleep, anonClient, ensureUser, linkLogin, adminPage, hashedToken, outboxItems, buy, voucherRow, orderRow, patchCommerce, isPdf, deleteUsers, soldOf, restoreSold } from "./db-helpers.mjs";

const C1 = `cliente${N}@ejemplo-test.es`, C2 = `otro${N}@ejemplo-test.es`, PT = `socio-c${N}@ejemplo-test.es`, GB = `guest${N}@ejemplo-test.es`;
const CP = `ADM${N}`;
let admin, c1, c2, pt, offer, vendor, sold0;
const mine = { orders: [], vouchers: [] };
const track = (r) => { mine.orders.push(r.orderId); mine.vouchers.push(r.code); return r; };
let o1, oA, oB; // C1 logged in, guest with C1's e-mail, guest with another e-mail

await step("setup: accounts + offer from the database", async () => {
  ({ page: admin } = await adminPage());
  const { data } = await db.from("offers").select("id, slug, title, price, validity_days, vendors(id, slug, name, status)").eq("status", "publicada").gte("validity_days", 30).order("id");
  const row = data.find((x) => x.vendors?.status === "activo");
  offer = row; vendor = row.vendors;
  sold0 = await soldOf(offer.id);
  await ensureUser(C1, { name: `Cliente ${N}` });
  await ensureUser(C2, { name: `Otro ${N}` });
  await ensureUser(PT, { name: `Socio ${N}`, role: "colaborador", vendor_id: vendor.id });
  c1 = await linkLogin(C1); c2 = await linkLogin(C2); pt = await linkLogin(PT);
  ok(new URL(c1.url()).pathname === "/mi-cuenta" && new URL(pt.url()).pathname === "/panel", "customer → /mi-cuenta, partner → /panel");
});

await step("checkout: logged-in and guest orders in commerce_records", async () => {
  o1 = track(await buy(offer.slug, { name: `Cliente ${N}`, email: C1, page: c1 }));
  const ord = await orderRow(o1.orderId);
  const uid = (await db.auth.admin.listUsers({ perPage: 1000 })).data.users.find((u) => u.email === C1).id;
  ok(ord?.status === "pagado" && ord.data.customerId === uid && !!ord.data.accessKey, "order pagado, linked to the account (customerId)");
  ok(/^F\d{4}-\d{6}$/.test(ord.data.invoiceNumber ?? ""), `invoice number from the Postgres sequence (${ord.data.invoiceNumber})`);
  const v = await voucherRow(o1.code);
  ok(v?.status === "activo" && v.ref === o1.orderId && Number(v.data.offerId) === offer.id, "voucher row (activo, ref = order)");
  oA = track(await buy(offer.slug, { name: "Cliente Invitado", email: C1 }));
  oB = track(await buy(offer.slug, { name: "Otra Persona", email: GB }));
  ok((await orderRow(oB.orderId))?.data.customerId !== uid, "guest orders stored too");
  ok((await soldOf(offer.id)) === sold0 + 3, `offers.sold counts the 3 issued vouchers (${sold0} → ${sold0 + 3})`);
});

await step("/mi-cuenta: own vouchers and orders only", async () => {
  await c1.goto(base + "/mi-cuenta/bonos");
  let t = await c1.locator("main").textContent();
  ok(t.includes(o1.code) && t.includes(oA.code), "customer sees the account order and the guest order with the same e-mail");
  ok(!t.includes(oB.code), "not someone else's voucher");
  await c1.goto(base + "/mi-cuenta/pedidos");
  t = await c1.locator("main").textContent();
  ok(t.includes(o1.orderId) && t.includes(oA.orderId) && !t.includes(oB.orderId), "Mis pedidos: own orders only");
  await c2.goto(base + "/mi-cuenta/bonos");
  t = await c2.locator("main").textContent();
  ok(![o1.code, oA.code, oB.code].some((c) => t.includes(c)), "another customer sees none of them");
  await pt.goto(base + "/panel/ventas");
  ok((await pt.locator("main").textContent()).includes(o1.orderId), "the business sees the sale in Panel › Ventas");
  ok(!(await pt.content()).includes(o1.code), "the unredeemed code is not in the Panel › Ventas page source (" + o1.code + ")");
});

await step("RLS: what a customer's own Supabase session can read and write", async () => {
  const s = anonClient();
  const { error } = await s.auth.verifyOtp({ token_hash: await hashedToken(C1), type: "magiclink" });
  if (error) throw error;
  const uid = (await s.auth.getUser()).data.user.id;
  const cr = await s.from("commerce_records").select("id").limit(5);
  ok(!cr.error && cr.data.length === 0, "commerce_records: nothing (server-only)");
  const pr = await s.from("profiles").select("id, role");
  ok(!pr.error && pr.data.length === 1 && pr.data[0].id === uid, "profiles: only the own row");
  await s.from("profiles").update({ role: "admin" }).eq("id", uid);
  ok((await db.from("profiles").select("role").eq("id", uid).single()).data.role === "cliente", "cannot raise the own role");
  const nm = await s.from("profiles").update({ name: `Cliente ${N} bis` }).eq("id", uid).select("name");
  ok(!nm.error && nm.data?.[0]?.name === `Cliente ${N} bis`, "may edit the own name");
  for (const t of ["partner_records", "email_campaigns", "email_suppressions", "contact_messages"]) {
    const r = await s.from(t).select("*").limit(1);
    ok(!r.error && r.data.length === 0, `${t}: nothing`);
  }
  const anon = anonClient();
  const pub = await anon.from("offers").select("id").eq("id", offer.id);
  ok(pub.data?.length === 1, "anon reads published offers");
  const cr2 = await anon.from("commerce_records").select("id").limit(1);
  ok(!cr2.error && cr2.data.length === 0, "anon reads no commerce records");
});

await step("voucher PDF access rules", async () => {
  const href = await oB.page.getByRole("link", { name: "Descargar PDF" }).first().getAttribute("href");
  ok(href.includes("&t="), "confirmation page link is signed");
  const anon = await (await b.newContext()).newPage();
  ok(await isPdf(await anon.request.get(base + href)), "signed link → PDF without an account");
  ok(await isPdf(await anon.request.get(base + href.replace("lang=es", "lang=en"))), "EN voucher PDF");
  ok((await anon.request.get(`${base}/api/bonos/${oB.code}/pdf`)).status() === 403, "no token → 403");
  ok((await anon.request.get(`${base}/api/bonos/${oB.code}/pdf?t=${"A".repeat(32)}`)).status() === 403, "forged token → 403");
  ok((await c2.request.get(`${base}/api/bonos/${o1.code}/pdf`)).status() === 403, "another customer → 403");
  ok((await pt.request.get(`${base}/api/bonos/${o1.code}/pdf`)).status() === 403, "the business → 403");
  ok(await isPdf(await c1.request.get(`${base}/api/bonos/${o1.code}/pdf`)), "owner (session) → PDF");
  ok(await isPdf(await c1.request.get(`${base}/api/bonos/${oA.code}/pdf`)), "owner of the guest order with the same e-mail → PDF");
  ok(await isPdf(await admin.request.get(`${base}/api/bonos/${oB.code}/pdf`)), "admin → PDF");
  ok((await anon.request.get(`${base}/api/bonos/VP-XXXX-0000/pdf`)).status() === 404, "unknown code → 404");
  await anon.context().close();
});

await step("invoice PDF access rules", async () => {
  const anon = await (await b.newContext()).newPage();
  const inv = `${base}/api/facturas/${o1.orderId}/pdf`;
  ok(await isPdf(await c1.request.get(inv)), "owner → invoice PDF");
  ok(await isPdf(await c1.request.get(inv + "?lang=en")), "EN invoice PDF");
  ok((await c2.request.get(inv)).status() === 403 && (await pt.request.get(inv)).status() === 403 && (await anon.request.get(inv)).status() === 403, "other customer / business / anonymous → 403");
  ok(await isPdf(await admin.request.get(inv)), "admin → invoice PDF");
  const before = (await orderRow(o1.orderId)).data.invoiceNumber;
  await admin.request.get(inv);
  ok((await orderRow(o1.orderId)).data.invoiceNumber === before, "invoice number stays the same on every download");
  const PEND = `VP9${N}`;
  const now = new Date().toISOString();
  await db.from("commerce_records").insert({ kind: "order", id: PEND, status: "pendiente", data: { id: PEND, customerId: "guest", customerName: "Pendiente Test", email: C1, items: [{ offerId: offer.id, qty: 1, price: Number(offer.price) }], total: Number(offer.price), status: "pendiente", createdAt: now, source: "directo", accessKey: "x".repeat(24) } });
  mine.orders.push(PEND);
  ok((await admin.request.get(`${base}/api/facturas/${PEND}/pdf`)).status() === 409, "unpaid order → 409, no invoice");
  await anon.context().close();
});

await step("no-show → canjeado with reason, reference and who", async () => {
  await admin.goto(`${base}/admin/bonos?q=${oB.code}`);
  const row = admin.locator("tr", { hasText: oB.code });
  await row.getByRole("button", { name: "No-show" }).click();
  await row.locator("input[name=reference]").fill(`RES-${N}`);
  await row.getByRole("button", { name: "Marcar canjeado" }).click();
  await admin.waitForSelector(`text=/No-show · ref. RES-${N}/`);
  const v = await voucherRow(oB.code);
  ok(v.status === "canjeado" && v.data.redeemReason === "no-show" && v.data.redeemReference === `RES-${N}` && v.data.redeemedBy === "e2e-admin@vengapass.test" && !!v.data.redeemedAt, "voucher row: canjeado, no-show, reference, admin");
  await admin.goto(`${base}/admin/bonos?q=${oB.code}`);
  ok((await admin.locator("tr", { hasText: oB.code }).getByRole("button", { name: "No-show" }).count()) === 0, "no second no-show");
});

const couponRow = async () => (await db.from("commerce_records").select("id, status, data").eq("kind", "coupon").eq("ref", CP).maybeSingle()).data;
await step("admin coupon: create, edit, disable → checkout refuses it", async () => {
  await admin.goto(base + "/admin/cupones");
  await admin.fill("#cp-code", CP.toLowerCase());
  await admin.selectOption("#cp-kind", "percent");
  await admin.fill("#cp-value", "10");
  await admin.getByRole("button", { name: "Crear cupón" }).click();
  await admin.waitForSelector(`text=Cupón ${CP} creado.`);
  let c = await couponRow();
  ok(c?.status === "activo" && c.data.kind === "percent" && Number(c.data.value) === 10 && !c.data.vendor, "coupon row (10 %, platform-wide)");
  await admin.goto(base + "/admin/cupones");
  await admin.locator("tr", { hasText: CP }).getByRole("link", { name: "Editar" }).click();
  await admin.waitForSelector(`text=Editar cupón ${CP}`);
  await admin.fill("#cp-max", "5");
  await admin.getByRole("button", { name: "Guardar cambios" }).click();
  await admin.waitForSelector(`text=Cupón ${CP} guardado.`);
  ok(Number((await couponRow()).data.maxUses) === 5, "max uses saved");
  await admin.goto(base + "/admin/cupones");
  await admin.locator("tr", { hasText: CP }).getByRole("button", { name: "Desactivar" }).click();
  await admin.waitForSelector(`tr:has-text('${CP}') >> text=inactivo`);
  c = await couponRow();
  ok(c.status === "inactivo" && c.data.active === false, "disabled in the database");
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/producto/${offer.slug}`);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#coupon");
  await p.fill("#coupon", CP);
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector("text=Este cupón ya no está activo.");
  ok(true, "checkout refuses the disabled coupon");
  await p.context().close();
});

await step("expiry cron: secret, caducado, one reminder", async () => {
  const anon = await (await b.newContext()).newPage();
  const cron = (h) => anon.request.get(base + "/api/cron/expire-vouchers", h ? { headers: { Authorization: h } } : {});
  ok((await cron()).status() === 401 && (await cron("Bearer wrong")).status() === 401, "without / wrong CRON_SECRET → 401");
  const { data: before } = await db.from("commerce_records").select("id").eq("kind", "voucher");
  const had = new Set(before.map((x) => x.id));
  await patchCommerce("voucher", o1.code, { expiresAt: new Date(Date.now() - 86400000).toISOString() });
  await patchCommerce("voucher", oA.code, { expiresAt: new Date(Date.now() + 7 * 86400000).toISOString() });
  const r = await cron("Bearer testcron");
  const j = await r.json();
  ok(r.status() === 200 && j.ok && j.expired >= 1 && j.reminded >= 1, "cron runs: " + JSON.stringify({ expired: j.expired, reminded: j.reminded }));
  const v1 = await voucherRow(o1.code), vA = await voucherRow(oA.code);
  ok(v1.status === "caducado" && v1.data.status === "caducado", "past validity → caducado in the database");
  ok(vA.status === "activo" && !!vA.data.reminderSentAt, "reminder sent 14 days before expiry (reminderSentAt)");
  ok((await (await outboxItems(admin, "Tu bono caduca el")).filter({ hasText: C1 }).count()) === 1, "reminder e-mail to the buyer");
  await cron("Bearer testcron");
  ok((await voucherRow(oA.code)).data.reminderSentAt === vA.data.reminderSentAt, "reminder only once");
  ok((await (await outboxItems(admin, "Tu bono caduca el")).filter({ hasText: C1 }).count()) === 1, "no second reminder e-mail");
  await pt.goto(base + "/panel/canjear");
  await pt.fill('input[aria-label="Código del bono"]', o1.code);
  await pt.keyboard.press("Enter");
  await pt.waitForSelector("text=/caducado/i");
  ok((await pt.getByRole("button", { name: "Canjear ahora" }).count()) === 0, "expired voucher cannot be redeemed");
  // Only real vouchers: the demo seed (src/lib/data/ops.ts) must never be written into the database.
  const { data: after } = await db.from("commerce_records").select("id").eq("kind", "voucher");
  const added = after.map((x) => x.id).filter((id) => !had.has(id) && !mine.vouchers.includes(id));
  ok(added.length === 0, `cron wrote no demo-seed vouchers into the database (${added.length})`);
  if (added.length) await db.from("commerce_records").delete().eq("kind", "voucher").in("id", added);
  await anon.context().close();
});

await step("admin lists read the database", async () => {
  await admin.goto(`${base}/admin/pedidos?q=${o1.orderId}`);
  const row = admin.locator("tr", { hasText: o1.orderId });
  ok((await row.getByRole("link", { name: /^F\d{4}-\d{6}$/ }).count()) === 1, "Admin › Pedidos: order with its invoice number");
  await admin.goto(`${base}/admin/bonos?q=${o1.code}`);
  ok((await admin.locator("tr", { hasText: o1.code }).locator("text=caducado").count()) >= 1, "Admin › Bonos: expired voucher");
  await admin.goto(`${base}/admin/pedidos?q=VP10450`);
  ok((await admin.locator("tbody tr", { hasText: "VP10450" }).count()) === 0, "no demo-seed orders in database mode");
  ok((await admin.request.get(`${base}/api/bonos/VP-TEID-E189/pdf`)).status() === 404, "demo-seed voucher unknown in database mode");
  ok((await admin.goto(base + "/admin")).status() === 200 && (await pt.goto(base + "/panel")).status() === 200, "dashboards render with database data only");
});

await step("cleanup", async () => {
  await db.from("commerce_records").delete().eq("kind", "voucher").in("id", mine.vouchers);
  await db.from("commerce_records").delete().eq("kind", "order").in("id", mine.orders);
  await db.from("commerce_records").delete().eq("kind", "coupon").eq("ref", CP);
  await deleteUsers([C1, C2, PT]);
  if (sold0 !== undefined) await restoreSold(offer.id, sold0);
  const { data } = await db.from("commerce_records").select("id").in("id", [...mine.vouchers, ...mine.orders, CP]);
  ok(!data?.length, "test orders, vouchers, coupon and accounts removed");
});

await sleep(100);
await b.close();
