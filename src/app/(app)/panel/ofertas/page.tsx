import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { discount, isScheduled } from "@/lib/queries";
import { vendorContext } from "../data";
import { OffersTable } from "./table";
import { list } from "@/lib/partners/store";
import { vendorCanSell } from "@/lib/partners/lifecycle";
import { eur, fmtDate } from "@/lib/format";

export const metadata = { title: "Mis ofertas" };
export const dynamic = "force-dynamic";

export default async function MyOffers() {
  const { myOffers, vendor } = await vendorContext("/panel/ofertas");
  const canSell = vendorCanSell(vendor);
  const mine = (await list("offer")).filter((o) => o.vendorSlug === vendor.slug);
  const subs = mine.filter((o) => o.status === "pendiente" || o.status === "rechazada");
  const inReview = new Set(mine.filter((o) => o.status === "pendiente" && o.revisionOf).map((o) => o.revisionOf));
  const toRow = (o: (typeof myOffers)[number]) => ({ id: o.id, slug: o.slug, title: o.shortTitle, image: o.images[0], price: o.price, original: o.originalPrice, discount: discount(o), sold: o.sold, status: o.status, inReview: inReview.has(o.id), publishAt: o.status === "publicada" && isScheduled(o) ? o.publishAt : undefined, photos: o.images.length });
  const rows = myOffers.filter((o) => o.status !== "archivada").map(toRow);
  const archived = myOffers.filter((o) => o.status === "archivada").map(toRow);
  return (
    <>
      <PageHead
        title="Mis ofertas"
        sub="Crea, pausa, archiva o edita tus ofertas. Los cambios de una oferta publicada pasan por revisión; mientras tanto sigue online como estaba."
        action={canSell ? <Link href="/panel/ofertas/nueva" className="btn-primary"><Plus className="size-4" /> Nueva oferta</Link> : undefined}
      />
      {subs.length > 0 && (
        <Panel title="Enviadas a revisión" className="mb-6">
          <ul className="divide-y divide-black/5">
            {subs.map((o) => (
              <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{o.revisionOf ? <span className="text-black/50">Cambios en: </span> : null}{o.title}</p>
                  <p className="text-xs text-black/50">{eur(o.price)} · enviada el {new Date(o.resubmittedAt ?? o.createdAt).toLocaleDateString("es-ES")}{o.publishAt ? ` · programada para el ${fmtDate(o.publishAt)}` : ""}</p>
                  {o.status === "rechazada" && o.note && <p className="mt-1 text-sm text-red-700">Nota de Vengapass: {o.note}</p>}
                  {o.status === "rechazada" && canSell && (
                    <Link href={`/panel/ofertas/nueva?reenviar=${o.id}`} className="mt-1 inline-block text-sm font-semibold text-brand-700 hover:underline">Corregir y reenviar</Link>
                  )}
                </div>
                <span className={`chip px-2 py-0.5 text-[11px] ${o.status === "pendiente" ? "bg-amber-100 text-amber-800" : "bg-red-50 text-red-700"}`}>
                  {o.status === "pendiente" ? (o.revisionOf ? "Cambios en revisión" : "En revisión") : (o.revisionOf ? "Cambios rechazados" : "Necesita cambios")}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel>
        <OffersTable rows={rows} canSell={canSell} />
      </Panel>
      {archived.length > 0 && (
        <Panel title={`Archivadas (${archived.length})`} className="mt-6">
          <p className="mb-3 text-sm text-black/55">No se ven en la web. Los bonos ya vendidos siguen siendo válidos y se pueden canjear.</p>
          <OffersTable rows={archived} canSell={false} />
        </Panel>
      )}
    </>
  );
}
