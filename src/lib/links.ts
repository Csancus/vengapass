// Contextual internal links (keyword anchors) between public pages. Only indexable targets: the same rules
// as the pages' own robots meta and the sitemap (thin zone × category pages and untranslated pages are noindex).
import type { Lang } from "./i18n/config";
import { COMMON } from "./i18n/common";
import { catalogLangs, hasCatalogText, landingLangs, findLandingEs } from "./i18n/localize";
import { lp } from "./i18n/paths";
import { zoneGuideLangs } from "./data/zone-guides";
import { MIN_OFFERS_INDEX, allCategories, allZones, filterOffers } from "./queries";

export type NavLink = { href: string; label: string };

export const zoneIndexable = (zone: string, lang: Lang) => zoneGuideLangs(zone).includes(lang) && hasCatalogText("zones", zone, lang);
export const categoryIndexable = (cat: string, lang: Lang) => catalogLangs("categories", cat).includes(lang);
/** Zone × category listings are indexed only with at least MIN_OFFERS_INDEX offers. */
export const zoneCatIndexable = (zone: string, cat: string, lang: Lang) =>
  categoryIndexable(cat, lang) && filterOffers({ zona: zone, categoria: cat }, lang).length >= MIN_OFFERS_INDEX;
export const landingIndexable = (esSlug: string, lang: Lang) => landingLangs(esSlug).includes(lang);

/** "Restaurantes en Costa Adeje" links for the indexable categories of a zone (most offers first). */
export function zoneCategoryLinks(lang: Lang, zone: { slug: string; name: string }, max = 6, except?: string): NavLink[] {
  const t = COMMON[lang];
  return allCategories(lang)
    .filter((c) => c.slug !== except && zoneCatIndexable(zone.slug, c.slug, lang))
    .map((c) => ({ c, n: filterOffers({ zona: zone.slug, categoria: c.slug }, lang).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map(({ c }) => ({ href: lp(lang, `/tenerife/${zone.slug}/${c.slug}`), label: t.catIn(c.name, zone.name) }));
}

/** Top zones for a category: zone × category pages when indexable, by number of offers. */
export function categoryZoneLinks(lang: Lang, cat: { slug: string; name: string }, max = 6, except?: string): NavLink[] {
  const t = COMMON[lang];
  return allZones(lang)
    .filter((z) => z.slug !== except && zoneCatIndexable(z.slug, cat.slug, lang))
    .map((z) => ({ z, n: filterOffers({ zona: z.slug, categoria: cat.slug }, lang).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map(({ z }) => ({ href: lp(lang, `/tenerife/${z.slug}/${cat.slug}`), label: t.catIn(cat.name, z.name) }));
}

/** "Planes en Los Cristianos" links to zone pages (given order, indexable only). */
export function zoneLinks(lang: Lang, slugs: string[], max = 4): NavLink[] {
  const t = COMMON[lang];
  const zs = allZones(lang);
  return slugs
    .map((s) => zs.find((z) => z.slug === s))
    .filter((z): z is NonNullable<typeof z> => !!z && zoneIndexable(z.slug, lang))
    .slice(0, max)
    .map((z) => ({ href: lp(lang, `/tenerife/${z.slug}`), label: t.plansIn(z.name) }));
}

/** Zones with the most offers in a list of offers (for landings and guides). */
export function topZonesOf(offers: { zones: string[] }[], max = 4): string[] {
  const n = new Map<string, number>();
  for (const o of offers) for (const z of o.zones) n.set(z, (n.get(z) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1]).slice(0, max).map(([z]) => z);
}

/** "Restaurantes en Tenerife" links to category pages. */
export function categoryLinks(lang: Lang, slugs?: string[], max = 6): NavLink[] {
  const t = COMMON[lang];
  return allCategories(lang)
    .filter((c) => (!slugs || slugs.includes(c.slug)) && categoryIndexable(c.slug, lang))
    .slice(0, max)
    .map((c) => ({ href: lp(lang, `/categoria-producto/${c.slug}`), label: t.catTenerife(c.name) }));
}

/** Landing links by Spanish slug, anchored with the landing's H1 (its keyword). */
export function landingLinks(lang: Lang, esSlugs: string[], max = 3): NavLink[] {
  return esSlugs
    .filter((s) => landingIndexable(s, lang))
    .map((s) => findLandingEs(lang, s))
    .filter((l): l is NonNullable<typeof l> => !!l)
    .slice(0, max)
    .map((l) => ({ href: lp(lang, `/${l.esSlug}`), label: l.h1 }));
}

/** Zone slugs with the most live offers. */
export const topZones = (lang: Lang, max = 4) =>
  allZones(lang)
    .map((z) => ({ s: z.slug, n: filterOffers({ zona: z.slug }, lang).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map((x) => x.s);

/** Shared "explore" blocks (categories, top zones, intent landings) for editorial pages such as the blog. */
export function exploreGroups(lang: Lang, opts: { categories?: string[]; zones?: string[] } = {}) {
  const t = COMMON[lang];
  return [
    { title: t.categories, links: categoryLinks(lang, opts.categories?.length ? opts.categories : undefined, 4) },
    { title: t.zonesTitle, links: zoneLinks(lang, opts.zones?.length ? opts.zones : topZones(lang, 4), 4) },
    { title: t.keepExploring, links: landingLinks(lang, ["que-hacer-en-tenerife", "donde-comer-en-tenerife", "regalos-tenerife"], 3) },
  ];
}
