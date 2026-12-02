import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { ACTION_LABEL, listActivity } from "@/lib/activity";
import { list } from "@/lib/partners/store";
import { adminOnly } from "../guard";

export const metadata = { title: "Actividad" };
export const dynamic = "force-dynamic";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export default async function Activity({ searchParams }: PageProps<"/admin/actividad">) {
  await adminOnly("/admin/actividad");
  const sp = await searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const f = { actor: str("actor"), action: str("accion"), from: DATE_RE.test(str("desde")) ? str("desde") : "", to: DATE_RE.test(str("hasta")) ? str("hasta") : "" };
  const all = await list("activity");
  const rows = await listActivity(f);
  const actors = [...new Set(all.map((e) => e.actor))].sort();
  const actions = [...new Set([...all.map((e) => e.action), ...Object.keys(ACTION_LABEL)])].sort();
  const when = (iso: string) => new Date(iso).toLocaleString("es-ES", { timeZone: "Atlantic/Canary", dateStyle: "short", timeStyle: "short" });
  return (
    <>
      <PageHead title="Actividad" sub="Registro de las acciones del equipo y de los momentos clave de cada negocio: aprobaciones, firmas, moderación, bajas, pagos y roles." />
      <Panel className="mb-6">
        <form className="flex flex-wrap items-end gap-3" method="get">
          <div>
            <label className="label" htmlFor="f-actor">Quién</label>
            <select id="f-actor" name="actor" defaultValue={f.actor} className="input">
              <option value="">Todos</option>
              {actors.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-accion">Acción</label>
            <select id="f-accion" name="accion" defaultValue={f.action} className="input">
              <option value="">Todas</option>
              {actions.map((a) => <option key={a} value={a}>{ACTION_LABEL[a] ?? a}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-desde">Desde</label>
            <input id="f-desde" type="date" name="desde" defaultValue={f.from} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="f-hasta">Hasta</label>
            <input id="f-hasta" type="date" name="hasta" defaultValue={f.to} className="input" />
          </div>
          <button className="btn-primary">Filtrar</button>
          {(f.actor || f.action || f.from || f.to) && <Link href="/admin/actividad" className="btn-ghost btn-sm">Quitar filtros</Link>}
        </form>
      </Panel>
      <Panel title={`${rows.length} registros`}>
        {rows.length ? (
          <Table head={["Fecha", "Quién", "Acción", "Sobre", "Detalle"]}>
            {rows.slice(0, 500).map((e) => (
              <tr key={e.id} className="align-top">
                <td className="whitespace-nowrap px-5 py-2.5 text-xs">{when(e.createdAt)}</td>
                <td className="px-5 py-2.5 text-xs">
                  {e.actorName ?? e.actor}
                  {e.actorName && <span className="block text-black/45">{e.actor}</span>}
                </td>
                <td className="px-5 py-2.5 text-xs font-semibold">{ACTION_LABEL[e.action] ?? e.action}</td>
                <td className="px-5 py-2.5 text-xs">{e.target}</td>
                <td className="max-w-xs break-words px-5 py-2.5 text-xs text-black/60">{e.details}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <p className="text-sm text-black/55">No hay actividad con estos filtros.</p>
        )}
      </Panel>
    </>
  );
}
