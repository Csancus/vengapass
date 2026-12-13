import Link from "next/link";
import { CsvLink } from "@/components/csv-link";
import { PageHead, Panel, StatusPill, Table } from "@/components/dash";
import { DemoBadge } from "@/components/ui";
import { adminStartExit, closeExit, reactivateVendor } from "@/app/actions/lifecycle";
import { startActingAs } from "@/app/actions/act-as";
import { offers, vendors } from "@/lib/data/catalog";
import { list } from "@/lib/partners/store";
import { eur, fmtDate, getCategory, getZone } from "@/lib/queries";
import { InlineSelect } from "../actions";
import { adminOnly } from "../guard";
import { ReviewActions } from "../review-actions";

export const metadata = { title: "Negocios" };
export const dynamic = "force-dynamic";

const EXIT_PILL = { baja: "bg-orange-100 text-orange-800", cerrado: "bg-black/10 text-black/55", reactivada: "bg-emerald-100 text-emerald-800" } as const;

export default async function Vendors() {
  await adminOnly("/admin/negocios");
  const exits = await list("exit");
  const openExit = new Map(exits.filter((e) => e.status !== "reactivada").map((e) => [e.vendorSlug, e]));
  return (
    <>
      <PageHead
        title="Negocios colaboradores"
        sub="Comisión por negocio, estado y acceso a su ficha. Baja (cláusula 9): las ofertas se despublican, no hay ventas nuevas y los bonos vendidos siguen siendo canjeables."
        action={<CsvLink href="/admin/csv/negocios">Exportar CSV</CsvLink>}
      />
      {exits.length > 0 && (
        <Panel title="Bajas" className="mb-6">
          <ul className="divide-y divide-black/5">
            {exits.map((e) => {
              const r = e.report;
              return (
                <li key={e.id} className="flex flex-wrap items-start justify-between gap-4 py-4" data-testid="exit">
                  <div className="min-w-0 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <b>{e.vendorName}</b>
                      <span className={`chip px-2 py-0.5 text-[11px] ${EXIT_PILL[e.status]}`}>{e.status}</span>
                    </div>
                    <p className="text-xs text-black/55">
                      {e.requestedBy === "partner" ? "Solicitada por el negocio" : "Iniciada por administración"} ({e.requestedByEmail}) el {fmtDate(e.createdAt)}
                      {e.closedAt ? ` · cerrada el ${fmtDate(e.closedAt)}` : ""}{e.reactivatedAt ? ` · reactivada el ${fmtDate(e.reactivatedAt)}` : ""}
                    </p>
                    {e.reason && <p className="mt-1 text-black/70">Motivo: {e.reason}</p>}
                    <p className="mt-1 text-xs text-black/60">
                      Bonos sin canjear: <b>{r.activeVouchers}</b> ({eur(r.activeValue)}){r.lastExpiry ? `, último caduca ${fmtDate(r.lastExpiry)}` : ""} · Liquidaciones pendientes: <b>{r.pendingPayouts.length}</b> ({eur(r.pendingPayouts.reduce((s, p) => s + p.net, 0))}) · Canjes sin liquidar: <b>{r.unsettledRedeemed}</b> ({eur(r.unsettledNet)}) · Ofertas despublicadas: {e.pausedOffers.length}
                    </p>
                  </div>
                  {e.status !== "reactivada" && (
                    <ReviewActions
                      actions={[
                        ...(e.status === "baja" ? [{ label: "Cerrar cuenta (liquidado)", run: closeExit.bind(null, e.id), needsNote: "Nota de cierre para el negocio (opcional)" }] : []),
                        { label: "Reactivar", run: reactivateVendor.bind(null, e.id), tone: "ghost" as const, needsNote: "Nota para el negocio (opcional)" },
                      ]}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
      <Panel>
        <Table head={["Negocio", "Categoría", "Zona", "Ofertas", "Comisión", "Estado"]}>
          {vendors.map((v) => (
            <tr key={v.slug}>
              <td className="px-5 py-3">
                <Link href={`/vendors/${v.slug}`} target="_blank" className="font-medium hover:text-brand-600">{v.name}</Link> {v.demo && <DemoBadge className="ml-1" />}
                <form action={startActingAs.bind(null, v.slug, "/panel")} className="mt-1">
                  <button className="text-xs font-semibold text-brand-700 hover:underline" data-testid={`act-as-${v.slug}`}>Ver su panel →</button>
                </form>
              </td>
              <td className="px-5 py-3">{getCategory(v.category)?.name}</td>
              <td className="px-5 py-3">{getZone(v.zone)?.name}</td>
              <td className="px-5 py-3">{offers.filter((o) => o.vendor === v.slug && o.status !== "archivada").length}</td>
              <td className="px-5 py-3">
                <InlineSelect value={String(v.commission)} what="Comisión actualizada" options={[...new Set([0, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, v.commission])].sort((x, y) => x - y).map((n) => ({ value: String(n), label: `${n} %` }))} />
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-2">
                  <StatusPill s={v.status} />
                  {v.status === "activo" && !openExit.has(v.slug) && (
                    <ReviewActions actions={[{ label: "Dar de baja", run: adminStartExit.bind(null, v.slug), tone: "danger", needsNote: "Motivo de la baja (se incluye en el email al negocio)" }]} />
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
