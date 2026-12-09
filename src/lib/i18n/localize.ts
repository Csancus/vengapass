import { categoriesEn, offersEn, vendorsEn, zonesEn } from "../data/en/catalog";
import { landingsEn } from "../data/en/content";
import { catalog as catalogFr } from "../data/fr/catalog";
import { catalog as catalogDe } from "../data/de/catalog";
import { catalog as catalogIt } from "../data/it/catalog";
import { catalog as catalogRu } from "../data/ru/catalog";
import { landings as landingsFr } from "../data/fr/content";
import { landings as landingsDe } from "../data/de/content";
import { landings as landingsIt } from "../data/it/content";
import { landings as landingsRu } from "../data/ru/content";
import { landings } from "../data/landings";
import type { Category, Landing, Offer, Vendor, Zone } from "../types";
import { LANGS, PREFIXED_LANGS, fallbackChain, type Lang, type PrefixedLang } from "./config";
import type { CatalogT, LandingT } from "./overlay-types";
import { LANDING_SLUGS } from "./slugs";

/** Catalogue overlays per language (Spanish is the source itself). */
const CATALOG: Record<PrefixedLang, CatalogT> = {
  en: { categories: categoriesEn, zones: zonesEn, vendors: vendorsEn, offers: offersEn },
  fr: catalogFr,
  de: catalogDe,
  it: catalogIt,
  ru: catalogRu,
};

const LANDINGS: Record<PrefixedLang, Record<string, LandingT>> = { en: landingsEn, fr: landingsFr, de: landingsDe, it: landingsIt, ru: landingsRu };

type Kind = keyof CatalogT;

/** First overlay entry along the fallback chain (lang → en), or undefined for Spanish. */
function overlay<K extends Kind>(kind: K, key: string | number, lang: Lang): NonNullable<CatalogT[K][keyof CatalogT[K]]> | undefined {
  for (const l of fallbackChain(lang)) {
    if (l === "es") return undefined;
    const v = (CATALOG[l][kind] as Record<string | number, unknown>)[key];
    if (v) return v as NonNullable<CatalogT[K][keyof CatalogT[K]]>;
  }
  return undefined;
}

/** True when the item has its own text in this language (Spanish always does). Used for noindex / hreflang. */
export function hasCatalogText(kind: Kind, key: string | number, lang: Lang) {
  return lang === "es" || !!(CATALOG[lang][kind] as Record<string | number, unknown>)[key];
}

/** Languages in which a catalogue item is fully translated. */
export const catalogLangs = (kind: Kind, key: string | number): Lang[] => LANGS.filter((l) => hasCatalogText(kind, key, l));

export const locOffer = (o: Offer, lang: Lang): Offer => {
  const t = overlay("offers", o.id, lang);
  return t ? { ...o, ...t } : o;
};
export const locCategory = (c: Category, lang: Lang): Category => {
  const t = overlay("categories", c.slug, lang);
  return t ? { ...c, ...t } : c;
};
export const locZone = (z: Zone, lang: Lang): Zone => {
  const t = overlay("zones", z.slug, lang);
  return t ? { ...z, ...t } : z;
};
export const locVendor = (v: Vendor, lang: Lang): Vendor => {
  const t = overlay("vendors", v.slug, lang);
  return t ? { ...v, ...t } : v;
};

/**
 * Landings carry their Spanish slug in esSlug so links can always use the canonical path.
 * `translated` is false when the text fell back to another language (page not indexed).
 */
export type LocLanding = Landing & { esSlug: string; translated: boolean };

function locLanding(l: Landing, lang: Lang): LocLanding {
  if (lang === "es") return { ...l, esSlug: l.slug, translated: true };
  const text = fallbackChain(lang).map((x) => (x === "es" ? undefined : LANDINGS[x][l.slug])).find(Boolean);
  return { ...l, ...(text ?? {}), slug: LANDING_SLUGS[lang][l.slug] ?? l.slug, esSlug: l.slug, translated: !!LANDINGS[lang][l.slug] };
}

const landingsByLang = Object.fromEntries(LANGS.map((lang) => [lang, landings.map((l) => locLanding(l, lang))])) as Record<Lang, LocLanding[]>;

export const landingsFor = (lang: Lang) => landingsByLang[lang];
export const findLanding = (lang: Lang, slug: string) => landingsByLang[lang].find((l) => l.slug === slug);
export const findLandingEs = (lang: Lang, esSlug: string) => landingsByLang[lang].find((l) => l.esSlug === esSlug);
/** Languages in which a landing (by Spanish slug) has its own text. */
export const landingLangs = (esSlug: string): Lang[] => LANGS.filter((l) => l === "es" || !!LANDINGS[l][esSlug]);

// Guards: every landing has a slug in every language, and the English slugs match the translated content.
for (const lang of PREFIXED_LANGS)
  for (const l of landings) if (!LANDING_SLUGS[lang][l.slug]) throw new Error(`slugs.ts: no ${lang} slug for landing ${l.slug}`);
for (const [es, l] of Object.entries(landingsEn))
  if (LANDING_SLUGS.en[es] !== l.slug) throw new Error(`slugs.ts out of sync for landing ${es}`);
