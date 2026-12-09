import { getUser } from "@/lib/auth";
import { getOfferById } from "@/lib/queries";
import { csvDate, csvResponse } from "@/lib/csv";
import { redeemedSplits } from "@/lib/commerce/payouts";
import { payoutsFor } from "@/lib/partners/lifecycle";

export const dynamic = "force-dynamic";

/** Partner export: payouts (?tipo=liquidaciones, default) or one line per redeemed voucher (?tipo=lineas). */
export async function GET(req: Request) {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return new Response("Forbidden", { status: 403 });
  const tipo = new URL(req.url).searchParams.get("tipo") === "lineas" ? "lineas" : "liquidaciones";
  const pos = await payoutsFor(u.vendor);
  const date = new Date().toISOString().slice(0, 10);
  if (tipo === "liquidaciones")
    return csvResponse(`vengapass-liquidaciones-${date}.csv`, ["periodo", "bonos_canjeados", "bruto", "comision_stripe", "importe_neto", "comision", "a_pagar", "estado", "motivo_retencion", "pagado"], pos.map((p) => [p.period, p.vouchers, p.gross, p.stripeFee ?? 0, Math.round((p.gross - (p.stripeFee ?? 0)) * 100) / 100, p.commission, p.net, p.status, p.holdReason ?? "", csvDate(p.paidAt)]));
  // Payouts are computed only from redeemed vouchers (contract clause 5): Stripe fee first, then the commission.
  const byPeriod = new Map(pos.map((p) => [p.period, p]));
  const lines = (await redeemedSplits(u.vendor))
    .sort((a, b) => b.voucher.redeemedAt!.localeCompare(a.voucher.redeemedAt!))
    .map(({ voucher: v, period, split: x }) => [period, v.code, v.orderId, getOfferById(v.offerId)?.shortTitle ?? "", csvDate(v.redeemedAt), x.gross, x.stripeFee, x.base, x.commission, x.net, byPeriod.get(period)?.status ?? "sin liquidar"]);
  return csvResponse(`vengapass-lineas-liquidacion-${date}.csv`, ["periodo", "codigo", "pedido", "oferta", "canjeado", "bruto", "comision_stripe", "importe_neto", "comision", "a_pagar", "estado_liquidacion"], lines);
}
