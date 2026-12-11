import { failOrder, fulfillOrder } from "@/lib/commerce/orders";
import { findOrderBySession, getOrder, patchOrder } from "@/lib/commerce/store";
import { sessionStripeFee, stripeEnabled, verifyWebhook } from "@/lib/commerce/stripe";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

/**
 * Stripe webhook (Dashboard › Developers › Webhooks → /api/stripe/webhook):
 * checkout.session.completed / async_payment_succeeded → paid (vouchers + emails);
 * async_payment_failed / expired → fallido.
 */
export async function POST(req: Request) {
  if (!stripeEnabled) return new Response("Stripe not configured", { status: 404 });
  const payload = await req.text();
  const event = verifyWebhook(payload, req.headers.get("stripe-signature"));
  if (!event) return new Response("Bad signature", { status: 400 });
  const s = event.data.object;
  const orderId = s.metadata?.order_id || s.client_reference_id || "";
  const order = (orderId && (await getOrder(orderId))) || (await findOrderBySession(s.id));
  if (!order) return Response.json({ received: true, ignored: "unknown order" });
  switch (event.type) {
    case "checkout.session.completed":
      if (s.payment_status === "paid" || s.payment_status === "no_payment_required") {
        await recordFee(order, s.id);
        await fulfillOrder(order.id);
      }
      break;
    case "checkout.session.async_payment_succeeded":
      await recordFee(order, s.id);
      await fulfillOrder(order.id);
      break;
    case "checkout.session.async_payment_failed":
    case "checkout.session.expired":
      await failOrder(order.id);
      break;
  }
  return Response.json({ received: true });
}

/** Stores the real Stripe fee on the order: payouts deduct it before the commission split (contract clause 5). */
async function recordFee(order: Order, sessionId: string) {
  if (order.stripeFee != null) return;
  const fee = await sessionStripeFee(sessionId);
  // Payload-only write: a full save of this (possibly stale) copy would reset the row status and break the
  // fulfilment claim of a concurrent delivery of the same event, issuing the vouchers twice.
  if (fee != null) await patchOrder(order.id, { stripeFee: fee });
}
