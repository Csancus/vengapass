import "server-only";
import { getVendor, getOfferById, onSale } from "@/lib/queries";
import type { Coupon, Offer } from "@/lib/types";
import { findCouponByCode } from "./store";

export const round2 = (n: number) => Math.round(n * 100) / 100;

export type CouponError = "not_found" | "inactive" | "not_started" | "expired" | "used_up" | "not_applicable" | "min_amount";

export interface PricedLine {
  offer: Offer;
  qty: number;
  price: number; // unit price from the catalog (never from the browser)
  total: number;
  discount: number; // this line's share of the coupon discount
}

export interface Priced {
  lines: PricedLine[];
  subtotal: number;
  discount: number;
  total: number;
  coupon?: Coupon;
  couponError?: CouponError;
  minAmount?: number;
}

const today = () => new Date().toISOString().slice(0, 10);

export function couponAppliesTo(c: Coupon, o: Offer) {
  return (!c.vendor || c.vendor === o.vendor) && (!c.category || c.category === o.category);
}

/** Validates a coupon against cart lines. Returns the discount or why it does not apply. */
export function evaluateCoupon(c: Coupon | undefined, lines: { offer: Offer; total: number }[]): { discount: number; error?: CouponError; eligible: number } {
  if (!c) return { discount: 0, error: "not_found", eligible: 0 };
  if (!c.active) return { discount: 0, error: "inactive", eligible: 0 };
  const d = today();
  if (c.validFrom && d < c.validFrom) return { discount: 0, error: "not_started", eligible: 0 };
  if (c.validTo && d > c.validTo) return { discount: 0, error: "expired", eligible: 0 };
  if (c.maxUses != null && c.uses >= c.maxUses) return { discount: 0, error: "used_up", eligible: 0 };
  const eligible = round2(lines.filter((l) => couponAppliesTo(c, l.offer)).reduce((s, l) => s + l.total, 0));
  if (eligible <= 0) return { discount: 0, error: "not_applicable", eligible };
  if (c.minAmount && eligible < c.minAmount) return { discount: 0, error: "min_amount", eligible };
  const discount = round2(Math.min(eligible, c.kind === "percent" ? (eligible * Math.min(100, c.value)) / 100 : c.value));
  return { discount, eligible };
}

/** Prices the cart server-side from the catalog and applies the coupon (if any). */
export async function priceCart(items: { offerId: number; qty: number }[], couponCode?: string): Promise<Priced | null> {
  if (!Array.isArray(items) || !items.length || items.length > 20) return null;
  const lines: PricedLine[] = [];
  for (const i of items) {
    const offer = getOfferById(Number(i.offerId));
    const qty = Math.floor(Number(i.qty));
    // no sales for unpublished or not-yet-scheduled offers, or businesses that are leaving / closed (contract clause 9)
    if (!offer || !onSale(offer) || getVendor(offer.vendor)?.status !== "activo" || !(qty >= 1 && qty <= 10)) return null;
    if (lines.some((l) => l.offer.id === offer.id)) return null;
    lines.push({ offer, qty, price: offer.price, total: round2(offer.price * qty), discount: 0 });
  }
  const subtotal = round2(lines.reduce((s, l) => s + l.total, 0));
  const res: Priced = { lines, subtotal, discount: 0, total: subtotal };
  const code = couponCode?.trim().toUpperCase();
  if (!code) return res;
  const coupon = await findCouponByCode(code);
  const ev = evaluateCoupon(coupon, lines);
  if (ev.error) return { ...res, couponError: ev.error, minAmount: coupon?.minAmount };
  // Spread the discount over the eligible lines (proportionally), last line takes the rounding.
  const elig = lines.filter((l) => couponAppliesTo(coupon!, l.offer));
  let left = ev.discount;
  elig.forEach((l, idx) => {
    l.discount = idx === elig.length - 1 ? round2(left) : round2((ev.discount * l.total) / ev.eligible);
    left = round2(left - l.discount);
  });
  return { ...res, coupon, discount: ev.discount, total: round2(subtotal - ev.discount) };
}

/** Amount paid per voucher of a line (the coupon reduces the gross the commission is calculated on). */
export function unitPaid(l: Pick<PricedLine, "total" | "discount" | "qty">, unitIndex: number) {
  const net = round2(l.total - l.discount);
  const each = round2(net / l.qty);
  return unitIndex === l.qty - 1 ? round2(net - each * (l.qty - 1)) : each;
}
