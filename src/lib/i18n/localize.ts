import { categoriesEn, offersEn, vendorsEn, zonesEn } from "../data/en/catalog";
import { landingsEn } from "../data/en/content";
import { landings } from "../data/landings";
import type { Category, Landing, Offer, Vendor, Zone } from "../types";
import type { Lang } from "./config";
import { LANDING_SLUGS } from "./slugs";

export const locOffer = (o: Offer, lang: Lang): Offer => (lang === "en" && offersEn[o.id] ? { ...o, ...offersEn[o.id] } : o);
export const locCategory = (c: Category, lang: Lang): Category => (lang === "en" && categoriesEn[c.slug] ? { ...c, ...categoriesEn[c.slug] } : c);
export const locZone = (z: Zone, lang: Lang): Zone => (lang === "en" && zonesEn[z.slug] ? { ...z, ...zonesEn[z.slug] } : z);
export const locVendor = (v: Vendor, lang: Lang): Vendor => (lang === "en" && vendorsEn[v.slug] ? { ...v, ...vendorsEn[v.slug] } : v);

/** Landings carry their Spanish slug in esSlug so links can always use the canonical path. */
export type LocLanding = Landing & { esSlug: string };

const landingsByLang: Record<Lang, LocLanding[]> = {
  es: landings.map((l) => ({ ...l, esSlug: l.slug })),
  en: landings.map((l) => ({ ...l, ...(landingsEn[l.slug] ?? {}), esSlug: l.slug })),
};

export const landingsFor = (lang: Lang) => landingsByLang[lang];
export const findLanding = (lang: Lang, slug: string) => landingsByLang[lang].find((l) => l.slug === slug);
export const findLandingEs = (lang: Lang, esSlug: string) => landingsByLang[lang].find((l) => l.esSlug === esSlug);

// Guard: the light slug maps used by client code must match the translated content.
for (const [es, l] of Object.entries(landingsEn))
  if (LANDING_SLUGS[es] !== l.slug) throw new Error(`slugs.ts out of sync for landing ${es}`);
