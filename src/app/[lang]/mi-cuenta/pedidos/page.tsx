import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { Empty } from "@/components/ui";
import { StatusPill } from "@/components/dash";
import { getUser } from "@/lib/auth";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { invoicePdfPath } from "@/lib/commerce/access";
import { customerOrders } from "../data";

const T = {
  es: { empty: "Aún no hay pedidos", cols: ["Pedido", "Fecha", "Oferta", "Total", "Estado", "Factura"], pdf: "PDF", pdfLabel: (id: string) => `Factura del pedido ${id} (PDF)`, coupon: "Cupón" },
  en: { empty: "No orders yet", cols: ["Order", "Date", "Deal", "Total", "Status", "Invoice"], pdf: "PDF", pdfLabel: (id: string) => `Invoice for order ${id} (PDF)`, coupon: "Coupon" },
  fr: { empty: "Aucune commande pour le moment", cols: ["Commande", "Date", "Offre", "Total", "Statut", "Facture"], pdf: "PDF", pdfLabel: (id: string) => `Facture de la commande ${id} (PDF)`, coupon: "Code promo" },
  de: { empty: "Noch keine Bestellungen", cols: ["Bestellung", "Datum", "Angebot", "Gesamt", "Status", "Rechnung"], pdf: "PDF", pdfLabel: (id: string) => `Rechnung zur Bestellung ${id} (PDF)`, coupon: "Rabattcode" },
  it: { empty: "Ancora nessun ordine", cols: ["Ordine", "Data", "Offerta", "Totale", "Stato", "Fattura"], pdf: "PDF", pdfLabel: (id: string) => `Fattura dell'ordine ${id} (PDF)`, coupon: "Codice sconto" },
  ru: { empty: "Заказов пока нет", cols: ["Заказ", "Дата", "Предложение", "Сумма", "Статус", "Счёт"], pdf: "PDF", pdfLabel: (id: string) => `Счёт по заказу ${id} (PDF)`, coupon: "Промокод" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/mi-cuenta/pedidos">): Promise<Metadata> {
  return privateMeta("orders", (await params).lang as Lang, { robots: { index: false } });
}

export default async function MyOrders({ params }: PageProps<"/[lang]/mi-cuenta/pedidos">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const user = (await getUser())!;
  const list = await customerOrders(user);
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
              <td className="px-5 py-3 font-semibold">
                {eur(o.total, lang)}
                {o.coupon && <span className="block text-xs font-normal text-emerald-700">{t.coupon} {o.coupon} (-{eur(o.discount ?? 0, lang)})</span>}
              </td>
              <td className="px-5 py-3"><StatusPill s={o.status} /></td>
              <td className="px-5 py-3">
                {o.status === "pagado" || o.status === "reembolsado" ? (
                  <a href={invoicePdfPath(o.id, lang)} target="_blank" rel="noopener" aria-label={t.pdfLabel(o.id)} className="font-semibold text-brand-600 hover:underline">{t.pdf}</a>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
