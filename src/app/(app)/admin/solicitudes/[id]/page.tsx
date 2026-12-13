import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, Panel } from "@/components/dash";
import { ContractView } from "@/components/contract-view";
import { setApplicationCommission, uploadContractPdf } from "@/app/actions/partners";
import { DEFAULT_COMMISSION } from "@/lib/partners/contract";
import { get } from "@/lib/partners/store";
import { CommissionForm } from "./commission-form";
import { UploadContract } from "./upload-contract";
import { getCategory } from "@/lib/queries";
import { adminOnly } from "../../guard";

export const metadata = { title: "Solicitud" };
export const dynamic = "force-dynamic";

const when = (iso?: string) => (iso ? new Date(iso).toLocaleString("es-ES", { timeZone: "Atlantic/Canary" }) : undefined);

export default async function ApplicationDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await adminOnly(`/admin/solicitudes/${id}`);
  const a = await get("application", id);
  if (!a) notFound();
  const rows: [string, string | undefined][] = [
    ["Contacto", `${a.firstName} ${a.lastName}`],
    ["Email", a.email],
    ["Teléfono", a.phone],
    ["Sector", getCategory(a.sector)?.name],
    ["Dirección", [a.address, a.zip, a.city, a.state, a.country].filter(Boolean).join(", ")],
    ["Web", a.web],
    ["Instagram", a.instagram],
    ["Facebook", a.facebook],
    ["Alta", when(a.createdAt)],
    ["Aprobada", when(a.approvedAt)],
    ["Negocio en la web", a.vendorSlug],
  ];
  return (
    <>
      <PageHead title={a.company} sub={a.description} action={<Link href="/admin/solicitudes" className="btn-ghost btn-sm">← Solicitudes</Link>} />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Panel title="Datos de la solicitud">
          <dl className="grid gap-2 text-sm">
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] gap-2">
                  <dt className="text-black/50">{k}</dt>
                  <dd className="break-words">{v}</dd>
                </div>
              ))}
          </dl>
          {a.vendorSlug && <Link href={`/vendors/${a.vendorSlug}`} className="btn-ghost btn-sm mt-4">Ver ficha pública</Link>}
          <div className="mt-6 border-t border-black/5 pt-4">
            <CommissionForm save={setApplicationCommission.bind(null, a.id)} value={a.commission ?? DEFAULT_COMMISSION} locked={a.status === "firmada"} isDefault={a.commission === undefined} />
          </div>
        </Panel>
        {a.contract ? (
          <><a href={`/admin/solicitudes/${a.id}/pdf`} className="btn-primary btn-sm mb-3" data-testid="contract-pdf">Descargar contrato (PDF)</a>
          <UploadContract save={uploadContractPdf.bind(null, a.id)} stored={!!a.contract.pdfPath} />
          {a.payoutIban && <p className="mb-3 rounded-xl bg-emerald-50 px-3 py-2 text-sm">IBAN para liquidaciones (añadido desde el panel): <b>{a.payoutIban}</b></p>}
          <ContractView c={a.contract} showIban /></>
        ) : (
          <Panel title="Contrato">
            <p className="text-sm text-black/50">Todavía no se ha firmado.</p>
          </Panel>
        )}
      </div>
    </>
  );
}
