import { PageHead } from "@/components/dash";
import { categories, zones } from "@/lib/data/catalog";
import { getOfferById } from "@/lib/queries";
import { vendorContext } from "../../data";
import { OfferEditor } from "./editor";

export const metadata = { title: "Editor de oferta" };

export default async function NewOffer({ searchParams }: PageProps<"/panel/ofertas/nueva">) {
  const { vendor } = await vendorContext("/panel/ofertas/nueva");
  const sp = await searchParams;
  const editing = typeof sp.editar === "string" ? getOfferById(Number(sp.editar)) : undefined;
  const initial = editing && editing.vendor === vendor.slug ? editing : undefined;
  return (
    <>
      <PageHead title={initial ? "Editar oferta" : "Nueva oferta"} sub="Rellena los datos. Revisamos cada oferta antes de publicarla (normalmente en el día)." />
      <OfferEditor
        vendorName={vendor.name}
        defaultCategory={vendor.category}
        defaultZone={vendor.zone}
        categories={categories.map((c) => ({ value: c.slug, label: c.name }))}
        zones={zones.map((z) => ({ value: z.slug, label: z.name }))}
        initial={
          initial && {
            title: initial.title,
            summary: initial.summary,
            price: initial.price,
            originalPrice: initial.originalPrice,
            validityDays: initial.validityDays,
            category: initial.category,
            zone: initial.zones[0],
            image: initial.images[0],
            includes: initial.sections.find((s) => s.list)?.list?.join("\n") ?? "",
            conditions: initial.conditions.join("\n"),
          }
        }
      />
    </>
  );
}
