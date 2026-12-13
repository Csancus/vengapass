import { categories, offers, vendors, zones } from "./data/catalog";
import type { CategorySlug, Offer } from "./types";
import type { Lang } from "./i18n/config";
import { locCategory, locOffer, locVendor, locZone } from "./i18n/localize";
import { todayCanary } from "./format";
export { eur, fmtDate } from "./format";

export const SITE = {
  name: "Vengapass",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vengapass.com",
  email: "info@vengapass.com",
  tagline: {
    es: "Creado por locales, pensado para turistas",
    en: "Made by locals, for visitors",
    fr: "Créé par des locaux, pensé pour les visiteurs",
    de: "Von Einheimischen gemacht, für Besucher gedacht",
    it: "Creato da gente del posto, pensato per chi viaggia",
    ru: "Создано местными жителями для путешественников",
  } satisfies Record<Lang, string>,
  /** WhatsApp number in international format without + (NEXT_PUBLIC_WHATSAPP overrides; set it to "-" to hide). */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "34624083619").replace(/\D/g, ""), // WhatsApp Business +34 624 083 619
  /** Vengapass's own Instagram and Facebook pages (footer, contact page, Organization sameAs). Empty = hidden. */
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "https://www.instagram.com/vengapass.tenerife/",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK || "https://www.facebook.com/VengaPass",
  launchPromoUntil: "2027-03-31",
};

const opt = <T, R>(x: T | undefined, f: (x: T) => R) => (x ? f(x) : undefined);

/** Scheduled for a later day (publishAt in the future): not shown or sold yet. */
export const isScheduled = (o: Pick<Offer, "publishAt">, today = todayCanary()) => !!o.publishAt && o.publishAt > today;
/** Published and its scheduled date (if any) has arrived: visible and buyable. */
export const onSale = (o: Pick<Offer, "status" | "publishAt">) => o.status === "publicada" && !isScheduled(o);

export const live = (lang: Lang = "es") => offers.filter(onSale).map((o) => locOffer(o, lang));
export const getOffer = (slug: string, lang: Lang = "es") => opt(offers.find((o) => o.slug === slug), (o) => locOffer(o, lang));
export const getOfferById = (id: number, lang: Lang = "es") => opt(offers.find((o) => o.id === id), (o) => locOffer(o, lang));
export const getVendor = (slug: string, lang: Lang = "es") => opt(vendors.find((v) => v.slug === slug), (v) => locVendor(v, lang));
export const getCategory = (slug: string, lang: Lang = "es") => opt(categories.find((c) => c.slug === slug), (c) => locCategory(c, lang));
export const getZone = (slug: string, lang: Lang = "es") => opt(zones.find((z) => z.slug === slug), (z) => locZone(z, lang));
export const allCategories = (lang: Lang = "es") => categories.map((c) => locCategory(c, lang));
export const allZones = (lang: Lang = "es") => zones.map((z) => locZone(z, lang));
export const allVendors = (lang: Lang = "es") => vendors.map((v) => locVendor(v, lang));

export const discount = (o: Pick<Offer, "price" | "originalPrice">) =>
  Math.round((1 - o.price / o.originalPrice) * 100);

export function filterOffers(opts: { categoria?: string; zona?: string; q?: string; tag?: string; orden?: string; categories?: CategorySlug[]; tags?: string[]; zones?: string[] }, lang: Lang = "es") {
  let list = live(lang);
  if (opts.categoria) list = list.filter((o) => o.category === opts.categoria);
  if (opts.categories?.length) list = list.filter((o) => opts.categories!.includes(o.category));
  if (opts.zona) list = list.filter((o) => o.zones.includes(opts.zona!));
  if (opts.zones?.length) list = list.filter((o) => o.zones.some((z) => opts.zones!.includes(z)));
  if (opts.tag) list = list.filter((o) => o.tags.includes(opts.tag!));
  if (opts.tags?.length) list = list.filter((o) => o.tags.some((t) => opts.tags!.includes(t)));
  if (opts.q) {
    const q = norm(opts.q);
    list = list.filter((o) => norm(`${o.title} ${o.summary} ${getVendor(o.vendor)?.name} ${o.zones.join(" ")}`).includes(q));
  }
  switch (opts.orden) {
    case "precio-asc": list = [...list].sort((a, b) => a.price - b.price); break;
    case "precio-desc": list = [...list].sort((a, b) => b.price - a.price); break;
    case "descuento": list = [...list].sort((a, b) => discount(b) - discount(a)); break;
    case "nuevas": list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
    default: list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.sold - a.sold);
  }
  return list;
}

export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

/** category × zone pages are only indexable once they have at least 3 live offers */
export const MIN_OFFERS_INDEX = 3;
