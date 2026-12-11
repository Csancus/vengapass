import type { Lang } from "../i18n/config";
import type { CategorySlug } from "../types";
import type { GuideSection } from "./zone-guides";
import { guides as costaAdeje } from "./zone-category/costa-adeje";
import { guides as losCristianos } from "./zone-category/los-cristianos";
import { guides as americas } from "./zone-category/playa-de-las-americas";
import { guides as laOrotava } from "./zone-category/la-orotava";
import { guides as puertoDeLaCruz } from "./zone-category/puerto-de-la-cruz";
import { guides as santaCruz } from "./zone-category/santa-cruz-de-tenerife";
import { guides as laLaguna } from "./zone-category/la-laguna";

/**
 * Editorial guide for a zone × category listing (/tenerife/[zona]/[categoria]): what this kind of plan
 * looks like in the zone, where, practical tips and a short FAQ. Same rules as zone-guides.ts: plain facts,
 * no invented businesses, prices or opening hours. Links use canonical Spanish paths (lp() localizes them).
 * One file per zone with all six languages; a language without its own text falls back to the generic intro.
 */
export interface ZoneCatGuide {
  /** ≤ 60 characters. */
  metaTitle: string;
  /** 130–158 characters. */
  metaDesc: string;
  /** Hero intro, 1–2 sentences. */
  lead: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
}

export type ZoneCatGuides = Partial<Record<CategorySlug, Record<Lang, ZoneCatGuide>>>;

const GUIDES: Record<string, ZoneCatGuides> = {
  "costa-adeje": costaAdeje,
  "los-cristianos": losCristianos,
  "playa-de-las-americas": americas,
  "la-orotava": laOrotava,
  "puerto-de-la-cruz": puertoDeLaCruz,
  "santa-cruz-de-tenerife": santaCruz,
  "la-laguna": laLaguna,
};

export const zoneCatGuide = (zone: string, cat: string, lang: Lang): ZoneCatGuide | undefined =>
  GUIDES[zone]?.[cat as CategorySlug]?.[lang];
