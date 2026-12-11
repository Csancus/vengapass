import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories, zones } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { zoneCatGuide } from "@/lib/data/zone-category-guides";
import { districtGuide, districtGuideLangs, districts, getDistrict, districtsOf, type District } from "@/lib/data/zone-guides";
import { GuideSections } from "@/components/zone-guide";
import { OfferMap } from "@/components/map";
import { categoryLinks, categoryZoneLinks, zoneCatIndexable, zoneCategoryLinks, zoneLinks } from "@/lib/links";
import type { Zone } from "@/lib/types";
import { MIN_OFFERS_INDEX, allCategories, allZones, filterOffers, getCategory, getZone } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    listH2: (c: string, z: string) => `${c} en ${z} con descuento`,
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
    listH2: (c: string, z: string) => `${c} in ${z} at a discount`,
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
  fr: {
    home: "Accueil",
    listH2: (c: string, z: string) => `${c} à prix réduit à ${z}`,
    title: (c: string, z: string) => `${c} à ${z} : offres et réductions`,
    desc: (c: string, z: string) => `${c} à ${z}, Tenerife : les bons plans du moment. Achetez votre bon en ligne et payez moins cher.`,
    h1: (c: string, z: string) => `${c} à ${z}`,
    intro: (intro: string, z: string) => `${intro} Notre sélection d’offres à ${z}.`,
    empty: (c: string, z: string) => `Pas encore d’offre dans la catégorie « ${c} » à ${z}.`,
    otherZones: (c: string) => `${c} dans d’autres zones`,
    more: "Plus",
    allIn: (z: string) => `Toutes les offres à ${z}`,
    inTenerife: (c: string) => `${c} à Tenerife`,
  },
  de: {
    home: "Startseite",
    listH2: (c: string, z: string) => `${c} in ${z} mit Rabatt`,
    title: (c: string, z: string) => `${c} in ${z}: Angebote und Rabatte`,
    desc: (c: string, z: string) => `${c} in ${z}, Teneriffa: aktuelle Angebote. Gutschein online kaufen und weniger zahlen.`,
    h1: (c: string, z: string) => `${c} in ${z}`,
    intro: (intro: string, z: string) => `${intro} Ausgewählte Angebote in ${z}.`,
    empty: (c: string, z: string) => `Noch keine Angebote in der Kategorie „${c}“ in ${z}.`,
    otherZones: (c: string) => `${c} in anderen Regionen`,
    more: "Mehr",
    allIn: (z: string) => `Alles in ${z}`,
    inTenerife: (c: string) => `${c} auf Teneriffa`,
  },
  it: {
    home: "Home",
    listH2: (c: string, z: string) => `${c} a ${z} in offerta`,
    title: (c: string, z: string) => `${c} a ${z}: offerte e sconti`,
    desc: (c: string, z: string) => `${c} a ${z}, Tenerife: le migliori offerte. Compra il buono online e paga meno.`,
    h1: (c: string, z: string) => `${c} a ${z}`,
    intro: (intro: string, z: string) => `${intro} Offerte selezionate a ${z}.`,
    empty: (c: string, z: string) => `Ancora nessuna offerta nella categoria «${c}» a ${z}.`,
    otherZones: (c: string) => `${c} in altre zone`,
    more: "Altro",
    allIn: (z: string) => `Tutte le offerte a ${z}`,
    inTenerife: (c: string) => `${c} a Tenerife`,
  },
  ru: {
    home: "Главная",
    listH2: (c: string, z: string) => `${c} в ${z} со скидкой`,
    title: (c: string, z: string) => `${c} в ${z}: предложения и скидки`,
    desc: (c: string, z: string) => `${c} в ${z}, Тенерифе: выгодные предложения. Оформите купон онлайн и платите меньше.`,
    h1: (c: string, z: string) => `${c} в ${z}`,
    intro: (intro: string, z: string) => `${intro} Избранные предложения в ${z}.`,
    empty: (c: string, z: string) => `В категории «${c}» в ${z} пока нет предложений.`,
    otherZones: (c: string) => `${c} в других районах`,
    more: "Ещё",
    allIn: (z: string) => `Всё в ${z}`,
    inTenerife: (c: string) => `${c} на Тенерифе`,
  },
};

/**
 * Russian zone names: the catalogue keeps the Latin spelling, but RU titles and headings need Cyrillic.
 * `in` is the prepositional form used after «в».
 */
const RU_ZONE: Record<string, { name: string; in: string }> = {
  "costa-adeje": { name: "Коста-Адехе", in: "Коста-Адехе" },
  "los-cristianos": { name: "Лос-Кристианос", in: "Лос-Кристианосе" },
  "playa-de-las-americas": { name: "Плайя-де-лас-Америкас", in: "Плайя-де-лас-Америкас" },
  "los-gigantes": { name: "Лос-Гигантес", in: "Лос-Гигантесе" },
  "el-medano": { name: "Эль-Медано", in: "Эль-Медано" },
  teide: { name: "Национальный парк Тейде", in: "национальном парке Тейде" },
  "puerto-de-la-cruz": { name: "Пуэрто-де-ла-Крус", in: "Пуэрто-де-ла-Крусе" },
  "la-orotava": { name: "Ла-Оротава", in: "Ла-Оротаве" },
  garachico: { name: "Гарачико", in: "Гарачико" },
  "santa-cruz-de-tenerife": { name: "Санта-Крус-де-Тенерифе", in: "Санта-Крус-де-Тенерифе" },
  "la-laguna": { name: "Ла-Лагуна", in: "Ла-Лагуне" },
  anaga: { name: "Анага", in: "Анаге" },
};

/** Zone name for labels (`name`) and inside the T/DT templates (`in`: prepositional case in Russian). */
function zoneNames(z: Zone, lang: Lang) {
  const ru = lang === "ru" ? RU_ZONE[z.slug] : undefined;
  return { name: ru?.name ?? z.name, in: ru?.in ?? z.name };
}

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
    const g = districtGuide(d, lang).guide;
    return pageMeta({ lang, esPath: `/tenerife/${z.slug}/${d.slug}`, langs: districtGuideLangs(d), title: g.metaTitle, description: clip(g.metaDesc), image: d.image });
  }
  const c = getCategory(categoria, lang);
  if (!z || !c) return {};
  const n = filterOffers({ zona, categoria }, lang).length;
  const g = zoneCatGuide(z.slug, c.slug, lang);
  const zn = zoneNames(z, lang).in;
  return pageMeta({
    lang,
    esPath: `/tenerife/${z.slug}/${c.slug}`,
    title: g?.metaTitle ?? T[lang].title(c.name, zn),
    description: clip(g?.metaDesc ?? T[lang].desc(c.name, zn), 158),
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
  const g = zoneCatGuide(z.slug, c.slug, lang);
  const zn = zoneNames(z, lang);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, `/tenerife/${z.slug}`), label: zn.name }, { label: c.name }]}
        title={t.h1(c.name, zn.in)}
        intro={g?.lead ?? t.intro(c.intro, zn.in)}
        image={list[0]?.images[0] ?? c.image}
        count={list.length}
      >
        <ChipLinks items={allCategories(lang).filter((x) => x.slug === c.slug || zoneCatIndexable(z.slug, x.slug, lang)).map((x) => ({ href: lp(lang, `/tenerife/${z.slug}/${x.slug}`), label: `${x.emoji} ${x.label}` }))} active={lp(lang, `/tenerife/${z.slug}/${c.slug}`)} />
      </ListingHero>
      <ListingBody
        lang={lang}
        heading={t.listH2(c.name, zn.in)}
        offers={list}
        emptyText={t.empty(c.name, zn.in)}
        faq={g?.faq}
        related={[
          { title: t.otherZones(c.name), links: categoryZoneLinks(lang, c, 5, z.slug) },
          { title: t.more, links: [...zoneLinks(lang, [z.slug], 1), ...categoryLinks(lang, [c.slug], 1), ...zoneCategoryLinks(lang, z, 2, c.slug)] },
        ]}
      >
        {g && <GuideSections sections={g.sections} lang={lang} />}
      </ListingBody>
    </>
  );
}

const DT = {
  es: { home: "Inicio", guide: (d: string) => `Guía de ${d}`, nearby: (z: string) => `Ofertas en ${z}`, others: (z: string) => `Otras zonas de ${z}`, more: "Más", allIn: (z: string) => `Todo en ${z}`, empty: (z: string) => `Estamos sumando negocios en ${z}.` },
  en: { home: "Home", guide: (d: string) => `${d} guide`, nearby: (z: string) => `Deals in ${z}`, others: (z: string) => `Other areas of ${z}`, more: "More", allIn: (z: string) => `Everything in ${z}`, empty: (z: string) => `We are adding businesses in ${z}.` },
  fr: { home: "Accueil", guide: (d: string) => `Guide de ${d}`, nearby: (z: string) => `Offres à ${z}`, others: (z: string) => `Autres secteurs de ${z}`, more: "Plus", allIn: (z: string) => `Toutes les offres à ${z}`, empty: (z: string) => `De nouveaux établissements arrivent bientôt à ${z}.` },
  de: { home: "Startseite", guide: (d: string) => `Reiseführer für ${d}`, nearby: (z: string) => `Angebote in ${z}`, others: (z: string) => `Weitere Ortsteile von ${z}`, more: "Mehr", allIn: (z: string) => `Alles in ${z}`, empty: (z: string) => `Wir nehmen gerade weitere Anbieter in ${z} auf.` },
  it: { home: "Home", guide: (d: string) => `Guida a ${d}`, nearby: (z: string) => `Offerte a ${z}`, others: (z: string) => `Altre zone di ${z}`, more: "Altro", allIn: (z: string) => `Tutte le offerte a ${z}`, empty: (z: string) => `Presto nuovi locali anche a ${z}.` },
  ru: { home: "Главная", guide: (d: string) => `Путеводитель: ${d}`, nearby: (z: string) => `Предложения в ${z}`, others: (z: string) => `Другие районы: ${z}`, more: "Ещё", allIn: (z: string) => `Всё в ${z}`, empty: (z: string) => `Мы добавляем новые заведения в ${z}.` },
};

/** District of a zone (e.g. La Caleta in Costa Adeje): guide text, the zone's offers, FAQ and links. */
function DistrictPage({ lang, zone: z, district: d }: { lang: Lang; zone: Zone; district: District }) {
  const t = DT[lang];
  const g = districtGuide(d, lang).guide;
  const list = filterOffers({ zona: z.slug }, lang);
  const zn = zoneNames(z, lang);
  const siblings = districtsOf(z.slug).filter((x) => x.slug !== d.slug && districtGuideLangs(x).includes(lang));
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/ofertas-tenerife"), label: "Tenerife" }, { href: lp(lang, `/tenerife/${z.slug}`), label: zn.name }, { label: d.name }]}
        title={g.h1}
        intro={g.lead}
        image={d.image}
        count={list.length}
      >
        <ChipLinks items={allCategories(lang).filter((c) => zoneCatIndexable(z.slug, c.slug, lang)).map((c) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: `${c.emoji} ${c.label}` }))} />
      </ListingHero>
      <GuideSections sections={g.sections} lang={lang} title={t.guide(d.name)} />
      {d.center && (
        <section className="container-x">
          <OfferMap className="h-64" center={d.center} zoom={15} label={d.name} pins={[]} />
        </section>
      )}
      <div className="container-x pt-10">
        <h2 className="text-2xl font-extrabold">{t.nearby(zn.in)}</h2>
      </div>
      <ListingBody
        lang={lang}
        offers={list}
        emptyText={t.empty(zn.in)}
        faq={g.faq}
        related={[
          { title: t.others(zn.name), links: siblings.map((x) => ({ href: lp(lang, `/tenerife/${z.slug}/${x.slug}`), label: x.name })) },
          { title: t.more, links: [...zoneLinks(lang, [z.slug, ...allZones(lang).filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => x.slug)], 3), ...zoneCategoryLinks(lang, z, 3)] },
        ]}
      />
    </>
  );
}
