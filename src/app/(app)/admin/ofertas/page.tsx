import Image from "next/image";
import Link from "next/link";
import { PageHead, Panel, StatusPill, Table } from "@/components/dash";
import { DemoBadge } from "@/components/ui";
import { offers } from "@/lib/data/catalog";
import { discount, eur, fmtDate, getCategory, getVendor, getZone, isScheduled } from "@/lib/queries";
import { unoptimizedSrc } from "@/lib/format";
import { reviewOffer, setOfferStatus } from "@/app/actions/partners";
import { startActingAs } from "@/app/actions/act-as";
import { findOffer, offerFields, offerImages } from "@/lib/partners/lifecycle";
import { list as listRecords, type OfferFields, type OfferSubmission } from "@/lib/partners/store";
import { ReviewActions } from "../review-actions";
import { staff } from "../guard";

export const metadata = { title: "Ofertas" };
export const dynamic = "force-dynamic";

const LABEL: Record<keyof OfferFields, string> = {
  title: "Título", summary: "Resumen", price: "Precio Vengapass", originalPrice: "Precio normal", validityDays: "Validez (días)", category: "Categoría",
  zone: "Zona", image: "Portada", images: "Galería", publishAt: "Publicación programada", includes: "Incluye", conditions: "Condiciones", days: "Días válidos", stock: "Límite de bonos",
};
function show(k: keyof OfferFields, v: OfferFields[keyof OfferFields]) {
  if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) return "—";
  if (k === "price" || k === "originalPrice") return eur(Number(v));
  if (k === "category") return getCategory(String(v))?.name ?? String(v);
  if (k === "zone") return getZone(String(v))?.name ?? String(v);
  if (k === "images" && Array.isArray(v)) return `${v.length} foto${v.length === 1 ? "" : "s"}`;
  if (k === "publishAt") return fmtDate(String(v));
  if (Array.isArray(v)) return v.join(" · ");
  return String(v);
}

/** Old vs new for the fields that changed (old = the live offer as it is now). */
function Diff({ o }: { o: OfferSubmission }) {
  const live = o.revisionOf ? findOffer(o.revisionOf) : undefined;
  const before = live ? offerFields(live) : o.previous;
  if (!before) return null;
  const keys = (Object.keys(LABEL) as (keyof OfferFields)[]).filter((k) => JSON.stringify(before[k] ?? null) !== JSON.stringify(o[k] ?? null));
  if (!keys.length) return <p className="mt-2 text-xs text-black/50">Sin diferencias con la versión publicada.</p>;
  return (
    <table className="mt-3 w-full max-w-3xl text-left text-xs" data-testid="offer-diff">
      <thead>
        <tr className="text-black/45"><th className="py-1 pr-3 font-semibold">Campo</th><th className="py-1 pr-3 font-semibold">Antes (publicado)</th><th className="py-1 font-semibold">Ahora</th></tr>
      </thead>
      <tbody className="divide-y divide-black/5">
        {keys.map((k) => (
          <tr key={k} className="align-top">
            <td className="py-1.5 pr-3 font-semibold">{LABEL[k]}</td>
            <td className="py-1.5 pr-3 text-red-700 line-through decoration-red-300">{show(k, before[k])}</td>
            <td className="py-1.5 text-emerald-800">{show(k, o[k])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function AdminOffers() {
  await staff("/admin/ofertas");
  const pending = (await listRecords("offer")).filter((o) => o.status === "pendiente");
  const subs = pending.filter((o) => !o.revisionOf);
  const revisions = pending.filter((o) => o.revisionOf);
  const rank = (s: string) => (s === "pendiente" ? 0 : s === "archivada" ? 2 : 1);
  const list = [...offers].sort((a, b) => rank(a.status) - rank(b.status) || b.sold - a.sold);
  return (
    <>
      <PageHead title="Ofertas" sub="Modera las ofertas nuevas y los cambios de las publicadas, y destaca las que mejor funcionan en la portada." />
      {revisions.length > 0 && (
        <Panel title={`Cambios en ofertas publicadas · pendientes (${revisions.length})`} className="mb-6">
          <p className="mb-2 text-xs text-black/50">La versión publicada sigue online sin cambios hasta que pulses «Publicar cambios».</p>
          <ul className="divide-y divide-black/5">
            {revisions.map((o) => (
              <li key={o.id} className="flex flex-wrap items-start justify-between gap-4 py-4" data-testid="revision">
                <div className="min-w-0">
                  <p className="font-semibold">{o.title}</p>
                  <p className="text-xs text-black/55">
                    {o.vendorName} · enviado el {new Date(o.resubmittedAt ?? o.createdAt).toLocaleDateString("es-ES")}
                    {o.publishedSlug && <> · <Link href={`/producto/${o.publishedSlug}`} target="_blank" className="text-brand-700 hover:underline">ver publicada</Link></>}
                  </p>
                  <Diff o={o} />
                </div>
                <ReviewActions
                  actions={[
                    { label: "Publicar cambios", run: reviewOffer.bind(null, o.id, "publicada") },
                    { label: "Rechazar", run: reviewOffer.bind(null, o.id, "rechazada"), tone: "danger", needsNote: "Qué tiene que corregir el negocio (se incluye en el email)" },
                  ]}
                />
              </li>
            ))}
          </ul>
        </Panel>
      )}
      {subs.length > 0 && (
        <Panel title={`Enviadas por negocios · pendientes de revisión (${subs.length})`} className="mb-6">
          <ul className="divide-y divide-black/5">
            {subs.map((o) => (
              <li key={o.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                <div className="flex min-w-0 gap-3">
                  {o.image && (
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                      <Image src={o.image} alt="" fill sizes="64px" unoptimized={unoptimizedSrc(o.image)} className="object-cover" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold">{o.title}{o.resubmittedAt && <span className="chip ml-2 bg-brand-50 px-2 py-0.5 text-[11px] text-brand-700">Corregida y reenviada</span>}</p>
                    <p className="text-xs text-black/55">{o.vendorName} · {getCategory(o.category)?.name} · {eur(o.price)} <s className="text-black/35">{eur(o.originalPrice)}</s> · {o.validityDays} días</p>
                    <p className="mt-1 max-w-2xl text-sm text-black/70">{o.summary}</p>
                    {o.includes.length > 0 && <p className="mt-1 text-xs text-black/50">Incluye: {o.includes.join(" · ")}</p>}
                    {o.conditions.length > 0 && <p className="text-xs text-black/50">Condiciones: {o.conditions.join(" · ")}</p>}
                    {o.publishAt && <p className="mt-1 text-xs font-semibold text-brand-700">Programada: se publicará el {fmtDate(o.publishAt)} (si la apruebas antes)</p>}
                    {offerImages(o).length > 1 && (
                      <div className="mt-2 flex gap-1.5 overflow-x-auto" data-testid="submission-gallery">
                        {offerImages(o).map((src) => (
                          <a key={src} href={src} target="_blank" rel="noopener" className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-black/10">
                            <Image src={src} alt="" fill sizes="56px" unoptimized={unoptimizedSrc(src)} className="object-cover" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <ReviewActions
                  actions={[
                    { label: "Publicar", run: reviewOffer.bind(null, o.id, "publicada") },
                    { label: "Rechazar / pedir cambios", run: reviewOffer.bind(null, o.id, "rechazada"), tone: "danger", needsNote: "Qué tiene que cambiar el negocio (se incluye en el email)" },
                  ]}
                />
              </li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel>
        <Table head={["Oferta", "Negocio", "Categoría", "Precio", "Vendidos", "Estado"]}>
          {list.map((o) => (
            <tr key={o.id} className={o.status === "archivada" ? "opacity-60" : undefined}>
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-xl">
                    <Image src={o.images[0]} alt="" fill sizes="44px" unoptimized={unoptimizedSrc(o.images[0])} className="object-cover" />
                  </span>
                  <span>
                    {o.status === "archivada" ? <span className="font-medium">{o.shortTitle}</span> : <Link href={`/producto/${o.slug}`} target="_blank" className="font-medium hover:text-brand-600">{o.shortTitle}</Link>}
                    {o.demo && <DemoBadge className="ml-1" />}
                    {o.featured && <span className="ml-1 text-xs">⭐</span>}
                    {o.status !== "archivada" && (
                      <form action={startActingAs.bind(null, o.vendor, `/panel/ofertas/nueva?editar=${o.id}`)} className="inline">
                        <button className="ml-2 text-xs font-semibold text-brand-700 hover:underline" data-testid={`edit-offer-${o.id}`}>Editar</button>
                      </form>
                    )}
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
                <div className="flex items-center justify-end gap-2">
                  <StatusPill s={o.status} />
                  {o.status === "publicada" && isScheduled(o) && <span className="chip bg-brand-50 px-2 py-0.5 text-[11px] text-brand-700">Programada · {fmtDate(o.publishAt!)}</span>}
                  <ReviewActions
                    actions={[
                      ...(["pendiente", "pausada", "borrador"].includes(o.status) ? [{ label: "Publicar", run: setOfferStatus.bind(null, o.id, "publicada") }] : []),
                      ...(o.status === "publicada" ? [{ label: "Pausar", run: setOfferStatus.bind(null, o.id, "pausada"), tone: "danger" as const }] : []),
                      ...(o.status === "pausada" ? [{ label: "Archivar", run: setOfferStatus.bind(null, o.id, "archivada"), tone: "ghost" as const }] : []),
                      ...(o.status === "archivada" ? [{ label: "Restaurar", run: setOfferStatus.bind(null, o.id, "pausada"), tone: "ghost" as const }] : []),
                    ]}
                  />
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
