import { VENDOR_POS } from "./data/geo";
import type { Lang } from "./i18n/config";
import { lp } from "./i18n/paths";
import { eur } from "./format";
import { getCategory, getVendor } from "./queries";
import type { Offer } from "./types";
import type { MapPin } from "@/components/map";

const LABEL = { es: (n: number) => (n > 1 ? `Ver ${n} ofertas →` : "Ver oferta →"), en: (n: number) => (n > 1 ? `See ${n} deals →` : "See deal →") };

/** One pin per vendor, listing its offers (already localized). */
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
        emoji: getCategory(v.category)?.emoji,
        lines: list.slice(0, 4).map((o) => `${o.shortTitle} · ${eur(o.price, lang)}`),
        href: list.length > 1 ? lp(lang, `/vendors/${slug}`) : lp(lang, `/producto/${list[0].slug}`),
        linkLabel: LABEL[lang](list.length),
      },
    ];
  });
}
