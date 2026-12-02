import { PageHead, Panel, Table } from "@/components/dash";
import { orders } from "@/lib/data/ops";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { StatusActions } from "../actions";
import { adminOnly } from "../guard";

export const metadata = { title: "Pedidos" };

export default async function AdminOrders({ searchParams }: PageProps<"/admin/pedidos">) {
  await adminOnly("/admin/pedidos");
  const q = String((await searchParams).q ?? "").toLowerCase();
  const list = orders.filter((o) => !q || `${o.id} ${o.customerName} ${o.email}`.toLowerCase().includes(q));
  return (
    <>
      <PageHead
        title="Pedidos"
        sub={`${list.length} pedidos`}
        action={
          <form className="flex gap-2">
            <input name="q" defaultValue={q} placeholder="Pedido, cliente o email" className="input w-64" />
            <button className="btn-dark">Buscar</button>
          </form>
        }
      />
      <Panel>
        <Table head={["Pedido", "Fecha", "Cliente", "Oferta", "Total", "Origen", "Estado"]}>
          {list.slice(0, 80).map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-2.5 font-mono text-xs font-semibold">{o.id}</td>
              <td className="px-5 py-2.5 text-xs">{fmtDate(o.createdAt)}</td>
              <td className="px-5 py-2.5">
                <span className="block">{o.customerName}</span>
                <span className="text-xs text-black/45">{o.email}</span>
              </td>
              <td className="px-5 py-2.5 text-xs">{o.items.map((i) => `${i.qty} × ${getOfferById(i.offerId)?.shortTitle}`).join(", ")}</td>
              <td className="px-5 py-2.5 font-semibold">{eur(o.total)}</td>
              <td className="px-5 py-2.5 text-xs">{o.source}</td>
              <td className="px-5 py-2.5">
                <StatusActions initial={o.status} actions={[{ label: "Reembolsar", to: "reembolsado", when: ["pagado"], tone: "danger" }]} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
