import { getUser } from "@/lib/auth";
import { offers, vendors } from "@/lib/data/catalog";
import { allVouchers } from "@/lib/commerce/store";
import { csvDate, csvResponse } from "@/lib/csv";
import { payoutsFor } from "@/lib/partners/lifecycle";

export const dynamic = "force-dynamic";

const round = (n: number) => Math.round(n * 100) / 100;

/** Partner export: payouts (?tipo=liquidaciones, default) or one line per redeemed voucher (?tipo=lineas). */
export async function GET(req: Request) {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return new Response("Forbidden", { status: 403 });
  const tipo = new URL(req.url).searchParams.get("tipo") === "lineas" ? "lineas" : "liquidaciones";
  const pos = await payoutsFor(u.vendor);
  const date = new Date().toISOString().slice(0, 10);
  if (tipo === "liquidaciones")
    return csvResponse(`vengapass-liquidaciones-${date}.csv`, ["periodo", "bonos_canjeados", "bruto", "comision", "neto", "estado", "motivo_retencion", "pagado"], pos.map((p) => [p.period, p.vouchers, p.gross, p.commission, p.net, p.status, p.holdReason ?? "", csvDate(p.paidAt)]));
  // Payouts are computed only from redeemed vouchers (contract clause 5 / old snippet 70).
  const pct = vendors.find((v) => v.slug === u.vendor)?.commission ?? 0;
  const mine = new Map(offers.filter((o) => o.vendor === u.vendor).map((o) => [o.id, o]));
  const byPeriod = new Map(pos.map((p) => [p.period, p]));
  const lines = (await allVouchers())
    .filter((v) => mine.has(v.offerId) && v.status === "canjeado" && v.redeemedAt)
    .sort((a, b) => b.redeemedAt!.localeCompare(a.redeemedAt!))
    .map((v) => {
      const o = mine.get(v.offerId)!;
      const period = v.redeemedAt!.slice(0, 7);
      const gross = v.paid ?? o.price; // what the buyer paid (after coupons), as in livePayouts
      const commission = round((gross * pct) / 100);
      return [period, v.code, v.orderId, o.shortTitle, csvDate(v.redeemedAt), gross, commission, round(gross - commission), byPeriod.get(period)?.status ?? "sin liquidar"];
    });
  return csvResponse(`vengapass-lineas-liquidacion-${date}.csv`, ["periodo", "codigo", "pedido", "oferta", "canjeado", "bruto", "comision", "neto", "estado_liquidacion"], lines);
}
