import "server-only";
import { unstable_cache } from "next/cache";
import { supabaseEnabled } from "@/lib/supabase/server";
import type { Lang } from "@/lib/i18n/config";
import { livePosts } from "./store";
import { postPath } from "./types";

export type FooterPost = { title: string; href: string };

const latest = async (lang: Lang, max: number): Promise<FooterPost[]> =>
  (await livePosts(lang)).slice(0, max).map((p) => ({ title: p.title, href: postPath(p) }));

// The footer renders inside the [lang] layout on every page: with the database, one cached query per language
// (refreshed every 5 minutes and right away on publish via revalidateTag("blog")) instead of one per page render.
const cached = unstable_cache(latest, ["footer-posts"], { revalidate: 300, tags: ["blog"] });

/** Latest live blog posts of a language, for the footer (newest first). */
export async function footerPosts(lang: Lang, max = 5): Promise<FooterPost[]> {
  return supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY ? cached(lang, max) : latest(lang, max);
}
