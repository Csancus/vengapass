import "server-only";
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
import { allVouchers, claimOrder, findCouponByCode, getOrder, getVoucher, incrementCouponUse, newKey, nextInvoiceNumber, releaseOrder, save, vouchersOfOrder } from "./store";

const DAY = 86400000;

/** Contract clause 3.2: max. 3 months from purchase, or the offer's own validity if shorter. */
export function voucherExpiry(purchasedAt: Date, validityDays: number) {
  const threeMonths = new Date(purchasedAt);
  threeMonths.setUTCMonth(threeMonths.getUTCMonth() + 3);
  const offer = new Date(purchasedAt.getTime() + Math.max(1, validityDays || 90) * DAY);
  return new Date(Math.min(threeMonths.getTime(), offer.getTime()));
}

async function newOrderId() {
  for (let i = 0; i < 20; i++) {
    const id = `VP${Math.floor(20000 + Math.random() * 79999)}`;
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
  order.items.forEach((item, idx) => {
    const offer = getOfferById(item.offerId);
    const expires = voucherExpiry(now, offer?.validityDays ?? 90);
    for (let u = 0; u < item.qty; u++) {
      let code = makeCode();
      while (taken.has(code)) code = makeCode();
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
  for (const v of issued) await save("voucher", v);
  const paid: Order = { ...order, status: "pagado", paidAt: now.toISOString(), failedAt: undefined, invoiceNumber: order.invoiceNumber ?? (await nextInvoiceNumber(now)) };
  await save("order", paid);
  if (coupon) await incrementCouponUse(coupon.id);
  for (const item of order.items) await countSold(item.offerId, item.qty);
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

export async function failOrder(orderId: string) {
  const order = await getOrder(orderId);
  if (!order || order.status !== "pendiente") return order;
  return save("order", { ...order, status: "fallido", failedAt: new Date().toISOString() });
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
