import "server-only";
import { randomBytes } from "node:crypto";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import { LANGS, type Lang } from "@/lib/i18n/config";
import { seedPosts } from "./seed";
import type { BlogPost } from "./types";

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

/** Published, not deleted, publish date reached. */
export async function livePosts(lang: Lang): Promise<BlogPost[]> {
  return (await allPosts()).filter((p) => p.lang === lang && isLive(p));
}

/** Languages that have at least one live post (blog index indexable / listed in the sitemap only there). */
export async function blogLangs(): Promise<Lang[]> {
  const live = (await allPosts()).filter(isLive);
  return LANGS.filter((l) => live.some((p) => p.lang === l));
}

export async function getPostById(id: string) {
  return (await allPosts()).find((p) => p.id === id);
}

export async function getLivePost(lang: Lang, slug: string) {
  return (await livePosts(lang)).find((p) => p.slug === slug);
}

/** Live versions of the same article in every language (for hreflang and the language switch). */
export async function translationsOf(post: BlogPost) {
  return (await allPosts()).filter((p) => p.group === post.group && isLive(p));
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
