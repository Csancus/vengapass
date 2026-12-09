import "server-only";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { allPosts } from "../blog/store";
import { postPath, type BlogPost } from "../blog/types";
import { LANGS, type Lang } from "../i18n/config";

/**
 * Blog links in the Places & Top 10 markdown. The es/fr/de/it/ru texts link to `/blog/<es-slug>`, the English ones
 * to `/en/blog/<en-slug>`. Either way the link goes to the live post of the same translation group in the page
 * language; with no such post it becomes plain text (never a dead link). The group comes from the blog store, or
 * from the frontmatter of docs/seo/articles/<lang>/<slug>.md for articles that are not live here (yet).
 */

const ARTICLES = path.join(process.cwd(), "docs/seo/articles");

/** Public blog path → translation group, from the articles' frontmatter (read once). */
const articleGroups = cache((): Map<string, string> => {
  const out = new Map<string, string>();
  for (const lang of LANGS) {
    const dir = path.join(ARTICLES, lang);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const head = readFileSync(path.join(dir, f), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
      const get = (k: string) => head.match(new RegExp(`^${k}:\\s*"?([^"\\r\\n]+)"?`, "m"))?.[1]?.trim();
      const group = get("group");
      const slug = get("slug") ?? f.replace(/\.md$/, "");
      if (group) out.set(postPath({ lang, slug }), group);
    }
  }
  return out;
});

const livePosts = cache(async (): Promise<BlogPost[]> => {
  const today = new Date().toISOString().slice(0, 10);
  return (await allPosts()).filter((p) => p.status === "publicado" && !p.deletedAt && p.publishedAt <= today);
});

export const isBlogHref = (href: string) => /^\/(?:(?:en|fr|de|it|ru)\/)?blog\/[^/?#]+$/.test(href);

/** Path of the post in the page language, null when that language has none, "unknown" when the link matches no post. */
export async function resolveBlogHref(href: string, lang: Lang): Promise<string | null | "unknown"> {
  const live = await livePosts();
  const group = live.find((p) => postPath(p) === href)?.group ?? articleGroups().get(href);
  if (!group) return "unknown";
  const own = live.find((p) => p.group === group && p.lang === lang);
  return own ? postPath(own) : null;
}
