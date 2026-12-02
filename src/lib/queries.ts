import { categories, offers, vendors, zones } from "./data/catalog";
import type { CategorySlug, Offer } from "./types";
export { eur, fmtDate } from "./format";

export const SITE = {
  name: "Vengapass",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vengapass.com",
  email: "info@vengapass.com",
  tagline: "Creado por locales, pensado para turistas",
  launchPromoUntil: "2027-03-31",
};

export const live = () => offers.filter((o) => o.status === "publicada");
export const getOffer = (slug: string) => offers.find((o) => o.slug === slug);
export const getOfferById = (id: number) => offers.find((o) => o.id === id);
export const getVendor = (slug: string) => vendors.find((v) => v.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getZone = (slug: string) => zones.find((z) => z.slug === slug);

export const discount = (o: Pick<Offer, "price" | "originalPrice">) =>
  Math.round((1 - o.price / o.originalPrice) * 100);

export function filterOffers(opts: { categoria?: string; zona?: string; q?: string; tag?: string; orden?: string; categories?: CategorySlug[]; tags?: string[]; zones?: string[] }) {
  let list = live();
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
