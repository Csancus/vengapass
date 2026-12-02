import { Star } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { moderateFeedback } from "@/app/actions/partners";
import { list } from "@/lib/partners/store";
import { getVendor } from "@/lib/queries";
import { staff } from "../guard";
import { ReviewActions } from "../review-actions";

export const metadata = { title: "Opiniones" };
export const dynamic = "force-dynamic";

const PILL = { nueva: "bg-amber-100 text-amber-800", publicada: "bg-emerald-100 text-emerald-800", oculta: "bg-black/5 text-black/55" } as const;

export default async function Reviews() {
  await staff("/admin/opiniones");
  const all = await list("feedback");
  return (
    <>
      <PageHead title="Opiniones de clientes" sub="Llegan desde /feedback. Las publicadas aparecen en la ficha del negocio y cuentan para su valoración." />
      <div className="space-y-3">
        {all.map((f) => {
          const pub = moderateFeedback.bind(null, f.id, "publicada");
          const hide = moderateFeedback.bind(null, f.id, "oculta");
          return (
            <Panel key={f.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <b>{getVendor(f.vendorSlug)?.name ?? f.vendorSlug}</b>
                    <span className="flex" aria-label={`${f.rating} de 5`}>
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-4 ${n <= f.rating ? "fill-amber-400 text-amber-400" : "text-black/15"}`} />)}
                    </span>
                    <span className={`chip px-2 py-0.5 text-[11px] ${PILL[f.status]}`}>{f.status}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm">«{f.comment}»</p>
                  <p className="mt-1 text-xs text-black/50">
                    {f.name} · {f.email}{f.orderId ? ` · pedido ${f.orderId}` : ""} · {new Date(f.createdAt).toLocaleDateString("es-ES")}
                  </p>
                </div>
                <ReviewActions
                  actions={[
                    ...(f.status !== "publicada" ? [{ label: "Publicar", run: pub }] : []),
                    ...(f.status !== "oculta" ? [{ label: "Ocultar", run: hide, tone: "ghost" as const }] : []),
                  ]}
                />
              </div>
            </Panel>
          );
        })}
        {!all.length && <Panel><p className="text-sm text-black/50">Todavía no hay opiniones.</p></Panel>}
      </div>
    </>
  );
}
