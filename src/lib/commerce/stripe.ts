import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Lang } from "@/lib/i18n/config";

// Stripe Checkout over the REST API (no SDK needed). Active only when both keys are set;
// otherwise the checkout keeps the simulated payment. Keys come from env vars only.
const KEY = process.env.STRIPE_SECRET_KEY ?? "";
const WH = process.env.STRIPE_WEBHOOK_SECRET ?? "";
export const stripeEnabled = !!(KEY && WH);
/** Refunds only need the secret key (an order paid through Stripe is refunded through Stripe). */
export const stripeKeySet = !!KEY;

function form(obj: Record<string, unknown>, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") form(v as Record<string, unknown>, key, out);
    else out.append(key, String(v));
  }
  return out;
}

async function api<T>(path: string, body: Record<string, unknown>, idem?: string): Promise<T> {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
      ...(idem ? { "Idempotency-Key": idem } : {}),
    },
    body: form(body),
    cache: "no-store",
  });
  const json = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) throw new Error(json.error?.message ?? `Stripe ${res.status}`);
  return json;
}

async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, { headers: { Authorization: `Bearer ${KEY}` }, cache: "no-store" });
  const json = (await res.json()) as T & { error?: { message?: string } };
  if (!res.ok) throw new Error(json.error?.message ?? `Stripe ${res.status}`);
  return json;
}

const cents = (n: number) => Math.round(n * 100);

/** Full refund of the payment behind a Checkout Session (idempotent per order: a retry never refunds twice). */
export async function refundCheckoutPayment(sessionId: string, orderId: string): Promise<{ id: string; paymentIntent: string }> {
  const s = await apiGet<{ payment_intent?: string | null }>(`checkout/sessions/${encodeURIComponent(sessionId)}`);
  if (!s.payment_intent) throw new Error("la sesión de pago no tiene un cobro");
  const r = await api<{ id: string }>("refunds", { payment_intent: s.payment_intent, reason: "requested_by_customer", metadata: { order_id: orderId } }, `refund-${orderId}`);
  return { id: r.id, paymentIntent: s.payment_intent };
}

export async function createCheckoutSession(o: {
  orderId: string;
  email: string;
  lang: Lang;
  lines: { name: string; unit: number; qty: number }[];
  discount: number;
  coupon?: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<{ id: string; url: string }> {
  let discounts: Record<string, unknown> | undefined;
  if (o.discount > 0) {
    const c = await api<{ id: string }>(
      "coupons",
      { amount_off: cents(o.discount), currency: "eur", duration: "once", max_redemptions: 1, name: (o.coupon ?? "Descuento").slice(0, 40) },
      `coupon-${o.orderId}`,
    );
    discounts = { 0: { coupon: c.id } };
  }
  const s = await api<{ id: string; url: string }>(
    "checkout/sessions",
    {
      mode: "payment",
      customer_email: o.email,
      client_reference_id: o.orderId,
      locale: o.lang,
      metadata: { order_id: o.orderId },
      payment_intent_data: { metadata: { order_id: o.orderId } },
      line_items: Object.fromEntries(
        o.lines.map((l, i) => [i, { quantity: l.qty, price_data: { currency: "eur", unit_amount: cents(l.unit), product_data: { name: l.name.slice(0, 250) } } }]),
      ),
      discounts,
      success_url: o.successUrl,
      cancel_url: o.cancelUrl,
      expires_at: Math.floor(Date.now() / 1000) + 1800, // Stripe minimum: unpaid orders hold stock for 30 min at most
    },
    `session-${o.orderId}`,
  );
  return { id: s.id, url: s.url };
}

/**
 * Real Stripe fee (in €) of a paid Checkout Session, from its charge's balance transaction.
 * Undefined when it is not available yet (then payouts use the contract's estimate).
 */
export async function sessionStripeFee(sessionId: string): Promise<number | undefined> {
  if (!KEY) return undefined;
  try {
    const res = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=payment_intent.latest_charge.balance_transaction`,
      { headers: { Authorization: `Bearer ${KEY}` }, cache: "no-store" },
    );
    if (!res.ok) return undefined;
    const s = (await res.json()) as { payment_intent?: { latest_charge?: { balance_transaction?: { fee?: number; currency?: string } | string } | string } | string };
    const pi = typeof s.payment_intent === "object" ? s.payment_intent : undefined;
    const ch = pi && typeof pi.latest_charge === "object" ? pi.latest_charge : undefined;
    const bt = ch && typeof ch.balance_transaction === "object" ? ch.balance_transaction : undefined;
    if (!bt || typeof bt.fee !== "number" || (bt.currency && bt.currency !== "eur")) return undefined;
    return Math.round(bt.fee) / 100;
  } catch {
    return undefined;
  }
}

export interface StripeEvent {
  id: string;
  type: string;
  data: { object: { id: string; client_reference_id?: string | null; payment_status?: string; metadata?: Record<string, string> } };
}

/** Verifies the Stripe-Signature header (HMAC-SHA256 of "t.payload", 5 minutes tolerance). */
export function verifyWebhook(payload: string, header: string | null, now = Date.now()): StripeEvent | null {
  if (!WH || !header) return null;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]).filter((p) => p.length === 2 && p[0] === "t"));
  const t = Number(parts.t);
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(now / 1000 - t) > 300) return null;
  const expected = Buffer.from(createHmac("sha256", WH).update(`${t}.${payload}`).digest("hex"));
  const ok = sigs.some((s) => {
    const b = Buffer.from(s);
    return b.length === expected.length && timingSafeEqual(b, expected);
  });
  if (!ok) return null;
  try {
    return JSON.parse(payload) as StripeEvent;
  } catch {
    return null;
  }
}
