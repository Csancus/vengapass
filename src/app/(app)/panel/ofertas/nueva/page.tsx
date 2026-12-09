import { redirect } from "next/navigation";
import { PageHead } from "@/components/dash";
import { categories, zones } from "@/lib/data/catalog";
import { findOffer, offerFields, offerImages, vendorCanSell } from "@/lib/partners/lifecycle";
import { onSale } from "@/lib/queries";
import { list, type OfferFields } from "@/lib/partners/store";
import { supabaseEnabled } from "@/lib/supabase/server";
import { vendorContext } from "../../data";
import { OfferEditor } from "./editor";

export const metadata = { title: "Editor de oferta" };
export const dynamic = "force-dynamic";

const toDraft = (f: OfferFields) => ({
  title: f.title, summary: f.summary, price: f.price, originalPrice: f.originalPrice, validityDays: f.validityDays, category: f.category, zone: f.zone,
  images: offerImages(f), publishAt: f.publishAt, includes: f.includes.join("\n"), conditions: f.conditions.join("\n"), days: f.days, stock: f.stock,
});

export default async function NewOffer({ searchParams }: PageProps<"/panel/ofertas/nueva">) {
  const { vendor } = await vendorContext("/panel/ofertas/nueva");
  if (!vendorCanSell(vendor)) redirect("/panel/ofertas");
  const sp = await searchParams;
  const subs = (await list("offer")).filter((o) => o.vendorSlug === vendor.slug);

  // ?editar=<live offer id>: the change becomes a pending revision (the live offer stays as it is).
  const live = typeof sp.editar === "string" ? findOffer(Number(sp.editar)) : undefined;
  const editing = live && live.vendor === vendor.slug && live.status !== "archivada" ? live : undefined;
  const openRevision = editing ? subs.find((o) => o.revisionOf === editing.id && o.status === "pendiente") : undefined;
  // ?reenviar=<submission id>: fix a rejected submission and send it again.
  const rejected = typeof sp.reenviar === "string" ? subs.find((o) => o.id === sp.reenviar && o.status === "rechazada") : undefined;

  const rejectedLive = rejected?.revisionOf ? findOffer(rejected.revisionOf) : undefined;
  const initial = openRevision ? toDraft(openRevision) : editing ? toDraft(offerFields(editing)) : rejected ? toDraft(rejected) : undefined;
  const title = editing ? "Editar oferta publicada" : rejected ? "Corregir y reenviar" : "Nueva oferta";
  const sub = editing
    ? "Los cambios pasan por revisión. Mientras tanto la oferta sigue online tal y como está; los bonos ya vendidos no cambian."
    : rejected
      ? `Corrige lo que te indicamos${rejected.note ? `: «${rejected.note}»` : ""} y vuelve a enviarla.`
      : "Rellena los datos. Revisamos cada oferta antes de publicarla (normalmente en el día).";
  return (
    <>
      <PageHead title={title} sub={sub} />
      {openRevision && <p className="mb-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">Ya tienes cambios en revisión para esta oferta. Si los envías de nuevo, sustituyen a los anteriores.</p>}
      <OfferEditor
        vendorName={vendor.name}
        defaultCategory={vendor.category}
        defaultZone={vendor.zone}
        categories={categories.map((c) => ({ value: c.slug, label: c.name }))}
        zones={zones.map((z) => ({ value: z.slug, label: z.name }))}
        initial={initial}
        revisionOf={editing?.id}
        resubmit={rejected?.id}
        uploads={supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY}
        canSchedule={!(editing && onSale(editing)) && !(rejectedLive && onSale(rejectedLive))}
      />
    </>
  );
}
