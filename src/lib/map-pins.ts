import { VENDOR_POS } from "./data/geo";
import type { Lang } from "./i18n/config";
import { lp } from "./i18n/paths";
import { eur } from "./format";
import { getCategory, getVendor } from "./queries";
import type { Offer } from "./types";
import type { MapPin } from "@/components/map";

const ruPl = (n: number, one: string, few: string, many: string) =>
  n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? few : many;

const LABEL = {
  es: (n: number) => (n > 1 ? `Ver ${n} ofertas →` : "Ver oferta →"),
  en: (n: number) => (n > 1 ? `See ${n} deals →` : "See deal →"),
  fr: (n: number) => (n > 1 ? `Voir les ${n} offres →` : "Voir l’offre →"),
  de: (n: number) => (n > 1 ? `${n} Angebote ansehen →` : "Angebot ansehen →"),
  it: (n: number) => (n > 1 ? `Vedi ${n} offerte →` : "Vedi l'offerta →"),
  ru: (n: number) => (n > 1 ? `Смотреть ${n} ${ruPl(n, "предложение", "предложения", "предложений")} →` : "Смотреть предложение →"),
};

/**
 * Pin emoji for a set of offers: the category most of them belong to (ties go to the first offer),
 * falling back to the business's own category when there are no offers.
 */
export function pinEmoji(offers: Offer[], vendorCategory?: Offer["category"]): string | undefined {
  const count = new Map<Offer["category"], number>();
  for (const o of offers) count.set(o.category, (count.get(o.category) ?? 0) + 1);
  let best = offers[0]?.category ?? vendorCategory;
  for (const [c, n] of count) if (n > (count.get(best!) ?? 0)) best = c;
  return best ? getCategory(best)?.emoji : undefined;
}

/** One pin per vendor, listing its offers (already localized). The icon follows the offers' category. */
export function offerPins(offers: Offer[], lang: Lang): MapPin[] {
  const byVendor = new Map<string, Offer[]>();
  for (const o of offers) byVendor.set(o.vendor, [...(byVendor.get(o.vendor) ?? []), o]);
  return [...byVendor].flatMap(([slug, list]) => {
    const v = getVendor(slug, lang);
    const pos = VENDOR_POS[slug];
    if (!v || !pos) return [];
    return [
      {
        pos,
        title: v.name,
        emoji: pinEmoji(list, v.category),
        lines: list.slice(0, 4).map((o) => `${o.shortTitle} · ${eur(o.price, lang)}`),
        href: list.length > 1 ? lp(lang, `/vendors/${slug}`) : lp(lang, `/producto/${list[0].slug}`),
        linkLabel: LABEL[lang](list.length),
      },
    ];
  });
}
