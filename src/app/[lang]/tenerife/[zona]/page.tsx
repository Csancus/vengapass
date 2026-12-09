import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { hasCatalogText } from "@/lib/i18n/localize";
import { districtGuideLangs, districtsOf, zoneGuide, zoneGuideLangs } from "@/lib/data/zone-guides";
import { zoneCatIndexable, zoneCategoryLinks, zoneLinks } from "@/lib/links";
import { GuideSections } from "@/components/zone-guide";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { OfferMap } from "@/components/map";
import { ZONE_CENTER } from "@/lib/data/geo";
import { offerPins } from "@/lib/map-pins";

import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { zones } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { allCategories, allZones, discount, filterOffers, getZone } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    byCategory: (z: string) => `Ofertas en ${z} por categoría`,
    listH2: (z: string) => `Ofertas y planes en ${z} esta semana`,
    metaTitle: (z: string, max: number) => `Qué hacer en ${z}: ofertas${max ? ` hasta -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurantes, actividades y spa con descuento en ${z}.`,
    h1: (z: string) => `Qué hacer en ${z}`,
    empty: (z: string) => `Estamos sumando negocios en ${z}.`,
    areaZones: (a: string) => `Zona ${a.toLowerCase()}`,
    otherZones: "Otras zonas",
    areas: "Por zonas:",
    areasTitle: (z: string) => `Zonas de ${z}`,
    guide: (z: string) => `Guía de ${z}`,
  },
  en: {
    home: "Home",
    byCategory: (z: string) => `${z} deals by category`,
    listH2: (z: string) => `Deals and things to do in ${z} this week`,
    metaTitle: (z: string, max: number) => `Things to do in ${z}: deals${max ? ` up to -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurants, activities and spas with discounts in ${z}.`,
    h1: (z: string) => `Things to do in ${z}`,
    empty: (z: string) => `We are adding businesses in ${z}.`,
    areaZones: (a: string) => ({ Sur: "South", Norte: "North", Metropolitana: "Metropolitan", Interior: "Inland" } as Record<string, string>)[a] + " area",
    otherZones: "Other areas",
    areas: "By area:",
    areasTitle: (z: string) => `Areas of ${z}`,
    guide: (z: string) => `${z} guide`,
  },
  fr: {
    home: "Accueil",
    byCategory: (z: string) => `Offres à ${z} par catégorie`,
    listH2: (z: string) => `Bons plans et activités à ${z} cette semaine`,
    metaTitle: (z: string, max: number) => `Que faire à ${z} : bons plans${max ? ` jusqu'à -${max} %` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurants, activités et spas à prix réduit à ${z}.`,
    h1: (z: string) => `Que faire à ${z}`,
    empty: (z: string) => `Nous ajoutons de nouveaux établissements à ${z}.`,
    areaZones: (a: string) => ({ Sur: "Sud de l'île", Norte: "Nord de l'île", Metropolitana: "Zone métropolitaine", Interior: "Intérieur de l'île" } as Record<string, string>)[a] ?? `Zone ${a}`,
    otherZones: "Autres zones",
    areas: "Par secteur :",
    areasTitle: (z: string) => `Secteurs de ${z}`,
    guide: (z: string) => `Guide de ${z}`,
  },
  de: {
    home: "Startseite",
    byCategory: (z: string) => `Angebote in ${z} nach Kategorie`,
    listH2: (z: string) => `Angebote und Unternehmungen in ${z} diese Woche`,
    metaTitle: (z: string, max: number) => `Unternehmungen in ${z}: Angebote${max ? ` bis zu -${max} %` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurants, Aktivitäten und Spas mit Rabatt in ${z}.`,
    h1: (z: string) => `Was man in ${z} unternehmen kann`,
    empty: (z: string) => `Wir nehmen gerade weitere Anbieter in ${z} auf.`,
    areaZones: (a: string) => ({ Sur: "Süden der Insel", Norte: "Norden der Insel", Metropolitana: "Metropolregion", Interior: "Inselinneres" } as Record<string, string>)[a] ?? `Region ${a}`,
    otherZones: "Weitere Regionen",
    areas: "Nach Ortsteil:",
    areasTitle: (z: string) => `Ortsteile von ${z}`,
    guide: (z: string) => `${z}-Reiseführer`,
  },
  it: {
    home: "Home",
    byCategory: (z: string) => `Offerte a ${z} per categoria`,
    listH2: (z: string) => `Offerte e cose da fare a ${z} questa settimana`,
    metaTitle: (z: string, max: number) => `Cosa fare a ${z}: offerte${max ? ` fino al -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Ristoranti, attività e spa in sconto a ${z}.`,
    h1: (z: string) => `Cosa fare a ${z}`,
    empty: (z: string) => `Stiamo aggiungendo nuovi locali a ${z}.`,
    areaZones: (a: string) => ({ Sur: "Sud dell'isola", Norte: "Nord dell'isola", Metropolitana: "Area metropolitana", Interior: "Entroterra" } as Record<string, string>)[a] ?? `Zona ${a}`,
    otherZones: "Altre zone",
    areas: "Per zona:",
    areasTitle: (z: string) => `Zone di ${z}`,
    guide: (z: string) => `Guida a ${z}`,
  },
  ru: {
    home: "Главная",
    byCategory: (z: string) => `Предложения в ${z} по категориям`,
    listH2: (z: string) => `Предложения и развлечения в ${z} на этой неделе`,
    metaTitle: (z: string, max: number) => `Чем заняться в ${z}: скидки${max ? ` до -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Рестораны, развлечения и спа со скидкой в ${z}.`,
    h1: (z: string) => `Чем заняться в ${z}`,
    empty: (z: string) => `Мы добавляем новые заведения в ${z}.`,
    areaZones: (a: string) => ({ Sur: "Юг острова", Norte: "Север острова", Metropolitana: "Столичный район", Interior: "Центр острова" } as Record<string, string>)[a] ?? `Район: ${a}`,
    otherZones: "Другие районы",
    areas: "По районам:",
    areasTitle: (z: string) => `Районы: ${z}`,
    guide: (z: string) => `Путеводитель: ${z}`,
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => zones.map((z) => ({ zona: z.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/[zona]">): Promise<Metadata> {
  const { lang: l, zona } = await params;
  const lang = l as Lang;
  const z = getZone(zona, lang);
  if (!z) return {};
  const list = filterOffers({ zona: z.slug }, lang);
  const max = list.length ? Math.max(...list.map(discount)) : 0;
  const g = zoneGuide(z.slug, lang)?.guide;
  return pageMeta({
    lang,
    esPath: `/tenerife/${z.slug}`,
    langs: zoneGuideLangs(z.slug).filter((x) => hasCatalogText("zones", z.slug, x)),
    title: g?.metaTitle ?? T[lang].metaTitle(z.name, max),
    description: clip(g?.metaDesc ?? T[lang].metaDesc(z.intro, z.name)),
    image: z.image,
  });
}

export default async function ZonePage({ params }: PageProps<"/[lang]/tenerife/[zona]">) {
  const { lang: l, zona } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const z = getZone(zona, lang);
  if (!z) notFound();
  const list = filterOffers({ zona: z.slug }, lang);
  // Links only to indexable pages: zone × category with enough offers, translated district guides.
  const cats = allCategories(lang).filter((c) => zoneCatIndexable(z.slug, c.slug, lang));
  const zs = allZones(lang);
  const g = zoneGuide(z.slug, lang)?.guide;
  const subs = districtsOf(z.slug).filter((d) => districtGuideLangs(d).includes(lang));
  const byOffers = (slugs: string[]) => slugs.sort((a, b) => filterOffers({ zona: b }, lang).length - filterOffers({ zona: a }, lang).length);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/ofertas-tenerife"), label: "Tenerife" }, { label: z.name }]}
        title={t.h1(z.name)}
        intro={g?.lead ?? z.intro}
        image={z.image}
        count={list.length}
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-black/60">
          {z.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-magenta-500" />{h}</li>
          ))}
        </ul>
        {cats.length > 0 && <ChipLinks items={cats.map((c) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: `${c.emoji} ${c.label}` }))} />}
        {subs.length > 0 && (
          <p className="mt-4 text-sm text-black/60">
            {t.areas}{" "}
            {subs.map((d, i) => (
              <span key={d.slug}>
                {i > 0 && " · "}
                <Link href={lp(lang, `/tenerife/${z.slug}/${d.slug}`)} className="font-semibold text-brand-600 hover:underline">{d.name}</Link>
              </span>
            ))}
          </p>
        )}
      </ListingHero>
      {list.length > 0 && ZONE_CENTER[z.slug] && (
        <section className="container-x pt-8">
          <OfferMap className="h-72" center={ZONE_CENTER[z.slug]} zoom={13} label={z.name} pins={offerPins(list, lang)} />
        </section>
      )}
      <ListingBody
        lang={lang}
        heading={t.listH2(z.name)}
        offers={list}
        emptyText={t.empty(z.name)}
        faq={g?.faq}
        related={[
          { title: t.byCategory(z.name), links: zoneCategoryLinks(lang, z, 4) },
          { title: t.areaZones(z.area), links: zoneLinks(lang, byOffers(zs.filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => x.slug)), 3) },
          { title: t.otherZones, links: zoneLinks(lang, byOffers(zs.filter((x) => x.area !== z.area).map((x) => x.slug)), 2) },
        ]}
      >
        {g && <GuideSections sections={g.sections} lang={lang} title={t.guide(z.name)} />}
      </ListingBody>
    </>
  );
}
