import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { filterOffers } from "@/lib/queries";
import type { CategorySlug, Offer } from "@/lib/types";

// Which shop offers fit each blog topic (translation group). Articles show these offers as buy CTAs
// automatically: as soon as a partner with a matching live offer exists, it appears in every language.
// No match yet → a plain shop CTA plus an invitation to businesses. Add a row when a new topic is written.

type Match = { categories?: CategorySlug[]; zones?: string[] };

const SOUTH = ["costa-adeje", "los-cristianos", "playa-de-las-americas", "los-gigantes", "el-medano"];
const NORTH = ["puerto-de-la-cruz", "la-orotava", "garachico", "anaga", "la-laguna", "santa-cruz-de-tenerife"];

export const SHOP_MATCH: Record<string, Match> = {
  "g-a-food": { categories: ["restaurantes", "dulces", "bebidas"] },
  "g-b-sights": { categories: ["experiencias"] },
  "g-c-excursions": { categories: ["experiencias"] },
  "g-d-moto": { categories: ["experiencias"] },
  "g-e-water": { categories: ["experiencias"], zones: SOUTH },
  "g-f-nightlife": { categories: ["fiesta", "bebidas"] },
  "g-g-north": { zones: NORTH },
  "g-h-south": { zones: SOUTH },
  "g-i-hiking": { categories: ["experiencias"] },
  "g-carnival": { categories: ["fiesta", "bebidas"], zones: ["santa-cruz-de-tenerife", "puerto-de-la-cruz"] },
  "g-capodanno": { categories: ["fiesta", "restaurantes", "bebidas"] },
  "g-de-teneriffa": { categories: ["experiencias", "dulces"] },
  "g-en-best-beach": { categories: ["bebidas", "fiesta"], zones: SOUTH },
  "g-en-best-restaurants": { categories: ["restaurantes"] },
  "g-es-donde": { categories: ["restaurantes", "dulces", "bebidas"], zones: ["la-laguna"] },
  "g-es-mejores-brunch": { categories: ["restaurantes", "dulces"] },
  "g-es-mejores-guachinches": { categories: ["restaurantes", "bebidas"], zones: NORTH },
  "g-es-restaurantes": { categories: ["restaurantes"] },
  "g-teide-moto": { categories: ["experiencias"], zones: ["teide"] },
  "g-delfines": { categories: ["experiencias"], zones: ["los-gigantes", "los-cristianos", "costa-adeje"] },
  "g-costa-adeje": { zones: ["costa-adeje"] },
  "g-teide": { categories: ["experiencias"], zones: ["teide"] },
  "g-spa-sur": { categories: ["bienestar"], zones: SOUTH },
  "g-invierno": { categories: ["experiencias", "bienestar"] },
  "g-siam-park": { categories: ["experiencias", "dulces"], zones: ["costa-adeje", "playa-de-las-americas", "los-cristianos"] },
  "g-loro-parque": { categories: ["experiencias", "restaurantes", "dulces"], zones: ["puerto-de-la-cruz"] },
  "g-masca": { categories: ["experiencias"] },
  "g-papas-mojo": { categories: ["restaurantes", "bebidas"] },
};

/** Live offers matching a topic, newest catalogue order, minus the ones the article already shows. */
export function shopOffersFor(group: string, lang: Lang, exclude: Iterable<string> = []): Offer[] {
  const m = SHOP_MATCH[group];
  if (!m) return [];
  const skip = new Set(exclude);
  return filterOffers({ categories: m.categories, zones: m.zones }, lang).filter((o) => !skip.has(o.slug));
}

/** Where "see all" sends the reader: the category page, the zone page, or the whole shop. */
export function shopListingHref(group: string, lang: Lang): string {
  const m = SHOP_MATCH[group];
  if (m?.categories?.length === 1 && !m.zones) return lp(lang, `/categoria-producto/${m.categories[0]}`);
  if (m?.zones?.length === 1 && !m.categories) return lp(lang, `/tenerife/${m.zones[0]}`);
  return lp(lang, "/tienda");
}
