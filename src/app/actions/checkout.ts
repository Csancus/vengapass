"use server";

import { timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { getUser } from "@/lib/auth";
import { canSeeOrder } from "@/lib/commerce/access";
import { createOrder, failOrder, fulfillOrder, releaseReservation, reserveForCart, voucherView } from "@/lib/commerce/orders";
import { priceCart, type CouponError } from "@/lib/commerce/pricing";
import { createCheckoutSession, stripeEnabled } from "@/lib/commerce/stripe";
import { getOrder, save, vouchersOfOrder } from "@/lib/commerce/store";
import { isLang, type Lang } from "@/lib/i18n/config";
import { productionDeploy, supabaseEnabled } from "@/lib/supabase/server";
import { lp } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";

type Item = { offerId: number; qty: number };
const hits = new Map<string, number[]>();
async function limited(bucket: string, max: number) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const k = `${bucket}:${ip}`;
  const now = Date.now();
  const list = (hits.get(k) ?? []).filter((t) => now - t < 10 * 60_000);
  if (list.length >= max) return true;
  hits.set(k, [...list, now]);
  return false;
}

export type QuoteResult = { ok: true; code: string; subtotal: number; discount: number; total: number } | { ok: false; error: CouponError | "invalid" | "rate"; minAmount?: number };

/** Checks a coupon code against the cart (server-side) and returns the discount. */
export async function quoteCoupon(code: string, items: Item[]): Promise<QuoteResult> {
  if (await limited("coupon", 40)) return { ok: false, error: "rate" };
  const c = String(code ?? "").trim().toUpperCase().slice(0, 40);
  if (!c) return { ok: false, error: "not_found" };
  const p = await priceCart(items, c);
  if (!p) return { ok: false, error: "invalid" };
  if (p.couponError) return { ok: false, error: p.couponError, minAmount: p.minAmount };
  return { ok: true, code: c, subtotal: p.subtotal, discount: p.discount, total: p.total };
}

export interface PlaceOrderInput {
  lang: Lang;
  items: Item[];
  coupon?: string;
  name: string;
  email: string;
  phone?: string;
  nif?: string;
  gift?: boolean;
  giftName?: string;
  giftMessage?: string;
  marketing?: boolean;
  terms: boolean;
}

export type PlaceOrderResult =
  | { ok: true; redirect: string; orderId: string; key: string; vouchers?: ReturnType<typeof voucherView>[] }
  | { ok: false; error: "invalid" | "rate" | "coupon" | "payment" | "soldout"; couponError?: CouponError };

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

/**
 * Creates the order from the cart, priced on the server. With Stripe keys: returns the Stripe Checkout URL
 * (the webhook issues the vouchers). Without: simulated payment, vouchers issued right away.
 */
export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  if (await limited("order", 20)) return { ok: false, error: "rate" };
  const lang: Lang = isLang(input?.lang) ? input.lang : "es";
  const name = str(input.name, 120);
  const email = str(input.email, 200).toLowerCase();
  if (!input.terms || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "invalid" };
  const priced = await priceCart(input.items, str(input.coupon, 40));
  if (!priced) return { ok: false, error: "invalid" };
  if (priced.couponError) return { ok: false, error: "coupon", couponError: priced.couponError };
  // Limited offers and coupons with a use limit: reserve now, atomically; released if the payment fails.
  const cart = priced.lines.map((l) => ({ offerId: l.offer.id, qty: l.qty }));
  const held = await reserveForCart(cart, priced.coupon?.code);
  if (held === "stock") return { ok: false, error: "soldout" };
  if (held === "coupon") return { ok: false, error: "coupon", couponError: "used_up" };
  const user = await getUser();
  let order;
  try {
    order = await createOrder(priced, {
    reserved: true,
    lang,
    name,
    email,
    phone: str(input.phone, 40),
    nif: str(input.nif, 30),
    gift: !!input.gift,
    giftName: str(input.giftName, 120),
    giftMessage: str(input.giftMessage, 200),
    marketing: !!input.marketing,
    customerId: user?.id,
    });
  } catch (e) {
    await releaseReservation({ items: cart, coupon: priced.coupon?.code, stockReserved: true, couponReserved: !!priced.coupon });
    throw e;
  }
  const confirm = `${lp(lang, "/pedido-confirmado")}?pedido=${order.id}&k=${order.accessKey}`;

  if (stripeEnabled && priced.total > 0) {
    // Back to the host the buyer is on (preview deployments too); the configured site URL as fallback.
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host");
    const origin = host ? `${h.get("x-forwarded-proto") ?? "https"}://${host}` : SITE.url;
    try {
      const s = await createCheckoutSession({
        orderId: order.id,
        email,
        lang,
        lines: priced.lines.map((l) => ({ name: l.offer.title, unit: l.price, qty: l.qty })),
        discount: priced.discount,
        coupon: priced.coupon?.code,
        successUrl: `${origin}${confirm}`,
        cancelUrl: `${origin}${lp(lang, "/finalizar-pedido")}?cancelado=1`,
      });
      await save("order", { ...order, stripeSessionId: s.id });
      return { ok: true, redirect: s.url, orderId: order.id, key: order.accessKey! };
    } catch (e) {
      console.error("stripe checkout", e);
      await failOrder(order.id);
      return { ok: false, error: "payment" };
    }
  }

  // Simulated payment: only in the in-memory preview or when explicitly allowed (tests). With a real database and
  // no Stripe keys the checkout fails closed: real vouchers are never issued without a payment. A 100 % coupon
  // (total 0) needs no payment.
  if (priced.total > 0 && !simulatedPaymentAllowed()) {
    await failOrder(order.id);
    return { ok: false, error: "payment" };
  }
  const done = await fulfillOrder(order.id);
  if (!done) return { ok: false, error: "invalid" };
  return { ok: true, redirect: confirm, orderId: order.id, key: order.accessKey!, vouchers: done.vouchers.map((v) => voucherView(v, lang, true)) };
}

/** Confirmation page data: order status + vouchers, for the buyer (access key from the URL) or the owner. */
export async function orderConfirmation(orderId: string, key: string, langIn: string) {
  const lang: Lang = isLang(langIn) ? langIn : "es";
  const order = await getOrder(str(orderId, 20));
  if (!order) return null;
  const okKey = !!order.accessKey && typeof key === "string" && key.length === order.accessKey.length && timingSafeEqual(Buffer.from(key), Buffer.from(order.accessKey));
  if (!okKey && !canSeeOrder(order, await getUser())) return null;
  const vouchers = order.status === "pagado" ? (await vouchersOfOrder(order.id)).map((v) => voucherView(v, lang, true)) : [];
  return { status: order.status, email: order.email, vouchers };
}

function simulatedPaymentAllowed() {
  if (productionDeploy) return false; // production takes real payments only
  if (process.env.ALLOW_SIMULATED_PAYMENT === "1") return true;
  return !(supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
