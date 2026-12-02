import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import { discount, filterOffers, getZone } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => zones.map((z) => ({ zona: z.slug }));

export async function generateMetadata({ params }: PageProps<"/tenerife/[zona]">): Promise<Metadata> {
  const z = getZone((await params).zona);
  if (!z) return {};
  const list = filterOffers({ zona: z.slug });
  const max = list.length ? Math.max(...list.map(discount)) : 0;
  return {
    title: `Qué hacer en ${z.name}: ofertas${max ? ` hasta -${max}%` : ""}`,
    description: `${z.intro} Restaurantes, actividades y spa con descuento en ${z.name}.`,
    alternates: { canonical: `/tenerife/${z.slug}` },
  };
}

export default async function ZonePage({ params }: PageProps<"/tenerife/[zona]">) {
  const z = getZone((await params).zona);
  if (!z) notFound();
  const list = filterOffers({ zona: z.slug });
  const cats = categories.filter((c) => list.some((o) => o.category === c.slug));
  return (
    <>
      <ListingHero
        crumbs={[{ href: "/", label: "Inicio" }, { href: "/ofertas-tenerife", label: "Tenerife" }, { label: z.name }]}
        title={`Qué hacer en ${z.name}`}
        intro={z.intro}
        image={z.image}
        count={list.length}
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-black/60">
          {z.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-magenta-500" />{h}</li>
          ))}
        </ul>
        {cats.length > 0 && <ChipLinks items={cats.map((c) => ({ href: `/tenerife/${z.slug}/${c.slug}`, label: `${c.emoji} ${c.label}` }))} />}
      </ListingHero>
      <ListingBody
        offers={list}
        emptyText={`Estamos sumando negocios en ${z.name}.`}
        related={[
          { title: `Zona ${z.area.toLowerCase()}`, links: zones.filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => ({ href: `/tenerife/${x.slug}`, label: x.name })) },
          { title: "Otras zonas", links: zones.filter((x) => x.area !== z.area).map((x) => ({ href: `/tenerife/${x.slug}`, label: x.name })) },
        ]}
      />
    </>
  );
}
