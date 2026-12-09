import "server-only";
import { payouts as seedPayouts } from "@/lib/data/ops";
import { getOfferById, getVendor } from "@/lib/queries";
import { supabaseEnabled } from "@/lib/supabase/server";
import type { Payout } from "@/lib/types";
import { round2 } from "./pricing";
import { allVouchers } from "./store";

/**
 * Monthly settlement per business from the live vouchers: every redeemed voucher counts,
 * including the ones staff marked redeemed for a no-show (contract clause 4).
 * Gross = what the buyer actually paid for the voucher (after coupons); commission on that gross.
 * Status/paid date of months already settled come from the payout records.
 */
export async function livePayouts(vendor?: string): Promise<Payout[]> {
  const groups = new Map<string, { vendor: string; period: string; gross: number; vouchers: number }>();
  for (const v of await allVouchers()) {
    if (v.status !== "canjeado" || !v.redeemedAt) continue;
    const o = getOfferById(v.offerId);
    if (!o || (vendor && o.vendor !== vendor)) continue;
    const period = v.redeemedAt.slice(0, 7);
    const k = `${o.vendor}|${period}`;
    const g = groups.get(k) ?? { vendor: o.vendor, period, gross: 0, vouchers: 0 };
    g.gross = round2(g.gross + (v.paid ?? o.price));
    g.vouchers++;
    groups.set(k, g);
  }
  return [...groups.values()]
    .map((g) => {
      // Demo seed months only in the preview (database mode: the admin state lives in partner_records).
      const seed = supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY ? undefined : seedPayouts.find((p) => p.vendor === g.vendor && p.period === g.period);
      const commission = round2((g.gross * (getVendor(g.vendor)?.commission ?? 0)) / 100);
      return {
        id: `po-${g.vendor}-${g.period}`,
        vendor: g.vendor,
        period: g.period,
        gross: g.gross,
        commission,
        net: round2(g.gross - commission),
        vouchers: g.vouchers,
        status: seed?.status ?? "pendiente",
        paidAt: seed?.paidAt,
      } satisfies Payout;
    })
    .sort((a, b) => b.period.localeCompare(a.period) || a.vendor.localeCompare(b.vendor));
}
