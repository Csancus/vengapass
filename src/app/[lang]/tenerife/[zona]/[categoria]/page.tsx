import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { districts, getDistrict, districtsOf, type District } from "@/lib/data/zone-guides";
import { GuideSections } from "@/components/zone-guide";
import { OfferMap } from "@/components/map";
import type { Zone } from "@/lib/types";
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
// The second segment is either a category (zone × category listing) or a district of the zone (editorial page).
export const generateStaticParams = () => [
  ...zones.flatMap((z) => categories.map((c) => ({ zona: z.slug, categoria: c.slug }))),
  ...districts.map((d) => ({ zona: d.zone, categoria: d.slug })),
];

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/[zona]/[categoria]">): Promise<Metadata> {
  const { lang: l, zona, categoria } = await params;
  const lang = l as Lang;
  const z = getZone(zona, lang);
  const d = getDistrict(zona, categoria);
  if (z && d) {
    const g = d.guide[lang];
    return pageMeta({ lang, esPath: `/tenerife/${z.slug}/${d.slug}`, title: g.metaTitle, description: clip(g.metaDesc), image: d.image });
  }
  const c = getCategory(categoria, lang);
  if (!z || !c) return {};
  const n = filterOffers({ zona, categoria }, lang).length;
  return pageMeta({
    lang,
    esPath: `/tenerife/${z.slug}/${c.slug}`,
    title: T[lang].title(c.name, z.name),
    description: clip(T[lang].desc(c.name, z.name)),
    // Thin pages stay out of the index until they have enough offers.
    ...(n < MIN_OFFERS_INDEX ? { robots: { index: false, follow: true } } : {}),
  });
}

export default async function ZoneCategoryPage({ params }: PageProps<"/[lang]/tenerife/[zona]/[categoria]">) {
  const { lang: l, zona, categoria } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const z = getZone(zona, lang);
  const d = getDistrict(zona, categoria);
  if (z && d) return <DistrictPage lang={lang} zone={z} district={d} />;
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

const DT = {
  es: { home: "Inicio", nearby: (z: string) => `Ofertas en ${z}`, others: (z: string) => `Otras zonas de ${z}`, more: "Más", allIn: (z: string) => `Todo en ${z}`, empty: (z: string) => `Estamos sumando negocios en ${z}.` },
  en: { home: "Home", nearby: (z: string) => `Deals in ${z}`, others: (z: string) => `Other areas of ${z}`, more: "More", allIn: (z: string) => `Everything in ${z}`, empty: (z: string) => `We are adding businesses in ${z}.` },
};

/** District of a zone (e.g. La Caleta in Costa Adeje): guide text, the zone's offers, FAQ and links. */
function DistrictPage({ lang, zone: z, district: d }: { lang: Lang; zone: Zone; district: District }) {
  const t = DT[lang];
  const g = d.guide[lang];
  const list = filterOffers({ zona: z.slug }, lang);
  const siblings = districtsOf(z.slug).filter((x) => x.slug !== d.slug);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/ofertas-tenerife"), label: "Tenerife" }, { href: lp(lang, `/tenerife/${z.slug}`), label: z.name }, { label: d.name }]}
        title={g.h1}
        intro={g.lead}
        image={d.image}
        count={list.length}
      >
        <ChipLinks items={allCategories(lang).filter((c) => list.some((o) => o.category === c.slug)).map((c) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: `${c.emoji} ${c.label}` }))} />
      </ListingHero>
      <GuideSections sections={g.sections} lang={lang} />
      {d.center && (
        <section className="container-x">
          <OfferMap className="h-64" center={d.center} zoom={15} label={d.name} pins={[]} />
        </section>
      )}
      <div className="container-x pt-10">
        <h2 className="text-2xl font-extrabold">{t.nearby(z.name)}</h2>
      </div>
      <ListingBody
        lang={lang}
        offers={list}
        emptyText={t.empty(z.name)}
        faq={g.faq}
        related={[
          { title: t.others(z.name), links: siblings.map((x) => ({ href: lp(lang, `/tenerife/${z.slug}/${x.slug}`), label: x.name })) },
          { title: t.more, links: [{ href: lp(lang, `/tenerife/${z.slug}`), label: t.allIn(z.name) }, ...allZones(lang).filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}`), label: x.name }))] },
        ]}
      />
    </>
  );
}
