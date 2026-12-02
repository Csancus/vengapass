import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories } from "@/lib/data/catalog";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
import { allCategories, allZones, filterOffers, getCategory } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    inZone: (c: string, z: string) => `${c} en ${z}`,
    byZone: (c: string) => `${c} por zona`,
    moreIdeas: "Más ideas",
    gifts: "Regalos",
    couples: "En pareja",
    thingsToDo: "Qué hacer en Tenerife",
  },
  en: {
    home: "Home",
    inZone: (c: string, z: string) => `${c} in ${z}`,
    byZone: (c: string) => `${c} by area`,
    moreIdeas: "More ideas",
    gifts: "Gifts",
    couples: "As a couple",
    thingsToDo: "Things to do in Tenerife",
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/categoria-producto/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const c = getCategory(slug, lang);
  if (!c) return {};
  return {
    title: c.seoTitle,
    description: c.intro,
    alternates: alternates(lang, `/categoria-producto/${c.slug}`),
    openGraph: { locale: OG_LOCALE[lang] },
  };
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/categoria-producto/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const c = getCategory(slug, lang);
  if (!c) notFound();
  const list = filterOffers({ categoria: c.slug }, lang);
  const zoneLinks = allZones(lang)
    .filter((z) => list.some((o) => o.zones.includes(z.slug)))
    .map((z) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: t.inZone(c.name, z.name) }));
  return (
    <>
      <ListingHero lang={lang} crumbs={[{ href: lp(lang, "/"), label: t.home }, { label: c.name }]} title={c.h1} intro={c.intro} image={c.image} count={list.length}>
        <ChipLinks items={allCategories(lang).map((x) => ({ href: lp(lang, `/categoria-producto/${x.slug}`), label: `${x.emoji} ${x.label}` }))} active={lp(lang, `/categoria-producto/${c.slug}`)} />
      </ListingHero>
      <ListingBody
        lang={lang}
        offers={list}
        related={[
          { title: t.byZone(c.name), links: zoneLinks },
          {
            title: t.moreIdeas,
            links: [
              { href: lp(lang, "/regalos-tenerife"), label: t.gifts },
              { href: lp(lang, "/planes-en-pareja-tenerife"), label: t.couples },
              { href: lp(lang, "/que-hacer-en-tenerife"), label: t.thingsToDo },
            ],
          },
        ]}
      />
    </>
  );
}
