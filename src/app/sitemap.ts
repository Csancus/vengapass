import type { MetadataRoute } from "next";
import { categories, offers, vendors, zones } from "@/lib/data/catalog";
import { landings } from "@/lib/data/landings";
import { posts } from "@/lib/data/posts";
import { LANGS } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { MIN_OFFERS_INDEX, SITE, filterOffers } from "@/lib/queries";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

/** Every public page in both languages, each entry listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, Freq][] = [
    ["/", 1, "daily"],
    ["/tienda", 0.8, "daily"],
    ["/mapa", 0.6, "weekly"],
    ["/como-funciona", 0.5, "monthly"],
    ["/para-negocios", 0.8, "monthly"],
    ["/registro-de-vendedor", 0.6, "monthly"],
    ["/negocios", 0.5, "weekly"],
    ["/contacto", 0.4, "monthly"],
    ["/blog", 0.6, "weekly"],
    ...categories.map((c): [string, number, Freq] => [`/categoria-producto/${c.slug}`, 0.9, "daily"]),
    ...zones.map((z): [string, number, Freq] => [`/tenerife/${z.slug}`, 0.8, "weekly"]),
    ...zones.flatMap((z) =>
      categories
        .filter((c) => filterOffers({ zona: z.slug, categoria: c.slug }).length >= MIN_OFFERS_INDEX)
        .map((c): [string, number, Freq] => [`/tenerife/${z.slug}/${c.slug}`, 0.7, "weekly"]),
    ),
    ...landings.map((l): [string, number, Freq] => [`/${l.slug}`, l.kind === "negocio" ? 0.6 : 0.8, "weekly"]),
    ...offers.filter((o) => o.status === "publicada").map((o): [string, number, Freq] => [`/producto/${o.slug}`, 0.7, "daily"]),
    ...vendors.filter((v) => v.status === "activo").map((v): [string, number, Freq] => [`/vendors/${v.slug}`, 0.5, "weekly"]),
    ...posts.map((p): [string, number, Freq] => [`/blog/${p.slug}`, 0.5, "monthly"]),
  ];
  const abs = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;
  return pages.flatMap(([esPath, priority, changeFrequency]) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, abs(lp(l, esPath))]));
    return LANGS.map((l) => ({
      url: abs(lp(l, esPath)),
      lastModified: new Date(),
      changeFrequency,
      priority: l === "es" ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: { languages },
    }));
  });
}
