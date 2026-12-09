import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { PlaceMd } from "@/components/places/place-md";
import { categoryGuide } from "@/lib/category-guides";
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
  },
  en: {
    home: "Home",
    listH2: (c: string) => `${c} in Tenerife at a discount`,
    inZone: (c: string, z: string) => `${c} in ${z}`,
    byZone: (c: string) => `${c} by area`,
    moreIdeas: "More ideas",
  },
  fr: {
    home: "Accueil",
    listH2: (c: string) => `${c} à prix réduit à Tenerife`,
    inZone: (c: string, z: string) => `${c} à ${z}`,
    byZone: (c: string) => `${c} par zone`,
    moreIdeas: "Plus d’idées",
  },
  de: {
    home: "Startseite",
    listH2: (c: string) => `${c} auf Teneriffa mit Rabatt`,
    inZone: (c: string, z: string) => `${c} in ${z}`,
    byZone: (c: string) => `${c} nach Gegend`,
    moreIdeas: "Weitere Ideen",
  },
  it: {
    home: "Home",
    listH2: (c: string) => `${c} a Tenerife in offerta`,
    inZone: (c: string, z: string) => `${c} a ${z}`,
    byZone: (c: string) => `${c} per zona`,
    moreIdeas: "Altre idee",
  },
  ru: {
    home: "Главная",
    listH2: (c: string) => `${c} на Тенерифе со скидкой`,
    inZone: (c: string, z: string) => `${c}: ${z}`,
    byZone: (c: string) => `${c} по районам`,
    moreIdeas: "Ещё идеи",
  },
};

/**
 * "More ideas": the intent, gift and residents landings that fit each category (Spanish slugs, first 4 indexable).
 * Also the main internal inlinks of the spa, nightlife, residents and Christmas landings.
 */
const IDEAS: Record<string, string[]> = {
  restaurantes: ["donde-comer-en-tenerife", "ofertas-residentes-canarias", "planes-en-pareja-tenerife", "regalos-tenerife"],
  bebidas: ["que-hacer-en-tenerife-de-noche", "planes-en-pareja-tenerife", "ofertas-residentes-canarias", "regalo-navidad-tenerife"],
  dulces: ["planes-con-ninos-tenerife", "que-hacer-en-tenerife-cuando-llueve", "regalo-navidad-tenerife", "ofertas-residentes-canarias"],
  experiencias: ["que-hacer-en-tenerife", "planes-con-ninos-tenerife", "regalos-tenerife", "ofertas-tenerife"],
  bienestar: ["spa-tenerife", "planes-en-pareja-tenerife", "regalo-navidad-tenerife", "ofertas-residentes-canarias"],
  fiesta: ["que-hacer-en-tenerife-de-noche", "ofertas-residentes-canarias", "planes-en-pareja-tenerife", "regalos-tenerife"],
};
const IDEAS_DEFAULT = ["que-hacer-en-tenerife", "regalos-tenerife", "planes-en-pareja-tenerife"];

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
  // Category guide (content/categories): sections below the offers, then its FAQ (with FAQPage JSON-LD).
  const guide = categoryGuide(c.slug, lang);
  const ctx = `categoria-producto/${c.slug}`;
  return (
    <>
      <ListingHero lang={lang} crumbs={[{ href: lp(lang, "/"), label: t.home }, { label: c.name }]} title={c.h1} intro={c.intro} image={c.image} count={list.length}>
        <ChipLinks items={allCategories(lang).map((x) => ({ href: lp(lang, `/categoria-producto/${x.slug}`), label: `${x.emoji} ${x.label}` }))} active={lp(lang, `/categoria-producto/${c.slug}`)} />
      </ListingHero>
      <ListingBody
        lang={lang}
        heading={t.listH2(c.name)}
        offers={list}
        faq={guide?.faq}
        related={[
          { title: t.byZone(c.name), links: zoneLinks },
          {
            title: t.moreIdeas,
            links: landingLinks(lang, IDEAS[c.slug] ?? IDEAS_DEFAULT, 4),
          },
        ]}
      >
        {guide && (
          <article className="container-x max-w-3xl py-10" data-testid="category-guide">
            <h2 className="text-3xl font-extrabold">{guide.h2}</h2>
            {guide.sections.map((s) => (
              <section key={s.h2}>
                <h2 className="mt-10 text-2xl font-extrabold">{s.h2}</h2>
                <PlaceMd md={s.md} lang={lang} ctx={ctx} />
              </section>
            ))}
          </article>
        )}
      </ListingBody>
    </>
  );
}
