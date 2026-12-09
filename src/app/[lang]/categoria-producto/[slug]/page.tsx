import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { categories } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { catalogLangs } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";
import { categoryZoneLinks, landingLinks } from "@/lib/links";
import { allCategories, filterOffers, getCategory } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    listH2: (c: string) => `${c} en Tenerife con descuento`,
    inZone: (c: string, z: string) => `${c} en ${z}`,
    byZone: (c: string) => `${c} por zona`,
    moreIdeas: "Más ideas",
    gifts: "Regalos",
    couples: "En pareja",
    thingsToDo: "Qué hacer en Tenerife",
  },
  en: {
    home: "Home",
    listH2: (c: string) => `${c} in Tenerife at a discount`,
    inZone: (c: string, z: string) => `${c} in ${z}`,
    byZone: (c: string) => `${c} by area`,
    moreIdeas: "More ideas",
    gifts: "Gifts",
    couples: "As a couple",
    thingsToDo: "Things to do in Tenerife",
  },
  fr: {
    home: "Accueil",
    listH2: (c: string) => `${c} à prix réduit à Tenerife`,
    inZone: (c: string, z: string) => `${c} à ${z}`,
    byZone: (c: string) => `${c} par zone`,
    moreIdeas: "Plus d’idées",
    gifts: "Cadeaux",
    couples: "En couple",
    thingsToDo: "Que faire à Tenerife",
  },
  de: {
    home: "Startseite",
    listH2: (c: string) => `${c} auf Teneriffa mit Rabatt`,
    inZone: (c: string, z: string) => `${c} in ${z}`,
    byZone: (c: string) => `${c} nach Gegend`,
    moreIdeas: "Weitere Ideen",
    gifts: "Geschenke",
    couples: "Zu zweit",
    thingsToDo: "Unternehmungen auf Teneriffa",
  },
  it: {
    home: "Home",
    listH2: (c: string) => `${c} a Tenerife in offerta`,
    inZone: (c: string, z: string) => `${c} a ${z}`,
    byZone: (c: string) => `${c} per zona`,
    moreIdeas: "Altre idee",
    gifts: "Regali",
    couples: "In coppia",
    thingsToDo: "Cosa fare a Tenerife",
  },
  ru: {
    home: "Главная",
    listH2: (c: string) => `${c} на Тенерифе со скидкой`,
    inZone: (c: string, z: string) => `${c}: ${z}`,
    byZone: (c: string) => `${c} по районам`,
    moreIdeas: "Ещё идеи",
    gifts: "Подарки",
    couples: "Для двоих",
    thingsToDo: "Чем заняться на Тенерифе",
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/categoria-producto/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const c = getCategory(slug, lang);
  if (!c) return {};
  return pageMeta({ lang, esPath: `/categoria-producto/${c.slug}`, langs: catalogLangs("categories", c.slug), title: c.seoTitle, description: clip(c.intro), image: c.image });
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/categoria-producto/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const c = getCategory(slug, lang);
  if (!c) notFound();
  const list = filterOffers({ categoria: c.slug }, lang);
  // Top zones for this category (only zone × category pages with enough offers to be indexed).
  const zoneLinks = categoryZoneLinks(lang, c, 6);
  return (
    <>
      <ListingHero lang={lang} crumbs={[{ href: lp(lang, "/"), label: t.home }, { label: c.name }]} title={c.h1} intro={c.intro} image={c.image} count={list.length}>
        <ChipLinks items={allCategories(lang).map((x) => ({ href: lp(lang, `/categoria-producto/${x.slug}`), label: `${x.emoji} ${x.label}` }))} active={lp(lang, `/categoria-producto/${c.slug}`)} />
      </ListingHero>
      <ListingBody
        lang={lang}
        heading={t.listH2(c.name)}
        offers={list}
        related={[
          { title: t.byZone(c.name), links: zoneLinks },
          {
            title: t.moreIdeas,
            links: landingLinks(lang, ["que-hacer-en-tenerife", "regalos-tenerife", "planes-en-pareja-tenerife"]),
          },
        ]}
      />
    </>
  );
}
