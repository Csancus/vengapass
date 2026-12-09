import { getUser } from "@/lib/auth";
import { offers, vendors } from "@/lib/data/catalog";
import { allOrders } from "@/lib/commerce/store";
import { csvDate, csvResponse } from "@/lib/csv";
import { payoutsWithState } from "@/lib/partners/lifecycle";
import { list } from "@/lib/partners/store";

export const dynamic = "force-dynamic";

/** Admin exports: /admin/csv/pedidos, /admin/csv/pagos, /admin/csv/negocios (admin only: customer and payment data). */
export async function GET(_req: Request, ctx: RouteContext<"/admin/csv/[kind]">) {
  const u = await getUser();
  if (!u || u.role !== "admin") return new Response("Forbidden", { status: 403 });
  const { kind } = await ctx.params;
  const date = new Date().toISOString().slice(0, 10);
  const offer = (id: number) => offers.find((o) => o.id === id);
  const vendorName = (slug?: string) => vendors.find((v) => v.slug === slug)?.name ?? slug ?? "";

  if (kind === "pedidos")
    return csvResponse(`vengapass-pedidos-${date}.csv`, ["pedido", "fecha", "cliente", "email", "lineas", "negocios", "total", "estado", "origen"], (await allOrders()).map((o) => [
      o.id, csvDate(o.createdAt), o.customerName, o.email,
      o.items.map((i) => `${i.qty} x ${offer(i.offerId)?.shortTitle ?? i.offerId}`).join(" | "),
      [...new Set(o.items.map((i) => vendorName(offer(i.offerId)?.vendor)))].join(" | "),
      o.total, o.status, o.source,
    ]));

  if (kind === "pagos") {
    const pos = await payoutsWithState();
    return csvResponse(`vengapass-pagos-${date}.csv`, ["id", "periodo", "negocio", "bonos_canjeados", "bruto", "comision_stripe", "comision", "neto", "estado", "motivo_retencion", "pagado"], pos.map((p) => [p.id, p.period, vendorName(p.vendor), p.vouchers, p.gross, p.stripeFee ?? 0, p.commission, p.net, p.status, p.holdReason ?? "", csvDate(p.paidAt)]));
  }

  if (kind === "negocios") {
    const apps = await list("application");
    return csvResponse(`vengapass-negocios-${date}.csv`, ["slug", "nombre", "categoria", "zona", "direccion", "telefono", "web", "estado", "comision", "alta", "ofertas_publicadas", "email_titular", "razon_social", "cif", "contrato_firmado"], vendors.map((v) => {
      const a = apps.find((x) => x.vendorSlug === v.slug);
      return [v.slug, v.name, v.category, v.zone, v.address, v.phone, v.web ?? "", v.status, v.commission, v.joined, offers.filter((o) => o.vendor === v.slug && o.status === "publicada").length, a?.email ?? "", a?.contract?.legalName ?? "", a?.contract?.taxId ?? "", csvDate(a?.contract?.signedAt)];
    }));
  }

  return new Response("Not found", { status: 404 });
}
