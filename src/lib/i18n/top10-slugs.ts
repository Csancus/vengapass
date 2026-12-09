import topics from "../../../content/top10/topics.json";
import { PREFIXED_LANGS, type PrefixedLang } from "./config";

// Top 10 pages have a translated slug per language (content/top10/topics.json, language-neutral list).
// Imported statically (not read from disk) because lp()/toEs() also run in client components.
// A language without its own slug in topics.json keeps the Spanish one.

type TopicSlugs = { key: string; slugs: { es: string } & Partial<Record<PrefixedLang, string>> };
const list = topics as TopicSlugs[];

/** Spanish top-10 slug → localized slug, per prefixed language. */
export const TOP10_SLUGS: Record<PrefixedLang, Record<string, string>> = Object.fromEntries(
  PREFIXED_LANGS.map((l) => [l, Object.fromEntries(list.map((t) => [t.slugs.es, t.slugs[l] ?? t.slugs.es]))]),
) as Record<PrefixedLang, Record<string, string>>;
