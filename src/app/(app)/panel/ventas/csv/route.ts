import { getUser } from "@/lib/auth";
import { offers } from "@/lib/data/catalog";
import { allVouchers } from "@/lib/commerce/store";
import { csvDate, csvResponse } from "@/lib/csv";

export const dynamic = "force-dynamic";

/** Partner export: sold vouchers (?tipo=ventas, default) or redemptions (?tipo=canjes). Active codes stay masked. */
export async function GET(req: Request) {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return new Response("Forbidden", { status: 403 });
  const sp = new URL(req.url).searchParams;
  const tipo = sp.get("tipo") === "canjes" ? "canjes" : "ventas";
  const estado = sp.get("estado") ?? "";
  const mine = new Map(offers.filter((o) => o.vendor === u.vendor).map((o) => [o.id, o]));
  let list = (await allVouchers()).filter((v) => mine.has(v.offerId));
  if (tipo === "canjes") list = list.filter((v) => v.status === "canjeado" && v.redeemedAt).sort((a, b) => b.redeemedAt!.localeCompare(a.redeemedAt!));
  else list = list.filter((v) => !estado || v.status === estado).sort((a, b) => b.purchasedAt.localeCompare(a.purchasedAt));
  // The partner only learns the code when the customer shows it (the old voucher rules): unredeemed codes stay masked.
  const code = (c: string, s: string) => (s === "activo" ? `VP-••••-${c.slice(-4)}` : c);
  const date = new Date().toISOString().slice(0, 10);
  if (tipo === "canjes")
    return csvResponse(`vengapass-canjes-${date}.csv`, ["codigo", "pedido", "cliente", "oferta", "precio", "compra", "canjeado"], list.map((v) => {
      const o = mine.get(v.offerId)!;
      return [v.code, v.orderId, v.holder, o.shortTitle, v.paid ?? o.price, csvDate(v.purchasedAt), csvDate(v.redeemedAt)];
    }));
  return csvResponse(`vengapass-ventas-${date}.csv`, ["pedido", "codigo", "cliente", "oferta", "precio", "estado", "compra", "caduca", "canjeado"], list.map((v) => {
    const o = mine.get(v.offerId)!;
    return [v.orderId, code(v.code, v.status), v.holder, o.shortTitle, v.paid ?? o.price, v.status, csvDate(v.purchasedAt), csvDate(v.expiresAt), csvDate(v.redeemedAt)];
  }));
}
