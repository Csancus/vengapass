import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
import { MIN_OFFERS_INDEX, allCategories, allZones, filterOffers, getCategory, getZone } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    title: (c: string, z: string) => `${c} en ${z}: ofertas y descuentos`,
    desc: (c: string, z: string) => `Ofertas de ${c.toLowerCase()} en ${z}, Tenerife. Compra el bono online y paga menos.`,
    h1: (c: string, z: string) => `${c} en ${z}`,
    intro: (intro: string, z: string) => `${intro} Ofertas seleccionadas en ${z}.`,
    empty: (c: string, z: string) => `Aún no hay ofertas de ${c.toLowerCase()} en ${z}.`,
    otherZones: (c: string) => `${c} en otras zonas`,
    more: "Más",
    allIn: (z: string) => `Todo en ${z}`,
    inTenerife: (c: string) => `${c} en Tenerife`,
  },
  en: {
    home: "Home",
    title: (c: string, z: string) => `${c} in ${z}: deals and discounts`,
    desc: (c: string, z: string) => `${c} deals in ${z}, Tenerife. Buy the voucher online and pay less.`,
    h1: (c: string, z: string) => `${c} in ${z}`,
    intro: (intro: string, z: string) => `${intro} Selected deals in ${z}.`,
    empty: (c: string, z: string) => `No ${c.toLowerCase()} deals in ${z} yet.`,
    otherZones: (c: string) => `${c} in other areas`,
    more: "More",
    allIn: (z: string) => `Everything in ${z}`,
    inTenerife: (c: string) => `${c} in Tenerife`,
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => zones.flatMap((z) => categories.map((c) => ({ zona: z.slug, categoria: c.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/[zona]/[categoria]">): Promise<Metadata> {
  const { lang: l, zona, categoria } = await params;
  const lang = l as Lang;
  const z = getZone(zona, lang);
  const c = getCategory(categoria, lang);
  if (!z || !c) return {};
  const n = filterOffers({ zona, categoria }, lang).length;
  return {
    title: T[lang].title(c.name, z.name),
    description: T[lang].desc(c.name, z.name),
    alternates: alternates(lang, `/tenerife/${z.slug}/${c.slug}`),
    openGraph: { locale: OG_LOCALE[lang] },
    // Thin pages stay out of the index until they have enough offers.
    ...(n < MIN_OFFERS_INDEX ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ZoneCategoryPage({ params }: PageProps<"/[lang]/tenerife/[zona]/[categoria]">) {
  const { lang: l, zona, categoria } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const z = getZone(zona, lang);
  const c = getCategory(categoria, lang);
  if (!z || !c) notFound();
  const list = filterOffers({ zona, categoria }, lang);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, `/tenerife/${z.slug}`), label: z.name }, { label: c.name }]}
        title={t.h1(c.name, z.name)}
        intro={t.intro(c.intro, z.name)}
        image={list[0]?.images[0] ?? c.image}
        count={list.length}
      >
        <ChipLinks items={allCategories(lang).map((x) => ({ href: lp(lang, `/tenerife/${z.slug}/${x.slug}`), label: `${x.emoji} ${x.label}` }))} active={lp(lang, `/tenerife/${z.slug}/${c.slug}`)} />
      </ListingHero>
      <ListingBody
        lang={lang}
        offers={list}
        emptyText={t.empty(c.name, z.name)}
        related={[
          { title: t.otherZones(c.name), links: allZones(lang).filter((x) => x.slug !== z.slug).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}/${c.slug}`), label: x.name })) },
          { title: t.more, links: [{ href: lp(lang, `/tenerife/${z.slug}`), label: t.allIn(z.name) }, { href: lp(lang, `/categoria-producto/${c.slug}`), label: t.inTenerife(c.name) }] },
        ]}
      />
    </>
  );
}
