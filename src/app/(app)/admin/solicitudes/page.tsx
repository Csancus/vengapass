import Link from "next/link";
import { PageHead, Panel } from "@/components/dash";
import { approveApplication, rejectApplication, resendContract } from "@/app/actions/partners";
import { DEFAULT_COMMISSION } from "@/lib/partners/contract";
import { list, type AppStatus } from "@/lib/partners/store";
import { CONTRACT_LINK_TTL_DAYS, linkExpired, linkExpiresAt } from "@/lib/partners/lifecycle";
import { fmtDate, getCategory } from "@/lib/queries";
import { adminOnly } from "../guard";
import { ReviewActions } from "../review-actions";
import { ImportWpPartner } from "./import-wp";

export const metadata = { title: "Solicitudes de negocios" };
export const dynamic = "force-dynamic";

const PILL: Record<AppStatus, [string, string]> = {
  nueva: ["Nueva", "bg-amber-100 text-amber-800"],
  aprobada: ["Pendiente de firma", "bg-brand-50 text-brand-700"],
  firmada: ["Contrato firmado · activa", "bg-emerald-100 text-emerald-800"],
  rechazada: ["Rechazada", "bg-black/5 text-black/55"],
};

export default async function Applications() {
  await adminOnly("/admin/solicitudes");
  const apps = await list("application");
  return (
    <>
      <PageHead
        title="Solicitudes de alta"
        sub={`1. Revisa los datos y aprueba → 2. el negocio recibe por email el enlace para firmar el contrato → 3. al firmar se crea su cuenta automáticamente. El enlace caduca a los ${CONTRACT_LINK_TTL_DAYS} días; «Reenviar enlace» genera uno nuevo.`}
      />
      <div className="space-y-4">
        <ImportWpPartner />
        {apps.map((a) => {
          const approve = approveApplication.bind(null, a.id);
          const reject = rejectApplication.bind(null, a.id);
          const resend = resendContract.bind(null, a.id);
          return (
            <Panel key={a.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-lg font-bold">{a.company}</p>
                    <span className={`chip px-2 py-0.5 text-[11px] ${PILL[a.status][1]}`}>{PILL[a.status][0]}</span>
                    {linkExpired(a) && <span className="chip bg-red-100 px-2 py-0.5 text-[11px] text-red-700">Enlace caducado</span>}
                    {a.status === "aprobada" && a.token && !linkExpired(a) && linkExpiresAt(a) && <span className="text-[11px] text-black/45">enlace válido hasta {fmtDate(linkExpiresAt(a)!.toISOString())}</span>}
                  </div>
                  <p className="text-sm text-black/55">{getCategory(a.sector)?.name} · {a.city} · {fmtDate(a.createdAt)}</p>
                  <p className="mt-2 max-w-2xl text-sm">{a.description}</p>
                  <p className="mt-2 text-xs text-black/50">
                    {a.firstName} {a.lastName} · {a.email} · {a.phone}
                    {a.web ? ` · ${a.web}` : ""}
                    {a.instagram ? ` · ${a.instagram}` : ""}
                    {a.facebook ? ` · ${a.facebook}` : ""}
                  </p>
                  <Link href={`/admin/solicitudes/${a.id}`} className="mt-2 inline-block text-xs font-semibold text-brand-700 hover:underline">
                    {a.status === "firmada" ? "Ver contrato firmado" : "Ver ficha"}
                  </Link>
                  <span className="ml-3 text-xs text-black/55">
                    Comisión {a.commission ?? DEFAULT_COMMISSION} %{a.status !== "firmada" && a.status !== "rechazada" ? <> · <Link href={`/admin/solicitudes/${a.id}`} className="font-semibold text-brand-700 hover:underline">cambiar</Link></> : null}
                  </span>
                </div>
                {a.status === "nueva" && (
                  <ReviewActions
                    actions={[
                      { label: "Aprobar y enviar contrato", run: approve },
                      { label: "Rechazar", run: reject, tone: "danger", needsNote: "Motivo para el negocio (opcional, se incluye en el email)" },
                    ]}
                  />
                )}
                {a.status === "aprobada" && <ReviewActions actions={[{ label: "Reenviar enlace", run: resend, tone: linkExpired(a) ? "ok" : "ghost" }]} />}
              </div>
            </Panel>
          );
        })}
        {!apps.length && <Panel><p className="text-sm text-black/50">No hay solicitudes.</p></Panel>}
      </div>
    </>
  );
}
