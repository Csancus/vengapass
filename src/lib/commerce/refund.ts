import "server-only";
import { logActivity, type Actor } from "@/lib/activity";
import type { Order, Voucher } from "@/lib/types";
import { sendRefundEmail } from "./emails";
import { refundCheckoutPayment, stripeEnabled, stripeKeySet } from "./stripe";
import { getOrder, rawVouchers, save, saveIf, withExpiry } from "./store";

/**
 * Admin refund of a whole paid order (Admin › Pedidos › Reembolsar).
 * Rule: only "pagado" orders whose vouchers are all still active: none redeemed (a redeemed voucher is owed to the
 * business in its monthly payout) and none expired (partner contract and expiry reminder: expired vouchers are not
 * refunded). Whole orders only, no partial refunds. Order and vouchers become "reembolsado"
 * (not redeemable, not in payouts: livePayouts counts only canjeado). Orders paid through Stripe are refunded
 * in Stripe first (full amount, idempotent per order); without Stripe the refund is only recorded.
 * Order of the steps: vouchers locked first (atomic, so a redemption racing with the refund loses or blocks it),
 * then the Stripe refund, then the order; any failure before the order is written restores the vouchers.
 */
export async function refundOrder(orderId: string, actor: Actor, reason: string): Promise<{ ok: true; order: Order; vouchers: Voucher[] } | { ok: false; error: string }> {
  const order = await getOrder(orderId);
  if (!order) return { ok: false, error: "Pedido no encontrado." };
  if (order.status !== "pagado") return { ok: false, error: `Solo se reembolsan pedidos pagados (este está ${order.status}).` };
  const vouchers = (await rawVouchers()).filter((v) => v.orderId === orderId);
  const redeemed = vouchers.filter((v) => v.status === "canjeado");
  if (redeemed.length) return { ok: false, error: `No se puede reembolsar: ${redeemed.map((v) => v.code).join(", ")} ya ${redeemed.length > 1 ? "están canjeados" : "está canjeado"} (se liquida al negocio).` };
  const expired = vouchers.filter((v) => withExpiry(v).status === "caducado");
  if (expired.length) return { ok: false, error: `No se puede reembolsar: ${expired.map((v) => v.code).join(", ")} ha caducado (las condiciones excluyen el reembolso de bonos caducados).` };
  if (order.stripeSessionId && !stripeKeySet) return { ok: false, error: "El pedido se pagó con Stripe, pero Stripe no está configurado: no se puede devolver el dinero." };

  const now = new Date().toISOString();
  const locked: Voucher[] = [];
  const restore = async () => {
    for (const v of locked) await save("voucher", v);
  };
  for (const v of vouchers.filter((x) => x.status !== "reembolsado")) {
    if (!(await saveIf("voucher", { ...v, status: "reembolsado", refundedAt: now }, ["activo"], v.status))) {
      await restore();
      return { ok: false, error: `El bono ${v.code} acaba de cambiar de estado (¿canjeado?). No se ha reembolsado nada.` };
    }
    locked.push(v);
  }

  let stripeRefundId: string | undefined;
  let paymentIntent: string | undefined;
  if (order.stripeSessionId) {
    try {
      ({ id: stripeRefundId, paymentIntent } = await refundCheckoutPayment(order.stripeSessionId, order.id));
    } catch (e) {
      await restore();
      return { ok: false, error: `Stripe no ha aceptado el reembolso: ${e instanceof Error ? e.message : "error"}. No se ha cambiado nada.` };
    }
  }

  const done: Order = { ...order, status: "reembolsado", refundedAt: now, refundedBy: actor.email, refundReason: reason || undefined, stripeRefundId, stripePaymentIntent: paymentIntent ?? order.stripePaymentIntent };
  if (!(await saveIf("order", done, ["pagado"], "pagado"))) {
    // Someone refunded it at the same moment: the Stripe refund is idempotent per order, so nothing was paid twice.
    if (!stripeRefundId) await restore();
    return { ok: false, error: "El pedido ya no está pagado (¿reembolsado a la vez?)." };
  }
  const refunded = vouchers.map((v) => ({ ...v, status: "reembolsado" as const, refundedAt: v.refundedAt ?? now }));
  await logActivity(actor, "pedido.reembolsar", `Pedido ${order.id} (${order.email})`, {
    importe: order.total, bonos: refunded.map((v) => v.code), stripe: stripeRefundId ?? (order.stripeSessionId ? "?" : "sin Stripe (solo registrado)"), motivo: reason || undefined,
  });
  await sendRefundEmail(done, refunded, !stripeEnabled);
  return { ok: true, order: done, vouchers: refunded };
}
