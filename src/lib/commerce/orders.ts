import "server-only";
import { randomInt } from "node:crypto";
import { offers } from "@/lib/data/catalog";
import { makeCode } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import { getOfferById, getVendor } from "@/lib/queries";
import type { Lang } from "@/lib/i18n/config";
import type { Order, Voucher } from "@/lib/types";
import { voucherPdfPath } from "./access";
import { sendSaleNotifications, sendVoucherEmail } from "./emails";
import { round2, unitPaid, type Priced } from "./pricing";
import { stripeEnabled } from "./stripe";
import { allVouchers, claimOrder, findCouponByCode, getOrder, getVoucher, incrementCouponUse, newKey, nextInvoiceNumber, releaseCouponUse, releaseOrder, reserveCouponUse, save, saveIf, vouchersOfOrder } from "./store";

const DAY = 86400000;

/** Contract clause 3.2: max. 3 months from purchase, or the offer's own validity if shorter. */
export function voucherExpiry(purchasedAt: Date, validityDays: number) {
  const threeMonths = new Date(purchasedAt);
  threeMonths.setUTCMonth(threeMonths.getUTCMonth() + 3);
  const offer = new Date(purchasedAt.getTime() + Math.max(1, validityDays || 90) * DAY);
  return new Date(Math.min(threeMonths.getTime(), offer.getTime()));
}

/** Uniform [0, 1) from the CSPRNG, for voucher codes. */
const cryptoRand = () => randomInt(0, 2 ** 32) / 2 ** 32;

async function newOrderId() {
  for (let i = 0; i < 20; i++) {
    const id = `VP${randomInt(20000, 100000)}`;
    if (!(await getOrder(id))) return id;
  }
  return `VP${Date.now().toString().slice(-7)}`;
}

export interface NewOrderInput {
  name: string;
  email: string;
  phone?: string;
  nif?: string;
  gift?: boolean;
  giftName?: string;
  giftMessage?: string;
  marketing?: boolean;
  lang: Lang;
  customerId?: string;
  /** Set when reserveForCart() succeeded for this cart. */
  reserved?: boolean;
}

/** Creates the order as "pendiente" with prices computed on the server. */
export async function createOrder(priced: Priced, input: NewOrderInput): Promise<Order> {
  const order: Order = {
    id: await newOrderId(),
    customerId: input.customerId ?? `guest:${input.email.toLowerCase()}`,
    customerName: input.name,
    email: input.email.toLowerCase(),
    items: priced.lines.map((l) => ({ offerId: l.offer.id, qty: l.qty, price: l.price })),
    subtotal: priced.subtotal,
    discount: priced.discount || undefined,
    coupon: priced.coupon?.code,
    total: priced.total,
    status: "pendiente",
    createdAt: new Date().toISOString(),
    stockReserved: input.reserved || undefined,
    couponReserved: (input.reserved && !!priced.coupon) || undefined,
    source: "directo",
    accessKey: newKey(),
    lang: input.lang,
    phone: input.phone || undefined,
    nif: input.nif || undefined,
    gift: input.gift || undefined,
    giftName: input.gift ? input.giftName || undefined : undefined,
    giftMessage: input.gift ? input.giftMessage || undefined : undefined,
    marketing: input.marketing || undefined,
  };
  return save("order", order);
}

/**
 * Payment confirmed (Stripe webhook, or right away in the simulated checkout):
 * issues the vouchers, numbers the invoice, counts the coupon use, emails buyer and partners.
 * Idempotent and safe under concurrent calls (Stripe retries, completed + async_payment_succeeded):
 * only the caller that claims the order issues vouchers; the others return what exists.
 */
export async function fulfillOrder(orderId: string): Promise<{ order: Order; vouchers: Voucher[] } | null> {
  const first = await getOrder(orderId);
  if (!first) return null;
  if (first.status === "pagado" || first.status === "reembolsado") return { order: first, vouchers: await vouchersOfOrder(orderId) };
  if (!(await claimOrder(orderId))) {
    const cur = (await getOrder(orderId)) ?? first;
    return { order: cur, vouchers: await vouchersOfOrder(orderId) };
  }
  let done = false;
  try {
    // Re-read after the claim: another caller may have finished in between.
    const order = (await getOrder(orderId)) ?? first;
    if (order.status === "pagado" || order.status === "reembolsado") {
      done = true;
      return { order, vouchers: await vouchersOfOrder(orderId) };
    }
    const result = await issue(order);
    done = true;
    return result;
  } finally {
    await releaseOrder(orderId, done ? undefined : first.status);
  }
}

async function issue(order: Order): Promise<{ order: Order; vouchers: Voucher[] }> {
  const now = new Date();
  const holder = (order.gift && order.giftName) || order.customerName;
  // A previous run that failed after saving vouchers but before marking the order paid: reuse them, never issue twice.
  const earlier = await vouchersOfOrder(order.id);
  const issued: Voucher[] = [];
  const taken = new Set((await allVouchers()).map((v) => v.code));
  // Re-derive each line's coupon share from the stored totals (same split as at checkout).
  const lineTotals = order.items.map((i) => round2(i.price * i.qty));
  const sub = round2(lineTotals.reduce((s, x) => s + x, 0));
  const disc = order.discount ?? 0;
  const coupon = order.coupon ? await findCouponByCode(order.coupon) : undefined;
  const eligibleIdx = order.items.map((i, idx) => ({ i, idx })).filter(({ i }) => {
    const o = getOfferById(i.offerId);
    return !coupon || !o || ((!coupon.vendor || coupon.vendor === o.vendor) && (!coupon.category || coupon.category === o.category));
  });
  const eligibleSum = round2(eligibleIdx.reduce((s, { idx }) => s + lineTotals[idx], 0)) || sub;
  let left = disc;
  const lineDisc = order.items.map(() => 0);
  eligibleIdx.forEach(({ idx }, n) => {
    lineDisc[idx] = n === eligibleIdx.length - 1 ? round2(left) : round2((disc * lineTotals[idx]) / eligibleSum);
    left = round2(left - lineDisc[idx]);
  });
  if (!earlier.length) order.items.forEach((item, idx) => {
    const offer = getOfferById(item.offerId);
    const expires = voucherExpiry(now, offer?.validityDays ?? 90);
    for (let u = 0; u < item.qty; u++) {
      let code = makeCode(cryptoRand);
      while (taken.has(code)) code = makeCode(cryptoRand);
      taken.add(code);
      issued.push({
        code,
        orderId: order.id,
        offerId: item.offerId,
        customerId: order.customerId,
        holder,
        status: "activo",
        purchasedAt: now.toISOString(),
        expiresAt: expires.toISOString(),
        gift: order.gift || undefined,
        paid: unitPaid({ total: lineTotals[idx], discount: lineDisc[idx], qty: item.qty }, u),
      });
    }
  });
  if (earlier.length) issued.push(...earlier);
  else for (const v of issued) await save("voucher", v);
  const paid: Order = { ...order, status: "pagado", paidAt: now.toISOString(), failedAt: undefined, invoiceNumber: order.invoiceNumber ?? (await nextInvoiceNumber(now)) };
  await save("order", paid);
  // Reserved at checkout (current orders) → already counted; older orders count here.
  if (coupon && !order.couponReserved) await incrementCouponUse(coupon.id);
  if (!order.stockReserved) for (const item of order.items) await countSold(item.offerId, item.qty);
  // Simulated payments never email real people: they only land in the preview outbox.
  const previewOnly = !stripeEnabled;
  await sendVoucherEmail(paid, issued, previewOnly);
  await sendSaleNotifications(paid, issued, previewOnly);
  return { order: paid, vouchers: issued };
}

/**
 * offers.sold += n for issued vouchers: atomic in Postgres (increment_offer_sold) in database mode, plus the
 * in-memory catalogue (the 60 s catalogue reload reads the same value). Never breaks the fulfilment.
 */
async function countSold(offerId: number, n: number) {
  const o = offers.find((x) => x.id === offerId);
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const { data, error } = await createAdminClient().rpc("increment_offer_sold", { p_id: offerId, p_n: n });
      if (error) throw new Error(error.message);
      if (o && data != null) o.sold = Number(data);
      return;
    } catch (e) {
      console.error("[orders] sold counter not updated in the database:", e);
    }
  }
  if (o) o.sold += n;
}

/** Payment failed / session expired: marks the order failed once and gives back its reserved stock and coupon use. */
export async function failOrder(orderId: string) {
  const order = await getOrder(orderId);
  if (!order || order.status !== "pendiente") return order;
  const failed: Order = { ...order, status: "fallido", failedAt: new Date().toISOString(), stockReserved: undefined, couponReserved: undefined };
  if (!(await saveIf("order", failed, ["pendiente"]))) return getOrder(orderId);
  await releaseReservation(order);
  return failed;
}

/**
 * Reserves the cart's stock and the coupon use before the order exists (atomic in Postgres, so concurrent
 * buyers can't oversell a limited offer or reuse a single-use coupon). All or nothing.
 */
export async function reserveForCart(items: { offerId: number; qty: number }[], couponCode?: string): Promise<"ok" | "stock" | "coupon"> {
  const done: { offerId: number; qty: number }[] = [];
  for (const i of items) {
    if (!(await reserveStock(i.offerId, i.qty))) {
      for (const d of done) await releaseStock(d.offerId, d.qty);
      return "stock";
    }
    done.push(i);
  }
  const coupon = couponCode ? await findCouponByCode(couponCode) : undefined;
  if (coupon && !(await reserveCouponUse(coupon.id))) {
    for (const d of done) await releaseStock(d.offerId, d.qty);
    return "coupon";
  }
  return "ok";
}

/** Gives back what reserveForCart took (order never paid). */
export async function releaseReservation(o: { items: { offerId: number; qty: number }[]; coupon?: string; stockReserved?: boolean; couponReserved?: boolean }) {
  if (o.stockReserved) for (const i of o.items) await releaseStock(i.offerId, i.qty);
  if (o.couponReserved && o.coupon) {
    const c = await findCouponByCode(o.coupon);
    if (c) await releaseCouponUse(c.id);
  }
}

const dbCounters = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

async function reserveStock(offerId: number, n: number): Promise<boolean> {
  const o = offers.find((x) => x.id === offerId);
  if (dbCounters()) {
    const { data, error } = await createAdminClient().rpc("reserve_offer_stock", { p_id: offerId, p_n: n });
    if (!error) {
      if (data === true && o) o.sold += n;
      return data === true;
    }
    if (error.code !== "PGRST202") throw new Error(error.message);
  }
  if (o && o.stock != null && o.sold + n > o.stock) return false;
  if (o) o.sold += n;
  return true;
}

async function releaseStock(offerId: number, n: number) {
  const o = offers.find((x) => x.id === offerId);
  if (dbCounters()) {
    const { error } = await createAdminClient().rpc("release_offer_stock", { p_id: offerId, p_n: n });
    if (error && error.code !== "PGRST202") console.error("[orders] stock not released:", error.message);
  }
  if (o) o.sold = Math.max(0, o.sold - n);
}

/** Voucher data for the browser (confirmation page, localStorage copy for guests). */
export function voucherView(v: Voucher, lang: Lang, signed: boolean) {
  const o = getOfferById(v.offerId, lang);
  return {
    code: v.code,
    orderId: v.orderId,
    offerId: v.offerId,
    title: o?.shortTitle ?? "",
    vendor: (o && getVendor(o.vendor, lang)?.name) || "",
    image: o?.images[0] ?? "",
    price: v.paid ?? o?.price ?? 0,
    holder: v.holder,
    gift: !!v.gift,
    purchasedAt: v.purchasedAt,
    expiresAt: v.expiresAt,
    status: v.status,
    pdfUrl: voucherPdfPath(v.code, lang, signed),
  };
}

export { getVoucher };
