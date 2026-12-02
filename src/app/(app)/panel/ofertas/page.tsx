import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { discount } from "@/lib/queries";
import { vendorContext } from "../data";
import { OffersTable } from "./table";
import { list } from "@/lib/partners/store";
import { eur } from "@/lib/format";

export const metadata = { title: "Mis ofertas" };
export const dynamic = "force-dynamic";

export default async function MyOffers() {
  const { myOffers, vendor } = await vendorContext("/panel/ofertas");
  const subs = (await list("offer")).filter((o) => o.vendorSlug === vendor.slug && o.status !== "publicada");
  const rows = myOffers.map((o) => ({ id: o.id, slug: o.slug, title: o.shortTitle, image: o.images[0], price: o.price, original: o.originalPrice, discount: discount(o), sold: o.sold, status: o.status }));
  return (
    <>
      <PageHead title="Mis ofertas" sub="Crea, pausa o edita tus ofertas. Los cambios en precio pasan por revisión." action={<Link href="/panel/ofertas/nueva" className="btn-primary"><Plus className="size-4" /> Nueva oferta</Link>} />
      {subs.length > 0 && (
        <Panel title="Enviadas a revisión" className="mb-6">
          <ul className="divide-y divide-black/5">
            {subs.map((o) => (
              <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{o.title}</p>
                  <p className="text-xs text-black/50">{eur(o.price)} · enviada el {new Date(o.createdAt).toLocaleDateString("es-ES")}</p>
                  {o.note && <p className="mt-1 text-sm text-red-700">Nota de Vengapass: {o.note}</p>}
                </div>
                <span className={`chip px-2 py-0.5 text-[11px] ${o.status === "pendiente" ? "bg-amber-100 text-amber-800" : "bg-red-50 text-red-700"}`}>
                  {o.status === "pendiente" ? "En revisión" : "Necesita cambios"}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel>
        <OffersTable rows={rows} />
      </Panel>
    </>
  );
}
