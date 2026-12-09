import { livePosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { isLang, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";

export const revalidate = 300;

const TITLE: Record<Lang, string> = {
  es: "Vengapass · Guías de Tenerife",
  en: "Vengapass · Tenerife guides",
  fr: "Vengapass · Guides de Tenerife",
  de: "Vengapass · Teneriffa-Reiseführer",
  it: "Vengapass · Guide di Tenerife",
  ru: "Vengapass · Путеводители по Тенерифе",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 feed per language: /blog/rss.xml, /en/blog/rss.xml, /fr/blog/rss.xml… (empty channel while a language has no posts). */
export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return new Response("Not found", { status: 404 });
  const posts = (await livePosts(lang)).slice(0, 30);
  const home = `${SITE.url}${lp(lang, "/blog")}`;
  const items = posts
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${SITE.url}${postPath(p)}</link><guid isPermaLink="true">${SITE.url}${postPath(p)}</guid><pubDate>${new Date(`${p.publishedAt}T09:00:00Z`).toUTCString()}</pubDate><description>${esc(p.excerpt)}</description>${p.category ? `<category>${esc(p.category)}</category>` : ""}</item>`,
    )
    .join("");
  const title = TITLE[lang];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${title}</title><link>${home}</link><atom:link href="${home}/rss.xml" rel="self" type="application/rss+xml"/><description>${title}</description><language>${lang}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
