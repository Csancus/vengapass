import "server-only";
import { payouts as seedPayouts } from "@/lib/data/ops";
import { getOfferById, getVendor } from "@/lib/queries";
import { supabaseEnabled } from "@/lib/supabase/server";
import type { Order, Payout, Voucher } from "@/lib/types";
import { round2 } from "./pricing";
import { allOrders, allVouchers } from "./store";

/**
 * Stripe processing fee (contract clause 5). Used when the real fee of a payment is not known yet:
 * EU cards 1.4 % + 0.25 € per transaction (the contract's stated rate).
 */
export const STRIPE_FEE = { pct: 1.4, fixed: 0.25 };
export const estimateStripeFee = (amount: number) => (amount > 0 ? round2((amount * STRIPE_FEE.pct) / 100 + STRIPE_FEE.fixed) : 0);

/** Stripe fee of a whole order: the real one stored by the webhook, else the estimate. */
export const orderStripeFee = (o: Pick<Order, "total" | "stripeFee">) => o.stripeFee ?? estimateStripeFee(o.total);

export interface VoucherSplit {
  gross: number; // what the buyer paid for this voucher (after coupons)
  stripeFee: number; // this voucher's share of the order's Stripe fee
  base: number; // Importe Neto = gross - Stripe fee (the commission is applied on this)
  commission: number;
  net: number; // paid to the business
}

/**
 * Contract clause 5: Stripe's fee comes off first, then the remainder (Importe Neto) is split by the agreed
 * commission. The order's fee (one fixed part per payment) is shared between its vouchers by what each one paid.
 */
export function splitVoucher(v: Pick<Voucher, "paid" | "offerId">, order: Pick<Order, "total" | "stripeFee"> | undefined, pct: number): VoucherSplit {
  const gross = round2(v.paid ?? getOfferById(v.offerId)?.price ?? 0);
  const fee = order && order.total > 0 ? round2((orderStripeFee(order) * gross) / order.total) : estimateStripeFee(gross);
  const stripeFee = Math.min(gross, fee);
  const base = round2(gross - stripeFee);
  const commission = round2((base * pct) / 100);
  return { gross, stripeFee, base, commission, net: round2(base - commission) };
}

/** Redeemed vouchers (payable, contract clause 5) with their split, optionally for one business. */
export async function redeemedSplits(vendor?: string) {
  const orders = new Map((await allOrders()).map((o) => [o.id, o]));
  const out: { voucher: Voucher; vendor: string; period: string; split: VoucherSplit }[] = [];
  for (const v of await allVouchers()) {
    if (v.status !== "canjeado" || !v.redeemedAt) continue;
    const o = getOfferById(v.offerId);
    if (!o || (vendor && o.vendor !== vendor)) continue;
    const pct = getVendor(o.vendor)?.commission ?? 0;
    out.push({ voucher: v, vendor: o.vendor, period: v.redeemedAt.slice(0, 7), split: splitVoucher(v, orders.get(v.orderId), pct) });
  }
  return out;
}

/**
 * Monthly settlement per business from the live vouchers: every redeemed voucher counts,
 * including the ones staff marked redeemed for a no-show (contract clause 4).
 * Gross = what the buyer actually paid (after coupons); Stripe fee off first; commission on the rest.
 * Status/paid date of months already settled come from the payout records.
 */
export async function livePayouts(vendor?: string): Promise<Payout[]> {
  const groups = new Map<string, { vendor: string; period: string; gross: number; stripeFee: number; commission: number; net: number; vouchers: number }>();
  for (const { vendor: vs, period, split } of await redeemedSplits(vendor)) {
    const k = `${vs}|${period}`;
    const g = groups.get(k) ?? { vendor: vs, period, gross: 0, stripeFee: 0, commission: 0, net: 0, vouchers: 0 };
    g.gross = round2(g.gross + split.gross);
    g.stripeFee = round2(g.stripeFee + split.stripeFee);
    g.commission = round2(g.commission + split.commission);
    g.net = round2(g.net + split.net);
    g.vouchers++;
    groups.set(k, g);
  }
  return [...groups.values()]
    .map((g) => {
      // Demo seed months only in the preview (database mode: the admin state lives in partner_records).
      const seed = supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY ? undefined : seedPayouts.find((p) => p.vendor === g.vendor && p.period === g.period);
      return {
        id: `po-${g.vendor}-${g.period}`,
        vendor: g.vendor,
        period: g.period,
        gross: g.gross,
        stripeFee: g.stripeFee,
        commission: g.commission,
        net: g.net,
        vouchers: g.vouchers,
        status: seed?.status ?? "pendiente",
        paidAt: seed?.paidAt,
      } satisfies Payout;
    })
    .sort((a, b) => b.period.localeCompare(a.period) || a.vendor.localeCompare(b.vendor));
}
