import "server-only";
import { allPosts } from "@/lib/blog/store";
import type { BlogPost } from "@/lib/blog/types";
import type { Lang } from "@/lib/i18n/config";
import { allCategories, allZones, live } from "@/lib/queries";
import type { BlockOptions, Opt } from "./block-node";
import type { EditorInitial } from "./editor";

export function blockOptions(): BlockOptions {
  return {
    offers: live("es").map((o) => ({ value: o.slug, label: `${o.shortTitle}${o.demo ? " (demo)" : ""}` })),
    categories: allCategories("es").map((c) => ({ value: c.slug, label: c.name })),
    zones: allZones("es").map((z) => ({ value: z.slug, label: z.name })),
  };
}

/** Posts in other languages whose group has no version in `lang` yet (or is this post's own group). One option per group. */
export async function linkableGroups(lang: Lang, self?: BlogPost): Promise<Opt[]> {
  const all = (await allPosts()).filter((p) => !p.deletedAt);
  return all
    .filter((p) => p.lang !== lang && (p.group === self?.group || !all.some((x) => x.group === p.group && x.lang === lang)))
    .filter((p, i, arr) => arr.findIndex((x) => x.group === p.group) === i)
    .map((p) => ({ value: p.group, label: `${p.lang.toUpperCase()} · ${p.title}` }));
}

export const toInitial = (p: BlogPost): EditorInitial => ({
  id: p.id,
  group: p.group,
  lang: p.lang,
  slug: p.slug,
  status: p.status,
  title: p.title,
  metaTitle: p.metaTitle ?? "",
  metaDescription: p.metaDescription ?? "",
  excerpt: p.excerpt,
  coverUrl: p.coverUrl,
  coverAlt: p.coverAlt,
  category: p.category,
  tags: p.tags.join(", "),
  author: p.author,
  publishedAt: p.publishedAt,
  html: p.html,
  relatedOffers: p.relatedOffers.join(","),
});
