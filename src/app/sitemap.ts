import type { MetadataRoute } from "next";
import { categories, offers, vendors, zones } from "@/lib/data/catalog";
import { landings } from "@/lib/data/landings";
import { posts } from "@/lib/data/posts";
import { MIN_OFFERS_INDEX, SITE, filterOffers } from "@/lib/queries";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.6, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });
  return [
    u("/", 1, "daily"),
    u("/tienda", 0.8, "daily"),
    u("/como-funciona", 0.5, "monthly"),
    u("/para-negocios", 0.8, "monthly"),
    u("/registro-de-vendedor", 0.6, "monthly"),
    u("/negocios", 0.5),
    u("/blog", 0.6),
    ...categories.map((c) => u(`/categoria-producto/${c.slug}`, 0.9, "daily")),
    ...zones.map((z) => u(`/tenerife/${z.slug}`, 0.8)),
    ...zones.flatMap((z) =>
      categories.filter((c) => filterOffers({ zona: z.slug, categoria: c.slug }).length >= MIN_OFFERS_INDEX).map((c) => u(`/tenerife/${z.slug}/${c.slug}`, 0.7)),
    ),
    ...landings.map((l) => u(`/${l.slug}`, l.kind === "negocio" ? 0.6 : 0.8)),
    ...offers.filter((o) => o.status === "publicada").map((o) => u(`/producto/${o.slug}`, 0.7, "daily")),
    ...vendors.filter((v) => v.status === "activo").map((v) => u(`/vendors/${v.slug}`, 0.5)),
    ...posts.map((p) => u(`/blog/${p.slug}`, 0.5, "monthly")),
  ];
}
