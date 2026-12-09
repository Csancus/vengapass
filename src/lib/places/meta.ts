import "server-only";
import type { Metadata } from "next";
import type { Lang } from "../i18n/config";
import { clip, pageMeta } from "../seo";
import { getTopic, hubPath, islandLangs, islandText, placeLangs, placeText, todoLangs, todoPath, todoText, top10IndexLangs, topText, topicLangs } from "./data";
import { PT } from "./i18n";
import { imageUrl } from "./nav";

// Metadata of the Places & Top 10 pages: title and description from the content, canonical and hreflang only
// for the languages that have their own file (x-default → English), noindex elsewhere (see pageMeta).

export function placeHubMeta(lang: Lang, slug: string): Metadata {
  const r = placeText(slug, lang);
  if (!r) return {};
  const h = r.text.hub;
  return pageMeta({ lang, esPath: hubPath(slug), langs: placeLangs(slug), title: h.metaTitle, description: clip(h.metaDescription), image: imageUrl(`${slug}-cover`) });
}

export function todoMeta(lang: Lang, slug: string): Metadata {
  const r = todoText(slug, lang);
  if (!r) return {};
  const td = r.text.todo;
  return pageMeta({ lang, esPath: todoPath(slug), langs: todoLangs(slug), title: td.metaTitle, description: clip(td.metaDescription), image: imageUrl(`${slug}-cover`) });
}

export function topMeta(lang: Lang, key: string): Metadata {
  const topic = getTopic(key);
  const r = topText(key, lang);
  if (!topic || !r) return {};
  const first = [...r.text.items].sort((a, b) => a.rank - b.rank)[0];
  return pageMeta({ lang, esPath: `/tenerife/top-10/${topic.slugs.es}`, langs: topicLangs(key), title: r.text.metaTitle, description: clip(r.text.metaDescription), image: imageUrl(first?.image) });
}

export function islandMeta(lang: Lang): Metadata {
  const h = islandText(lang)?.hub;
  return pageMeta({
    lang,
    esPath: "/tenerife",
    langs: islandLangs(),
    title: h?.metaTitle ?? PT[lang].island.metaTitle,
    description: clip(h?.metaDescription ?? PT[lang].island.metaDescription),
    image: imageUrl("tenerife-cover"),
  });
}

export function top10IndexMeta(lang: Lang): Metadata {
  return pageMeta({ lang, esPath: "/tenerife/top-10", langs: top10IndexLangs(), title: PT[lang].index.metaTitle, description: clip(PT[lang].index.metaDescription) });
}
