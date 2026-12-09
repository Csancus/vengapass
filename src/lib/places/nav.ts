import "server-only";
import { COMMON } from "../i18n/common";
import type { Lang } from "../i18n/config";
import { lp } from "../i18n/paths";
import { islandIndexable, landingIndexable, placeIndexable, placeName, top10IndexIndexable } from "../links";
import { SITE } from "../queries";
import { ancestors, getImage, getPlace, hubPath } from "./data";
import { PT } from "./i18n";

export type Crumb = { href?: string; label: string };

export const absUrl = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;
export const imageUrl = (key: string | null | undefined) => {
  const img = getImage(key);
  return img ? absUrl(img.file) : undefined;
};

/** Home crumb plus "Tenerife": the island hub where it is indexable, else the Tenerife deals landing. */
export function baseCrumbs(lang: Lang): Crumb[] {
  const home = { href: lp(lang, "/"), label: COMMON[lang].crumbHome };
  if (islandIndexable(lang)) return [home, { href: lp(lang, "/tenerife"), label: PT[lang].tenerife }];
  if (landingIndexable("ofertas-tenerife", lang)) return [home, { href: lp(lang, "/ofertas-tenerife"), label: PT[lang].tenerife }];
  return [home];
}

/** Region › municipality crumbs above a place (indexable ancestors only, so every crumb is a real link). */
export function ancestorCrumbs(lang: Lang, slug: string): Crumb[] {
  const p = getPlace(slug);
  if (!p) return [];
  return ancestors(p)
    .filter((a) => placeIndexable(a.slug, lang))
    .map((a) => ({ href: lp(lang, hubPath(a.slug)), label: placeName(a.slug, lang) }));
}

/** Inicio › Tenerife › Región › Municipio › <current>. */
export const placeCrumbs = (lang: Lang, slug: string, current: string): Crumb[] => [...baseCrumbs(lang), ...ancestorCrumbs(lang, slug), { label: current }];

export const top10Crumbs = (lang: Lang, current?: string): Crumb[] =>
  current
    ? [...baseCrumbs(lang), ...(top10IndexIndexable(lang) ? [{ href: lp(lang, "/tenerife/top-10"), label: PT[lang].top10 }] : []), { label: current }]
    : [...baseCrumbs(lang), { label: PT[lang].top10 }];
