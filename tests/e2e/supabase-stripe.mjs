// Database mode + Stripe webhook (fake keys: the checkout session cannot open, the webhook is signed locally).
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-stripe stripe
// Failed session → fallido order row; signed webhook → paid, voucher rows, invoice number; idempotent, also
// for two concurrent deliveries (claimOrder); expired event does not un-pay. Cleans up after itself.
import { createHmac } from "node:crypto";
import { N, ok, step, db, b, base, sleep, adminPage, outboxItems, orderRow, patchCommerce, soldOf, restoreSold } from "./db-helpers.mjs";

const WH = "whsec_test123";
let admin, offer, sold0;
const orders = [];

const send = (type, oid, sigOverride) => {
  const payload = JSON.stringify({ id: "evt_" + Date.now() + Math.random(), type, data: { object: { id: `cs_test_${N}`, client_reference_id: oid, payment_status: "paid", metadata: { order_id: oid } } } });
  const t = Math.floor(Date.now() / 1000);
  const sig = sigOverride ?? `t=${t},v1=${createHmac("sha256", WH).update(`${t}.${payload}`).digest("hex")}`;
  return admin.request.post(base + "/api/stripe/webhook", { data: payload, headers: { "stripe-signature": sig, "content-type": "application/json" } });
};
const vouchersOf = async (oid) => (await db.from("commerce_records").select("id, status, data").eq("kind", "voucher").eq("ref", oid)).data ?? [];

/** Checkout with the fake Stripe key: the session fails, the order stays as fallido. Returns its id. */
async function failedCheckout(email) {
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/producto/${offer.slug}`);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#name");
  await p.fill("#name", "Paula Stripe"); await p.fill("#email", email);
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForSelector("text=No se ha podido abrir el pago. Inténtalo de nuevo.", { timeout: 20000 });
  const stays = p.url().includes("/finalizar-pedido");
  await p.context().close();
  const { data } = await db.from("commerce_records").select("id, status, data").eq("kind", "order").eq("data->>email", email);
  orders.push(...data.map((x) => x.id));
  return { stays, rows: data };
}

await step("setup", async () => {
  ({ page: admin } = await adminPage());
  const { data } = await db.from("offers").select("id, slug, vendors(status)").eq("status", "publicada").order("id");
  offer = data.find((x) => x.vendors?.status === "activo");
  ok(!!offer, `offer ${offer?.slug}`);
  sold0 = await soldOf(offer.id);
});

let oid;
await step("Stripe session failure → fallido order row", async () => {
  const r = await failedCheckout(`paula${N}@example.com`);
  ok(r.stays, "error shown, stays on the checkout");
  ok(r.rows.length === 1 && r.rows[0].status === "fallido" && r.rows[0].data.status === "fallido", "order row fallido");
  oid = r.rows[0]?.id;
  ok((await admin.request.get(`${base}/api/facturas/${oid}/pdf`)).status() === 409, "no invoice for the failed order (409)");
});

await step("webhook: bad signature refused, signed event pays the order", async () => {
  ok((await send("checkout.session.completed", oid, "t=1,v1=deadbeef")).status() === 400, "bad signature → 400");
  ok((await orderRow(oid)).status === "fallido", "order untouched");
  const r = await send("checkout.session.completed", oid);
  ok(r.status() === 200, "signed checkout.session.completed → 200");
  const o = await orderRow(oid);
  ok(o.status === "pagado" && o.data.status === "pagado" && !!o.data.paidAt && /^F\d{4}-\d{6}$/.test(o.data.invoiceNumber ?? ""), `order row pagado with invoice ${o.data.invoiceNumber}`);
  const vs = await vouchersOf(oid);
  ok(vs.length === 1 && vs[0].status === "activo" && Number(vs[0].data.offerId) === offer.id, "voucher row issued");
  ok((await (await outboxItems(admin, `Tu código VENGA!PASS · pedido ${oid}`)).count()) === 1, "voucher e-mail");
  ok((await soldOf(offer.id)) === sold0 + 1, "offers.sold +1 for the voucher issued by the webhook");
});

await step("webhook: replay and expired event", async () => {
  await send("checkout.session.completed", oid);
  ok((await vouchersOf(oid)).length === 1, "replayed event: still one voucher");
  await send("checkout.session.expired", oid);
  ok((await orderRow(oid)).status === "pagado", "expired event does not un-pay a paid order");
});

await step("webhook: two concurrent deliveries issue one voucher", async () => {
  const r = await failedCheckout(`doble${N}@example.com`);
  const id = r.rows[0].id;
  const [a, c] = await Promise.all([send("checkout.session.completed", id), send("checkout.session.completed", id)]);
  ok(a.status() === 200 && c.status() === 200, "both deliveries acknowledged");
  await sleep(1000);
  ok((await vouchersOf(id)).length === 1 && (await orderRow(id)).status === "pagado", "exactly one voucher, order pagado");
  ok((await soldOf(offer.id)) === sold0 + 2, "offers.sold counted once for the two deliveries");
});

await step("refund of a Stripe-paid order goes to Stripe first (fake key: refused, nothing changed)", async () => {
  await patchCommerce("order", oid, { stripeSessionId: `cs_test_${N}` });
  await admin.goto(`${base}/admin/pedidos?q=${oid}`);
  const row = admin.locator("tr", { hasText: oid });
  await row.getByRole("button", { name: "Reembolsar" }).click();
  await row.locator("textarea").fill("Prueba Stripe");
  await row.getByRole("button", { name: "Confirmar" }).click();
  await admin.waitForSelector("text=/Stripe no ha aceptado el reembolso/", { timeout: 20000 });
  const vs = await vouchersOf(oid);
  ok((await orderRow(oid)).status === "pagado" && vs.length === 1 && vs[0].status === "activo", "Stripe error: order stays pagado, voucher back to activo");
});

await step("webhook: payment failure keeps a pending order failed", async () => {
  const r = await failedCheckout(`fallo${N}@example.com`);
  const id = r.rows[0].id;
  await send("checkout.session.async_payment_failed", id);
  ok((await orderRow(id)).status === "fallido" && (await vouchersOf(id)).length === 0, "async_payment_failed: fallido, no voucher");
});

await step("cleanup", async () => {
  for (const id of orders) {
    await db.from("commerce_records").delete().eq("kind", "voucher").eq("ref", id);
    await db.from("commerce_records").delete().eq("kind", "order").eq("id", id);
  }
  if (sold0 !== undefined) await restoreSold(offer.id, sold0);
  const { data } = await db.from("commerce_records").select("id").in("id", orders);
  ok(!data?.length, "test orders and vouchers removed");
});

await b.close();
