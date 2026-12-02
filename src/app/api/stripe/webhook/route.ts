import { failOrder, fulfillOrder } from "@/lib/commerce/orders";
import { findOrderBySession, getOrder } from "@/lib/commerce/store";
import { stripeEnabled, verifyWebhook } from "@/lib/commerce/stripe";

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
      if (s.payment_status === "paid" || s.payment_status === "no_payment_required") await fulfillOrder(order.id);
      break;
    case "checkout.session.async_payment_succeeded":
      await fulfillOrder(order.id);
      break;
    case "checkout.session.async_payment_failed":
    case "checkout.session.expired":
      await failOrder(order.id);
      break;
  }
  return Response.json({ received: true });
}
