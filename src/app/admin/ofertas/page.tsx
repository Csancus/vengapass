import Image from "next/image";
import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { DemoBadge } from "@/components/ui";
import { offers } from "@/lib/data/catalog";
import { discount, eur, getCategory, getVendor } from "@/lib/queries";
import { StatusActions } from "../actions";
import { staff } from "../guard";

export const metadata = { title: "Ofertas" };

export default async function AdminOffers() {
  await staff("/admin/ofertas");
  const list = [...offers].sort((a, b) => Number(b.status === "pendiente") - Number(a.status === "pendiente") || b.sold - a.sold);
  return (
    <>
      <PageHead title="Ofertas" sub="Modera las ofertas nuevas y destaca las que mejor funcionan en la portada." />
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
