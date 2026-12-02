import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { DemoBadge } from "@/components/ui";
import { offers, vendors } from "@/lib/data/catalog";
import { getCategory, getZone } from "@/lib/queries";
import { InlineSelect, StatusActions } from "../actions";
import { adminOnly } from "../guard";

export const metadata = { title: "Negocios" };

export default async function Vendors() {
  await adminOnly("/admin/negocios");
  return (
    <>
      <PageHead title="Negocios colaboradores" sub="Comisión por negocio, estado y acceso a su ficha." />
      <Panel>
        <Table head={["Negocio", "Categoría", "Zona", "Ofertas", "Comisión", "Estado"]}>
          {vendors.map((v) => (
            <tr key={v.slug}>
              <td className="px-5 py-3">
                <Link href={`/vendors/${v.slug}`} target="_blank" className="font-medium hover:text-brand-600">{v.name}</Link> {v.demo && <DemoBadge className="ml-1" />}
              </td>
              <td className="px-5 py-3">{getCategory(v.category)?.name}</td>
              <td className="px-5 py-3">{getZone(v.zone)?.name}</td>
              <td className="px-5 py-3">{offers.filter((o) => o.vendor === v.slug).length}</td>
              <td className="px-5 py-3">
                <InlineSelect value={String(v.commission)} what="Comisión actualizada" options={[...new Set([0, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, v.commission])].sort((x, y) => x - y).map((n) => ({ value: String(n), label: `${n} %` }))} />
              </td>
              <td className="px-5 py-3">
                <StatusActions
                  initial={v.status}
                  actions={[
                    { label: "Activar", to: "activo", when: ["pendiente", "suspendido"] },
                    { label: "Suspender", to: "suspendido", when: ["activo"], tone: "danger" },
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
