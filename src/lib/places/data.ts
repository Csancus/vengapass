import "server-only";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { LANGS, fallbackChain, type Lang } from "../i18n/config";

/**
 * Places & Top 10 content (docs/places-spec.md), read from content/ at build or request time and cached
 * per process (re-read on every call in `next dev`, so edits show up without a restart).
 *
 * Language policy (same as the catalogue, landings and zone guides): a page is indexable in a language only
 * when that language's file exists. Other languages still answer 200 with the text of the fallback chain
 * (lang → en → es), noindex and left out of hreflang and the sitemap.
 */

export type PlaceType = "island" | "region" | "municipality" | "zone";
export interface Place {
  slug: string;
  type: PlaceType;
  region?: string | null;
  /** Region for municipalities, municipality for zone-areas, null for regions. */
  parent: string | null;
  /** Also an existing zone of the catalogue (src/lib/data/catalog.ts): the zone page doubles as the place hub. */
  zone: boolean;
  lat?: number | null;
  lng?: number | null;
}
export interface Faq { q: string; a: string }
export interface Hub {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h2: string;
  intro: string;
  sections: { h2: string; md: string }[];
  facts?: { label: string; value: string }[];
  faq?: Faq[];
}
export interface TodoItem { title: string; md: string; image?: string | null }
export interface Todo {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h2: string;
  intro: string;
  items: TodoItem[];
  faq?: Faq[];
}
export interface PlaceText { name: string; hub: Hub; todo?: Todo }
export interface Topic { key: string; slugs: { es: string } & Partial<Record<Lang, string>> }
export interface TopItem { rank: number; title: string; place?: string | null; md: string; image?: string | null }
export interface TopText {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h2: string;
  intro: string;
  items: TopItem[];
  outro?: string;
  faq?: Faq[];
}
export interface ImageMeta {
  file: string;
  w: number;
  h: number;
  author?: string;
  license?: string;
  licenseUrl?: string;
  source?: string;
  alt?: Partial<Record<Lang, string>>;
}

const ROOT = path.join(process.cwd(), "content");
const DEV = process.env.NODE_ENV === "development";
const memo = new Map<string, unknown>();

function cached<T>(key: string, f: () => T): T {
  if (DEV) return f();
  if (!memo.has(key)) memo.set(key, f());
  return memo.get(key) as T;
}

/** Parsed JSON file under content/, or undefined when it does not exist. Invalid JSON fails loudly (with the file name). */
function readJson<T>(rel: string): T | undefined {
  return cached(`json:${rel}`, () => {
    const f = path.join(ROOT, rel);
    if (!existsSync(f)) return undefined;
    try {
      return JSON.parse(readFileSync(f, "utf8")) as T;
    } catch (e) {
      throw new Error(`content/${rel}: ${(e as Error).message}`);
    }
  });
}

// ---------- places ----------

/** The island itself: hub at /tenerife, things to do at /tenerife/que-hacer (content/places/<lang>/tenerife.json). */
export const ISLAND = "tenerife";
const ISLAND_PLACE: Place = { slug: ISLAND, type: "island", region: null, parent: null, zone: false, lat: 28.29, lng: -16.6 };

/** Every place below the island (places.json); the island is never part of this list. */
export const places = (): Place[] => (readJson<Place[]>("places/places.json") ?? []).filter((p) => p.slug !== ISLAND);
export const getPlace = (slug: string): Place | undefined => (slug === ISLAND ? ISLAND_PLACE : places().find((p) => p.slug === slug));

/** Canonical Spanish paths of a place hub and its things-to-do page. */
export const hubPath = (slug: string) => (slug === ISLAND ? "/tenerife" : `/tenerife/${slug}`);
export const todoPath = (slug: string) => `${hubPath(slug)}/que-hacer`;

/** Text file of a place in exactly this language (no fallback). */
const ownPlaceText = (slug: string, lang: Lang) => (/^[a-z0-9-]+$/.test(slug) ? readJson<PlaceText>(`places/${lang}/${slug}.json`) : undefined);

/** Text of a place along the fallback chain; `translated` is false when it comes from another language. */
export function placeText(slug: string, lang: Lang): { text: PlaceText; from: Lang; translated: boolean } | undefined {
  if (!getPlace(slug)) return undefined;
  for (const l of fallbackChain(lang)) {
    const text = ownPlaceText(slug, l);
    if (text) return { text, from: l, translated: l === lang };
  }
  return undefined;
}

/** Languages with their own text file for a place (hub indexable there). */
export const placeLangs = (slug: string): Lang[] => (getPlace(slug) ? LANGS.filter((l) => !!ownPlaceText(slug, l)) : []);
/**
 * Languages whose file has a "things to do" part. Never the island: its items are a section of the island hub
 * (the landing /que-hacer-en-tenerife owns that keyword; /tenerife/que-hacer redirects there).
 */
export const todoLangs = (slug: string): Lang[] => (slug === ISLAND ? [] : placeLangs(slug)).filter((l) => !!ownPlaceText(slug, l)?.todo?.items?.length);

/** "Things to do" text along the fallback chain (only files that have one). */
export function todoText(slug: string, lang: Lang): { text: PlaceText & { todo: Todo }; from: Lang; translated: boolean } | undefined {
  if (slug === ISLAND || !getPlace(slug)) return undefined;
  for (const l of fallbackChain(lang)) {
    const text = ownPlaceText(slug, l);
    if (text?.todo?.items?.length) return { text: text as PlaceText & { todo: Todo }, from: l, translated: l === lang };
  }
  return undefined;
}

/** Places that have a page (text in at least one language of the chain). */
export const placesWithText = () => places().filter((p) => !!placeText(p.slug, "es"));

export const regionOf = (p: Place): string | undefined => {
  if (p.type === "island") return undefined;
  if (p.type === "region") return p.slug;
  if (p.region) return p.region;
  const parent = p.parent ? getPlace(p.parent) : undefined;
  return parent && parent !== p ? regionOf(parent) : undefined;
};

/** Ancestors from the region down to the direct parent. */
export function ancestors(p: Place): Place[] {
  const out: Place[] = [];
  const seen = new Set([p.slug]);
  for (let cur = p.parent ? getPlace(p.parent) : undefined; cur && !seen.has(cur.slug); cur = cur.parent ? getPlace(cur.parent) : undefined) {
    seen.add(cur.slug);
    out.unshift(cur);
  }
  return out;
}

/** Direct children (the island's children are the regions). */
export const childrenOf = (slug: string) => places().filter((p) => (slug === ISLAND ? p.type === "region" : p.parent === slug));

/** Municipalities next to this one in the same region (places.json order is roughly geographical). */
export function neighbours(p: Place, max = 3): Place[] {
  const region = regionOf(p);
  const same = places().filter((x) => x.type === p.type && regionOf(x) === region);
  const i = same.findIndex((x) => x.slug === p.slug);
  if (i < 0) return same.slice(0, max);
  const out: Place[] = [];
  for (let d = 1; out.length < max && d < same.length; d++) {
    if (same[i + d]) out.push(same[i + d]);
    if (out.length < max && same[i - d]) out.push(same[i - d]);
  }
  return out;
}

/** Catalogue zone slugs covered by a place (itself and every descendant that is a zone). */
export function zonesWithin(slug: string): string[] {
  const out = new Set<string>();
  const walk = (s: string, depth: number) => {
    const p = getPlace(s);
    if (!p || depth > 4) return;
    if (p.zone) out.add(p.slug);
    for (const c of childrenOf(s)) walk(c.slug, depth + 1);
  };
  walk(slug, 0);
  return [...out];
}

// ---------- top 10 ----------

export const topics = (): Topic[] => readJson<Topic[]>("top10/topics.json") ?? [];
export const getTopic = (key: string) => topics().find((t) => t.key === key);
export const topicSlug = (t: Topic, lang: Lang) => t.slugs[lang] ?? t.slugs.es;
export const topicBySlug = (lang: Lang, slug: string) => topics().find((t) => topicSlug(t, lang) === slug);
export const topicByEsSlug = (slug: string) => topics().find((t) => t.slugs.es === slug);

const ownTopText = (key: string, lang: Lang) => (/^[a-z0-9-]+$/.test(key) ? readJson<TopText>(`top10/${lang}/${key}.json`) : undefined);

export function topText(key: string, lang: Lang): { text: TopText; from: Lang; translated: boolean } | undefined {
  if (!getTopic(key)) return undefined;
  for (const l of fallbackChain(lang)) {
    const text = ownTopText(key, l);
    if (text) return { text, from: l, translated: l === lang };
  }
  return undefined;
}
export const topicLangs = (key: string): Lang[] => (getTopic(key) ? LANGS.filter((l) => !!ownTopText(key, l)) : []);
export const topicsWithText = () => topics().filter((t) => !!topText(t.key, "es"));

// ---------- island hub and top-10 index ----------

/** Optional editorial text for the island hub: content/places/<lang>/tenerife.json (same shape as a place hub). */
export const islandText = (lang: Lang) => ownPlaceText(ISLAND, lang);

/** The island hub is indexable in a language with its own tenerife.json or at least one region hub. */
export const islandLangs = (): Lang[] =>
  LANGS.filter((l) => !!islandText(l) || places().some((p) => p.type === "region" && placeLangs(p.slug).includes(l)));
/** The top-10 index is indexable in a language with at least one top-10 page of its own. */
export const top10IndexLangs = (): Lang[] => LANGS.filter((l) => topics().some((t) => topicLangs(t.key).includes(l)));

// ---------- images ----------

const PUBLIC = path.join(process.cwd(), "public");

/** Image metadata by key, only when the file really exists under public/ (content may lag behind). */
export function getImage(key: string | null | undefined): ImageMeta | undefined {
  if (!key) return undefined;
  const img = readJson<Record<string, ImageMeta>>("images/images.json")?.[key];
  if (!img?.file?.startsWith("/") || !img.w || !img.h) return undefined;
  const exists = cached(`file:${img.file}`, () => existsSync(path.join(PUBLIC, img.file)));
  return exists ? img : undefined;
}

// ---------- last modified (sitemap) ----------

/** Last change of a content file (its mtime), for the sitemap's lastModified. */
const mtime = (rel: string) => cached(`mtime:${rel}`, () => {
  const f = path.join(ROOT, rel);
  return existsSync(f) ? statSync(f).mtime.toISOString() : undefined;
});
export const placeModified = (slug: string, lang: Lang) => mtime(`places/${lang}/${slug}.json`);
export const topicModified = (key: string, lang: Lang) => mtime(`top10/${lang}/${key}.json`);
/** Newest of several dates (ISO strings), e.g. the top-10 index = its newest top-10 page. */
export const newest = (dates: (string | undefined)[]) => dates.filter((d): d is string => !!d).sort().at(-1);
