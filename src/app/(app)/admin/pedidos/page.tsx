import { PageHead, Panel, StatusPill, Table } from "@/components/dash";
import { invoicePdfPath } from "@/lib/commerce/access";
import { allOrders } from "@/lib/commerce/store";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { refundOrder, resendSaleNotice, resendVoucherEmail } from "@/app/actions/commerce";
import { ReviewActions } from "../review-actions";
import { adminOnly } from "../guard";

export const metadata = { title: "Pedidos" };

export default async function AdminOrders({ searchParams }: PageProps<"/admin/pedidos">) {
  await adminOnly("/admin/pedidos");
  const sp = await searchParams;
  const q = String(sp.q ?? "").toLowerCase();
  const st = String(sp.estado ?? "");
  const all = await allOrders();
  const list = all.filter((o) => (!q || `${o.id} ${o.customerName} ${o.email} ${o.coupon ?? ""}`.toLowerCase().includes(q)) && (!st || o.status === st));
  const count = (s: string) => all.filter((o) => o.status === s).length;
  return (
    <>
      <PageHead
        title="Pedidos"
        sub={`${list.length} pedidos · Pagados ${count("pagado")} · Pendientes ${count("pendiente")} · Fallidos ${count("fallido")} · Reembolsados ${count("reembolsado")}`}
        action={
          <form className="flex flex-wrap gap-2">
            <input name="q" defaultValue={q} placeholder="Pedido, cliente, email o cupón" className="input w-64" />
            <select name="estado" defaultValue={st} className="input w-36">
              <option value="">Todos</option>
              <option value="pagado">Pagado</option>
              <option value="pendiente">Pendiente</option>
              <option value="fallido">Fallido</option>
              <option value="reembolsado">Reembolsado</option>
            </select>
            <button className="btn-dark">Buscar</button>
          </form>
        }
      />
      <Panel>
        <Table head={["Pedido", "Fecha", "Cliente", "Oferta", "Total", "Origen", "Factura", "Estado"]}>
          {list.slice(0, 80).map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-2.5 font-mono text-xs font-semibold">{o.id}</td>
              <td className="px-5 py-2.5 text-xs">{fmtDate(o.createdAt)}</td>
              <td className="px-5 py-2.5">
                <span className="block">{o.customerName}</span>
                <span className="text-xs text-black/45">{o.email}</span>
              </td>
              <td className="px-5 py-2.5 text-xs">{o.items.map((i) => `${i.qty} × ${getOfferById(i.offerId)?.shortTitle}`).join(", ")}</td>
              <td className="px-5 py-2.5 font-semibold">
                {eur(o.total)}
                {o.coupon && <span className="block text-xs font-normal text-emerald-700">{o.coupon} −{eur(o.discount ?? 0)}</span>}
              </td>
              <td className="px-5 py-2.5 text-xs">{o.source}</td>
              <td className="px-5 py-2.5 text-xs">
                {o.status === "pagado" || o.status === "reembolsado" ? (
                  <a href={invoicePdfPath(o.id, "es")} target="_blank" rel="noopener" className="font-semibold text-brand-600 hover:underline">{o.invoiceNumber ?? "PDF"}</a>
                ) : (
                  "—"
                )}
              </td>
              <td className="px-5 py-2.5">
                <div className="flex flex-col items-end gap-2">
                  <StatusPill s={o.status} />
                  {o.status === "reembolsado" && o.refundedAt && <span className="text-xs text-black/45">{fmtDate(o.refundedAt)}{o.stripeRefundId ? " · Stripe" : ""}</span>}
                  {o.status === "pagado" && (
                    <ReviewActions
                      actions={[
                        { label: "Reenviar email al cliente", run: resendVoucherEmail.bind(null, o.id), tone: "ghost" },
                        { label: "Reenviar aviso al negocio", run: resendSaleNotice.bind(null, o.id), tone: "ghost" },
                        { label: "Reembolsar", run: refundOrder.bind(null, o.id), tone: "danger", needsNote: "Motivo del reembolso (se guarda en el registro)" },
                      ]}
                    />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
