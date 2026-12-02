import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import { MIN_OFFERS_INDEX, filterOffers, getCategory, getZone } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => zones.flatMap((z) => categories.map((c) => ({ zona: z.slug, categoria: c.slug })));

export async function generateMetadata({ params }: PageProps<"/tenerife/[zona]/[categoria]">): Promise<Metadata> {
  const { zona, categoria } = await params;
  const z = getZone(zona);
  const c = getCategory(categoria);
  if (!z || !c) return {};
  const n = filterOffers({ zona, categoria }).length;
  return {
    title: `${c.name} en ${z.name}: ofertas y descuentos`,
    description: `Ofertas de ${c.name.toLowerCase()} en ${z.name}, Tenerife. Compra el bono online y paga menos.`,
    alternates: { canonical: `/tenerife/${z.slug}/${c.slug}` },
    // Thin pages stay out of the index until they have enough offers.
    ...(n < MIN_OFFERS_INDEX ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ZoneCategoryPage({ params }: PageProps<"/tenerife/[zona]/[categoria]">) {
  const { zona, categoria } = await params;
  const z = getZone(zona);
  const c = getCategory(categoria);
  if (!z || !c) notFound();
  const list = filterOffers({ zona, categoria });
  return (
    <>
      <ListingHero
        crumbs={[{ href: "/", label: "Inicio" }, { href: `/tenerife/${z.slug}`, label: z.name }, { label: c.name }]}
        title={`${c.name} en ${z.name}`}
        intro={`${c.intro} Ofertas seleccionadas en ${z.name}.`}
        image={list[0]?.images[0] ?? c.image}
        count={list.length}
      >
        <ChipLinks items={categories.map((x) => ({ href: `/tenerife/${z.slug}/${x.slug}`, label: `${x.emoji} ${x.label}` }))} active={`/tenerife/${z.slug}/${c.slug}`} />
      </ListingHero>
      <ListingBody
        offers={list}
        emptyText={`Aún no hay ofertas de ${c.name.toLowerCase()} en ${z.name}.`}
        related={[
          { title: `${c.name} en otras zonas`, links: zones.filter((x) => x.slug !== z.slug).map((x) => ({ href: `/tenerife/${x.slug}/${c.slug}`, label: x.name })) },
          { title: "Más", links: [{ href: `/tenerife/${z.slug}`, label: `Todo en ${z.name}` }, { href: `/categoria-producto/${c.slug}`, label: `${c.name} en Tenerife` }] },
        ]}
      />
    </>
  );
}
