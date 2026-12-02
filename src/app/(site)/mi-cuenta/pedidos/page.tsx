import { Empty } from "@/components/ui";
import { StatusPill } from "@/components/dash";
import { getUser } from "@/lib/auth";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { customerOrders } from "../data";

export default async function MyOrders() {
  const user = (await getUser())!;
  const list = customerOrders(user.id);
  if (!list.length) return <Empty title="Aún no hay pedidos" />;
  return (
    <div className="overflow-hidden rounded-3xl ring-1 ring-black/5">
      <table className="w-full text-left text-sm">
        <thead className="bg-mist text-xs uppercase tracking-wider text-black/45">
          <tr><th className="px-5 py-3">Pedido</th><th className="px-5 py-3">Fecha</th><th className="px-5 py-3">Oferta</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Estado</th><th className="px-5 py-3">Factura</th></tr>
        </thead>
        <tbody className="divide-y divide-black/5">
          {list.map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-3 font-mono font-semibold">{o.id}</td>
              <td className="px-5 py-3">{fmtDate(o.createdAt)}</td>
              <td className="px-5 py-3">{o.items.map((i) => `${i.qty} × ${getOfferById(i.offerId)?.shortTitle}`).join(", ")}</td>
              <td className="px-5 py-3 font-semibold">{eur(o.total)}</td>
              <td className="px-5 py-3"><StatusPill s={o.status} /></td>
              <td className="px-5 py-3 text-brand-600">PDF</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
