import Image from "next/image";
import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { DemoBadge } from "@/components/ui";
import { offers } from "@/lib/data/catalog";
import { discount, eur, getCategory, getVendor } from "@/lib/queries";
import { StatusActions } from "../actions";
import { reviewOffer } from "@/app/actions/partners";
import { list as listRecords } from "@/lib/partners/store";
import { ReviewActions } from "../review-actions";
import { staff } from "../guard";

export const metadata = { title: "Ofertas" };
export const dynamic = "force-dynamic";

export default async function AdminOffers() {
  await staff("/admin/ofertas");
  const subs = (await listRecords("offer")).filter((o) => o.status === "pendiente");
  const list = [...offers].sort((a, b) => Number(b.status === "pendiente") - Number(a.status === "pendiente") || b.sold - a.sold);
  return (
    <>
      <PageHead title="Ofertas" sub="Modera las ofertas nuevas y destaca las que mejor funcionan en la portada." />
      {subs.length > 0 && (
        <Panel title={`Enviadas por negocios · pendientes de revisión (${subs.length})`} className="mb-6">
          <ul className="divide-y divide-black/5">
            {subs.map((o) => {
              const publish = reviewOffer.bind(null, o.id, "publicada");
              const reject = reviewOffer.bind(null, o.id, "rechazada");
              return (
                <li key={o.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                  <div className="flex min-w-0 gap-3">
                    {o.image && (
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                        <Image src={o.image} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold">{o.title}</p>
                      <p className="text-xs text-black/55">{o.vendorName} · {getCategory(o.category)?.name} · {eur(o.price)} <s className="text-black/35">{eur(o.originalPrice)}</s> · {o.validityDays} días</p>
                      <p className="mt-1 max-w-2xl text-sm text-black/70">{o.summary}</p>
                      {o.includes.length > 0 && <p className="mt-1 text-xs text-black/50">Incluye: {o.includes.join(" · ")}</p>}
                      {o.conditions.length > 0 && <p className="text-xs text-black/50">Condiciones: {o.conditions.join(" · ")}</p>}
                    </div>
                  </div>
                  <ReviewActions
                    actions={[
                      { label: "Publicar", run: publish },
                      { label: "Rechazar / pedir cambios", run: reject, tone: "danger", needsNote: "Qué tiene que cambiar el negocio (se incluye en el email)" },
                    ]}
                  />
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
      <Panel>
        <Table head={["Oferta", "Negocio", "Categoría", "Precio", "Vendidos", "Estado"]}>
          {list.map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-xl">
                    <Image src={o.images[0]} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <Link href={`/producto/${o.slug}`} target="_blank" className="font-medium hover:text-brand-600">{o.shortTitle}</Link>
                    {o.demo && <DemoBadge className="ml-1" />}
                    {o.featured && <span className="ml-1 text-xs">⭐</span>}
                  </span>
                </div>
              </td>
              <td className="px-5 py-3">{getVendor(o.vendor)?.name}</td>
              <td className="px-5 py-3">{getCategory(o.category)?.label}</td>
              <td className="px-5 py-3">
                {eur(o.price)} <span className="text-xs text-black/45">-{discount(o)}%</span>
              </td>
              <td className="px-5 py-3">{o.sold}</td>
              <td className="px-5 py-3">
                <StatusActions
                  initial={o.status}
                  actions={[
                    { label: "Publicar", to: "publicada", when: ["pendiente", "pausada", "borrador"] },
                    { label: "Rechazar", to: "borrador", when: ["pendiente"], tone: "danger" },
                    { label: "Pausar", to: "pausada", when: ["publicada"], tone: "danger" },
                  ]}
                />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
