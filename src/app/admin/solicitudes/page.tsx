import { PageHead, Panel } from "@/components/dash";
import { applications } from "@/lib/data/ops";
import { fmtDate, getCategory } from "@/lib/queries";
import { StatusActions } from "../actions";
import { adminOnly } from "../guard";

export const metadata = { title: "Solicitudes de negocios" };

export default async function Applications() {
  await adminOnly("/admin/solicitudes");
  return (
    <>
      <PageHead title="Solicitudes de alta" sub="Revisa los datos y aprueba. Al aprobar se crea la cuenta del colaborador y se le envía el acceso." />
      <div className="space-y-4">
        {applications.map((a) => (
          <Panel key={a.id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-display text-lg font-bold">{a.company}</p>
                <p className="text-sm text-black/55">{getCategory(a.sector)?.name} · {a.city} · {fmtDate(a.createdAt)}</p>
                <p className="mt-2 max-w-2xl text-sm">{a.description}</p>
                <p className="mt-2 text-xs text-black/50">
                  {a.firstName} {a.lastName} · {a.email} · {a.phone}
                  {a.web ? ` · ${a.web}` : ""}
                  {a.instagram ? ` · ${a.instagram}` : ""}
                </p>
              </div>
              <StatusActions
                initial={a.status}
                actions={[
                  { label: "Aprobar", to: "aprobada", when: ["nueva"] },
                  { label: "Rechazar", to: "rechazada", when: ["nueva"], tone: "danger" },
                ]}
              />
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
