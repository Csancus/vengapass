import Link from "next/link";
import { livePosts } from "@/lib/blog/store";
import { postPath, type BlogPost } from "@/lib/blog/types";
import type { Lang } from "@/lib/i18n/config";

const TITLE: Record<Lang, string> = {
  es: "Guías relacionadas",
  en: "Related guides",
  fr: "Guides associés",
  de: "Passende Reiseführer",
  it: "Guide correlate",
  ru: "Полезные статьи",
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/**
 * Blog guides about a page: the ones that link to it first, then the ones naming the place in title or tags.
 * Closes the loop of the internal linking (articles → place pages → articles). Renders nothing without a match.
 */
export async function ArticlesAbout({ lang, paths, name, max = 3, className = "container-x py-10" }: { lang: Lang; paths: string[]; name?: string; max?: number; className?: string }) {
  let posts: BlogPost[] = [];
  try {
    posts = await livePosts(lang);
  } catch {
    return null; // the blog store is optional for these pages
  }
  const n = name ? norm(name) : "";
  const scored = posts
    .map((p, i) => {
      const links = paths.some((path) => p.html.includes(`href="${path}"`) || p.html.includes(`href="${path}#`)) ? 3 : 0;
      const named = n && (norm(p.title).includes(n) || p.tags.some((t) => norm(t).includes(n))) ? 1 : 0;
      return { p, s: links + named, i };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, max);
  if (!scored.length) return null;
  return (
    <section className={className}>
      <h2 className="mb-6 text-2xl font-extrabold">{TITLE[lang]}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {scored.map(({ p }) => (
          <Link key={p.id} href={postPath(p)} className="group rounded-3xl bg-mist p-6">
            {p.category && <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>}
            <h3 className="mt-1 font-bold group-hover:text-brand-600">{p.title}</h3>
            {p.excerpt && <p className="mt-1 line-clamp-2 text-sm text-black/55">{p.excerpt}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}
