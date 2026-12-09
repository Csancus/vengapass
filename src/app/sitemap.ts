import type { MetadataRoute } from "next";
import { categories, offers, vendors, zones } from "@/lib/data/catalog";
import { landings } from "@/lib/data/landings";
import { districtGuideLangs, districts, zoneGuideLangs } from "@/lib/data/zone-guides";
import { allPosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { LANGS, type Lang } from "@/lib/i18n/config";
import { catalogLangs, hasCatalogText, landingLangs } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";
import { MIN_OFFERS_INDEX, SITE, filterOffers } from "@/lib/queries";
import {
  ISLAND, hubPath, islandLangs, newest, placeLangs, placeModified, places, placesWithText, todoLangs, todoPath, top10IndexLangs, topicLangs,
  topicModified, topics, topicsWithText,
} from "@/lib/places/data";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];
type Entry = MetadataRoute.Sitemap[number];

export const revalidate = 3600;

const abs = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;

/**
 * Every public, indexable page in every language where it has its own text, each entry listing its
 * hreflang alternates (+ x-default → English). Pages showing fallback text are noindex and left out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Blog posts first: the blog index is listed only in languages that have posts.
  const today = new Date().toISOString().slice(0, 10);
  const live = (await allPosts()).filter((p) => p.status === "publicado" && !p.deletedAt && p.publishedAt <= today);
  const blogLangs = LANGS.filter((l) => live.some((p) => p.lang === l));

  // lastModified per language (content file mtimes) for the Places & Top 10 pages; other pages use one date.
  type Page = [string, number, Freq, (string | ((l: Lang) => string | undefined))?, (readonly Lang[])?];
  const isZone = (slug: string) => zones.some((z) => z.slug === slug);
  const placeMod = (slug: string) => (l: Lang) => placeModified(slug, l);
  const pages: Page[] = [
    ["/", 1, "daily"],
    ["/tienda", 0.8, "daily"],
    ["/mapa", 0.6, "weekly"],
    ["/como-funciona", 0.5, "monthly"],
    ["/para-negocios", 0.8, "monthly"],
    ["/registro-de-vendedor", 0.6, "monthly"],
    ["/negocios", 0.5, "weekly"],
    ["/contacto", 0.4, "monthly"],
    ["/blog", 0.7, "weekly", undefined, blogLangs],
    ...categories.map((c): Page => [`/categoria-producto/${c.slug}`, 0.9, "daily", undefined, catalogLangs("categories", c.slug)]),
    ...zones.map((z): Page => [`/tenerife/${z.slug}`, 0.8, "weekly", undefined, zoneGuideLangs(z.slug).filter((l) => hasCatalogText("zones", z.slug, l))]),
    ...districts.map((d): Page => [`/tenerife/${d.zone}/${d.slug}`, 0.7, "weekly", undefined, districtGuideLangs(d)]),
    ...zones.flatMap((z) =>
      categories
        .filter((c) => filterOffers({ zona: z.slug, categoria: c.slug }).length >= MIN_OFFERS_INDEX)
        .map((c): Page => [`/tenerife/${z.slug}/${c.slug}`, 0.7, "weekly", undefined, catalogLangs("categories", c.slug)]),
    ),
    // Places & Top 10 (docs/places-spec.md): only the languages with their own content file.
    // Place slugs that are also zones are already listed above (the zone page doubles as the place hub).
    ["/tenerife", 0.8, "weekly", (l) => newest([placeModified(ISLAND, l), ...places().filter((p) => p.type === "region").map((p) => placeModified(p.slug, l))]), islandLangs()],
    ...placesWithText().filter((p) => !isZone(p.slug)).map((p): Page => [hubPath(p.slug), 0.8, "weekly", placeMod(p.slug), placeLangs(p.slug)]),
    ...placesWithText().map((p): Page => [todoPath(p.slug), 0.7, "weekly", placeMod(p.slug), todoLangs(p.slug)]),
    ["/tenerife/top-10", 0.7, "weekly", (l) => newest(topics().map((t) => topicModified(t.key, l))), top10IndexLangs()],
    ...topicsWithText().map((t): Page => [`/tenerife/top-10/${t.slugs.es}`, 0.7, "weekly", (l) => topicModified(t.key, l), topicLangs(t.key)]),
    ...landings.map((l): Page => [`/${l.slug}`, l.kind === "negocio" ? 0.6 : 0.8, "weekly", undefined, landingLangs(l.slug)]),
    ...offers.filter((o) => o.status === "publicada").map((o): Page => [`/producto/${o.slug}`, 0.7, "daily", o.createdAt, catalogLangs("offers", o.id)]),
    ...vendors.filter((v) => v.status === "activo").map((v): Page => [`/vendors/${v.slug}`, 0.5, "weekly", undefined, catalogLangs("vendors", v.slug)]),
  ];
  const now = new Date();
  const static_: Entry[] = pages.flatMap(([esPath, priority, changeFrequency, modified, langs = LANGS]) => {
    if (!langs.length) return [];
    const languages: Record<string, string> = Object.fromEntries(langs.map((l) => [l, abs(lp(l, esPath))]));
    languages["x-default"] = languages.en ?? languages.es ?? abs(lp(langs[0], esPath));
    return langs.map((l) => ({
      url: abs(lp(l, esPath)),
      lastModified: (() => {
        const m = typeof modified === "function" ? modified(l) : modified;
        return m ? new Date(m) : now;
      })(),
      changeFrequency,
      priority: l === "es" ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: { languages },
    }));
  });

  // Blog posts: each language version has its own slug; alternates only list versions that exist.
  const blog: Entry[] = live.map((p) => {
    const versions = live.filter((v) => v.group === p.group);
    const languages: Record<string, string> = Object.fromEntries(versions.map((v) => [v.lang, abs(postPath(v))]));
    languages["x-default"] = languages.en ?? languages.es ?? abs(postPath(p));
    return { url: abs(postPath(p)), lastModified: new Date(p.updatedAt), changeFrequency: "monthly", priority: 0.6, alternates: { languages } };
  });
  return [...static_, ...blog];
}
