import type { MetadataRoute } from "next";
import { categories, offers, vendors, zones } from "@/lib/data/catalog";
import { landings } from "@/lib/data/landings";
import { districts } from "@/lib/data/zone-guides";
import { allPosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { LANGS } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { MIN_OFFERS_INDEX, SITE, filterOffers } from "@/lib/queries";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];
type Entry = MetadataRoute.Sitemap[number];

export const revalidate = 3600;

const abs = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;

/** Every public, indexable page in both languages, each entry listing its hreflang alternates (+ x-default). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number, Freq, string?][] = [
    ["/", 1, "daily"],
    ["/tienda", 0.8, "daily"],
    ["/mapa", 0.6, "weekly"],
    ["/como-funciona", 0.5, "monthly"],
    ["/para-negocios", 0.8, "monthly"],
    ["/registro-de-vendedor", 0.6, "monthly"],
    ["/negocios", 0.5, "weekly"],
    ["/contacto", 0.4, "monthly"],
    ["/blog", 0.7, "weekly"],
    ...categories.map((c): [string, number, Freq] => [`/categoria-producto/${c.slug}`, 0.9, "daily"]),
    ...zones.map((z): [string, number, Freq] => [`/tenerife/${z.slug}`, 0.8, "weekly"]),
    ...districts.map((d): [string, number, Freq] => [`/tenerife/${d.zone}/${d.slug}`, 0.7, "weekly"]),
    ...zones.flatMap((z) =>
      categories
        .filter((c) => filterOffers({ zona: z.slug, categoria: c.slug }).length >= MIN_OFFERS_INDEX)
        .map((c): [string, number, Freq] => [`/tenerife/${z.slug}/${c.slug}`, 0.7, "weekly"]),
    ),
    ...landings.map((l): [string, number, Freq] => [`/${l.slug}`, l.kind === "negocio" ? 0.6 : 0.8, "weekly"]),
    ...offers.filter((o) => o.status === "publicada").map((o): [string, number, Freq, string] => [`/producto/${o.slug}`, 0.7, "daily", o.createdAt]),
    ...vendors.filter((v) => v.status === "activo").map((v): [string, number, Freq] => [`/vendors/${v.slug}`, 0.5, "weekly"]),
  ];
  const now = new Date();
  const static_: Entry[] = pages.flatMap(([esPath, priority, changeFrequency, modified]) => {
    const languages = { ...Object.fromEntries(LANGS.map((l) => [l, abs(lp(l, esPath))])), "x-default": abs(esPath) };
    return LANGS.map((l) => ({
      url: abs(lp(l, esPath)),
      lastModified: modified ? new Date(modified) : now,
      changeFrequency,
      priority: l === "es" ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: { languages },
    }));
  });

  // Blog posts: each language version has its own slug; alternates only list versions that exist.
  const today = now.toISOString().slice(0, 10);
  const live = (await allPosts()).filter((p) => p.status === "publicado" && !p.deletedAt && p.publishedAt <= today);
  const blog: Entry[] = live.map((p) => {
    const versions = live.filter((v) => v.group === p.group);
    const languages: Record<string, string> = Object.fromEntries(versions.map((v) => [v.lang, abs(postPath(v))]));
    languages["x-default"] = languages.es ?? abs(postPath(p));
    return { url: abs(postPath(p)), lastModified: new Date(p.updatedAt), changeFrequency: "monthly", priority: 0.6, alternates: { languages } };
  });
  return [...static_, ...blog];
}
