import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import { filterOffers, getCategory } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/categoria-producto/[slug]">): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: c.seoTitle, description: c.intro, alternates: { canonical: `/categoria-producto/${c.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/categoria-producto/[slug]">) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const list = filterOffers({ categoria: c.slug });
  const zoneLinks = zones
    .filter((z) => list.some((o) => o.zones.includes(z.slug)))
    .map((z) => ({ href: `/tenerife/${z.slug}/${c.slug}`, label: `${c.name} en ${z.name}` }));
  return (
    <>
      <ListingHero crumbs={[{ href: "/", label: "Inicio" }, { label: c.name }]} title={c.h1} intro={c.intro} image={c.image} count={list.length}>
        <ChipLinks items={categories.map((x) => ({ href: `/categoria-producto/${x.slug}`, label: `${x.emoji} ${x.label}` }))} active={`/categoria-producto/${c.slug}`} />
      </ListingHero>
      <ListingBody
        offers={list}
        related={[
          { title: `${c.name} por zona`, links: zoneLinks },
          { title: "Más ideas", links: [{ href: "/regalos-tenerife", label: "Regalos" }, { href: "/planes-en-pareja-tenerife", label: "En pareja" }, { href: "/que-hacer-en-tenerife", label: "Qué hacer en Tenerife" }] },
        ]}
      />
    </>
  );
}
