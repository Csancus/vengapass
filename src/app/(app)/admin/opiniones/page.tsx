import { Star } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { moderateFeedback } from "@/app/actions/partners";
import { moderateVoucherReview } from "@/app/actions/reviews";
import { list } from "@/lib/partners/store";
import { getOfferById, getVendor } from "@/lib/queries";
import { listReviews } from "@/lib/reviews";
import { staff } from "../guard";
import { ReviewActions } from "../review-actions";

export const metadata = { title: "Opiniones" };
export const dynamic = "force-dynamic";

const PILL = { nueva: "bg-amber-100 text-amber-800", publicada: "bg-emerald-100 text-emerald-800", oculta: "bg-black/5 text-black/55" } as const;

export default async function Reviews() {
  await staff("/admin/opiniones");
  const [all, voucherReviews] = await Promise.all([list("feedback"), listReviews({ includeHidden: true })]);
  return (
    <>
      <PageHead title="Opiniones de clientes" sub="Las valoraciones de las ofertas y de los negocios salen solo de estas opiniones reales." />
      <h2 className="mb-1 mt-2 text-lg font-extrabold">Opiniones de bonos canjeados</h2>
      <p className="mb-3 text-xs text-black/50">
        Llegan desde el email que enviamos al comprador el día después de canjear el bono (una por bono). Se publican al momento en la oferta y en el negocio; si una no cumple las normas, ocúltala y deja de contar.
      </p>
      <div className="space-y-3" data-testid="voucher-reviews">
        {voucherReviews.map((r) => {
          const hide = moderateVoucherReview.bind(null, r.id, true);
          const show = moderateVoucherReview.bind(null, r.id, false);
          return (
            <Panel key={r.id}>
              <div className="flex flex-wrap items-start justify-between gap-4" data-review={r.voucherCode}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <b>{getVendor(r.vendorSlug)?.name ?? r.vendorSlug}</b>
                    <span className="text-xs text-black/55">{getOfferById(r.offerId)?.shortTitle ?? `oferta ${r.offerId}`}</span>
                    <span className="flex" aria-label={`${r.rating} de 5`}>
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-4 ${n <= r.rating ? "fill-amber-400 text-amber-400" : "text-black/15"}`} />)}
                    </span>
                    <span className={`chip px-2 py-0.5 text-[11px] ${r.hidden ? PILL.oculta : PILL.publicada}`}>{r.hidden ? "oculta" : "publicada"}</span>
                  </div>
                  {r.comment ? <p className="mt-2 max-w-2xl text-sm">«{r.comment}»</p> : <p className="mt-2 text-xs text-black/45">Sin comentario (solo estrellas).</p>}
                  <p className="mt-1 text-xs text-black/50">
                    {r.name ?? "Cliente"} · bono {r.voucherCode} · pedido {r.orderId} · {r.lang.toUpperCase()} · {new Date(r.createdAt).toLocaleDateString("es-ES")}
                    {r.hidden && r.hiddenBy ? ` · ocultada por ${r.hiddenBy}` : ""}
                  </p>
                </div>
                <ReviewActions actions={r.hidden ? [{ label: "Mostrar", run: show }] : [{ label: "Ocultar", run: hide, tone: "ghost" as const }]} />
              </div>
            </Panel>
          );
        })}
        {!voucherReviews.length && <Panel><p className="text-sm text-black/50">Todavía no hay opiniones de bonos canjeados.</p></Panel>}
      </div>
      <h2 className="mb-1 mt-8 text-lg font-extrabold">Formulario de opiniones (/feedback)</h2>
      <p className="mb-3 text-xs text-black/50">Llegan desde /feedback. Las publicadas aparecen en la ficha del negocio y cuentan para su valoración.</p>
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
