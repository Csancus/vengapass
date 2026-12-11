import "server-only";
import { randomBytes } from "node:crypto";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import { LANGS, type Lang } from "@/lib/i18n/config";
import { seedPosts } from "./seed";
import { readingMinutes, type BlogPost } from "./types";

// Blog posts. Same pattern as src/lib/partners/store.ts: with Supabase
// (SUPABASE_SERVICE_ROLE_KEY set) they live in `blog_posts` (payload in jsonb);
// in the preview they live in server memory, seeded with the editorial posts.

const g = globalThis as unknown as { __vpBlog?: BlogPost[] };
const mem = () => (g.__vpBlog ??= seedPosts.map((p) => ({ ...p, tags: [...p.tags], relatedOffers: [...p.relatedOffers] })));
const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export const newPostId = () => `post-${Date.now().toString(36)}${randomBytes(3).toString("hex")}`;

const byDate = (a: BlogPost, b: BlogPost) => b.publishedAt.localeCompare(a.publishedAt) || b.createdAt.localeCompare(a.createdAt);
const today = () => new Date().toISOString().slice(0, 10);

/** Every post including drafts and deleted ones (admin). */
export async function allPosts(): Promise<BlogPost[]> {
  if (!dbMode()) return [...mem()].sort(byDate);
  const { data, error } = await createAdminClient().from("blog_posts").select("data").order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  if (!data?.length) {
    // First run against an empty table: store the editorial seed posts once.
    for (const p of seedPosts) await savePost(p);
    return [...seedPosts].sort(byDate);
  }
  return data.map((r) => r.data as BlogPost);
}

const isLive = (p: BlogPost) => p.status === "publicado" && !p.deletedAt && p.publishedAt <= today();

/**
 * A live post as the public pages get it. Lists carry no HTML (html is ""): the internal links it contains and
 * its reading time come precomputed; getLivePost() adds the HTML of the one post being shown.
 */
export type LivePost = BlogPost & { links: string[]; minutes: number };

const summarize = (p: BlogPost): LivePost => ({
  ...p,
  html: "",
  links: [...new Set([...p.html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]))],
  minutes: readingMinutes(p.html),
});

// Public reads. With the database, one cached query for the whole live index (no HTML, well under the cache's
// 2 MB entry limit) and one per post HTML, refreshed every 5 minutes and right away on publish via
// revalidateTag("blog"). Without the cache every page (≈1150 place pages list related guides) re-read the
// whole table, which overloaded the database during builds. Never writes: seeding stays with allPosts().
async function readLive(): Promise<LivePost[]> {
  if (!dbMode()) return mem().filter(isLive).sort(byDate).map(summarize);
  const { data, error } = await createAdminClient()
    .from("blog_posts")
    .select("data")
    .eq("status", "publicado")
    .is("deleted_at", null)
    .lte("published_at", today())
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => r.data as BlogPost).filter(isLive).sort(byDate).map(summarize);
}
const cachedLive = unstable_cache(readLive, ["blog-live-index-v1"], { revalidate: 300, tags: ["blog"] });
const liveIndex = cache((): Promise<LivePost[]> => (dbMode() ? cachedLive() : readLive()));

async function readHtml(id: string): Promise<string> {
  if (!dbMode()) return mem().find((p) => p.id === id)?.html ?? "";
  const { data, error } = await createAdminClient().from("blog_posts").select("data->>html").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return ((data as { html?: string } | null)?.html ?? "") as string;
}
const cachedHtml = unstable_cache(readHtml, ["blog-post-html-v1"], { revalidate: 300, tags: ["blog"] });
const postHtml = cache((id: string) => (dbMode() ? cachedHtml(id) : readHtml(id)));

/** Published, not deleted, publish date reached (newest first, without HTML). */
export async function livePosts(lang: Lang): Promise<LivePost[]> {
  return (await liveIndex()).filter((p) => p.lang === lang);
}

/** Every live post of every language (without HTML). */
export async function allLivePosts(): Promise<LivePost[]> {
  return liveIndex();
}

/** Languages that have at least one live post (blog index indexable / listed in the sitemap only there). */
export async function blogLangs(): Promise<Lang[]> {
  const live = await liveIndex();
  return LANGS.filter((l) => live.some((p) => p.lang === l));
}

export async function getPostById(id: string) {
  return (await allPosts()).find((p) => p.id === id);
}

/** One live post with its HTML. */
export async function getLivePost(lang: Lang, slug: string): Promise<LivePost | undefined> {
  const p = (await liveIndex()).find((x) => x.lang === lang && x.slug === slug);
  return p && { ...p, html: await postHtml(p.id) };
}

/** Live versions of the same article in every language (for hreflang and the language switch). */
export async function translationsOf(post: Pick<BlogPost, "group">) {
  return (await liveIndex()).filter((p) => p.group === post.group);
}

export async function slugTaken(lang: Lang, slug: string, exceptId?: string) {
  return (await allPosts()).some((p) => p.lang === lang && p.slug === slug && p.id !== exceptId && !p.deletedAt);
}

export async function savePost(post: BlogPost): Promise<BlogPost> {
  if (!dbMode()) {
    const arr = mem();
    const i = arr.findIndex((p) => p.id === post.id);
    if (i >= 0) arr[i] = post;
    else arr.unshift(post);
    return post;
  }
  const { error } = await createAdminClient()
    .from("blog_posts")
    .upsert({
      id: post.id,
      group_id: post.group,
      lang: post.lang,
      slug: post.slug,
      status: post.status,
      published_at: post.publishedAt,
      deleted_at: post.deletedAt ?? null,
      data: post,
      updated_at: post.updatedAt,
    });
  if (error) throw new Error(error.message);
  return post;
}

export async function patchPost(id: string, patch: Partial<BlogPost>) {
  const cur = await getPostById(id);
  if (!cur) return undefined;
  return savePost({ ...cur, ...patch, updatedAt: new Date().toISOString() });
}
