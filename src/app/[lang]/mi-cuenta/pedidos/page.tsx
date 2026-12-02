import { Empty } from "@/components/ui";
import { StatusPill } from "@/components/dash";
import { getUser } from "@/lib/auth";
import type { Lang } from "@/lib/i18n/config";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { customerOrders } from "../data";

const T = {
  es: { empty: "Aún no hay pedidos", cols: ["Pedido", "Fecha", "Oferta", "Total", "Estado", "Factura"] },
  en: { empty: "No orders yet", cols: ["Order", "Date", "Deal", "Total", "Status", "Invoice"] },
};

export default async function MyOrders({ params }: PageProps<"/[lang]/mi-cuenta/pedidos">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const user = (await getUser())!;
  const list = customerOrders(user.id);
  if (!list.length) return <Empty title={t.empty} />;
  return (
    <div className="overflow-hidden rounded-3xl ring-1 ring-black/5">
      <table className="w-full text-left text-sm">
        <thead className="bg-mist text-xs uppercase tracking-wider text-black/45">
          <tr>{t.cols.map((c) => <th key={c} className="px-5 py-3">{c}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-black/5">
          {list.map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-3 font-mono font-semibold">{o.id}</td>
              <td className="px-5 py-3">{fmtDate(o.createdAt, lang)}</td>
              <td className="px-5 py-3">{o.items.map((i) => `${i.qty} × ${getOfferById(i.offerId, lang)?.shortTitle}`).join(", ")}</td>
              <td className="px-5 py-3 font-semibold">{eur(o.total, lang)}</td>
              <td className="px-5 py-3"><StatusPill s={o.status} /></td>
              <td className="px-5 py-3 text-brand-600">PDF</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
