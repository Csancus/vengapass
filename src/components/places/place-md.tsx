import Link from "next/link";
import type { ReactNode } from "react";
import { isBlogHref, resolveBlogHref } from "@/lib/places/blog-links";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { linkStatus } from "@/lib/places/resolve";

/**
 * Small, safe markdown renderer for the Places & Top 10 texts (no HTML passes through, everything becomes
 * React elements): paragraphs, "## "/"### " headings (rendered one level below `level`), "- " and "1. " lists,
 * **bold**, *italic* and [links](/spanish/path). Internal links use canonical Spanish paths and are localised
 * with lp(); links to pages that are not indexable in this language become plain text, and unknown targets
 * are logged (and still rendered, so the places e2e suite catches the 404). Blog links go to the post of the same
 * translation group in the page language, or become plain text (src/lib/places/blog-links.ts).
 */
export async function PlaceMd({ md, lang, ctx, level = 2, className }: { md: string; lang: Lang; ctx: string; level?: 2 | 3; className?: string }) {
  const blocks = (md ?? "").replace(/\r\n/g, "\n").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const H2 = level === 2 ? "h3" : "h4";
  const H3 = level === 2 ? "h4" : "h5";
  // Blog links are resolved up front (async: the blog store), the rest synchronously while rendering.
  const blog = new Map<string, string | null>();
  for (const m of (md ?? "").matchAll(/\]\((\/[^)\s]+)\)/g)) {
    if (!isBlogHref(m[1]) || blog.has(m[1])) continue;
    const r = await resolveBlogHref(m[1], lang);
    if (r === "unknown") console.warn(`[places] unknown blog link ${m[1]} in ${ctx} (${lang})`);
    blog.set(m[1], r === "unknown" ? null : r);
  }
  const inline = (text: string) => inlineMd(text, lang, ctx, blog);
  return (
    <div className={className ?? "prose-vp"}>
      {blocks.map((b, i) => {
        if (/^#{1,2} /.test(b)) return <H2 key={i}>{inline(b.replace(/^#{1,2} /, ""))}</H2>;
        if (/^#{3,6} /.test(b)) return <H3 key={i}>{inline(b.replace(/^#{3,6} /, ""))}</H3>;
        const lines = b.split("\n").map((l) => l.trim());
        if (lines.every((l) => /^[-*] /.test(l)))
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        if (lines.every((l) => /^\d+[.)] /.test(l)))
          return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+[.)] /, ""))}</li>)}</ol>;
        return <p key={i}>{inline(lines.join(" "))}</p>;
      })}
    </div>
  );
}

/** Plain text of a markdown snippet (for JSON-LD and excerpts). */
export const mdText = (md: string) =>
  (md ?? "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_#>`]/g, "").replace(/\s+/g, " ").trim();

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

function inlineMd(text: string, lang: Lang, ctx: string, blog: Map<string, string | null>): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    last = m.index! + m[0].length;
    if (m[1] !== undefined) out.push(<MdLink key={k++} label={m[1]} href={m[2]} lang={lang} ctx={ctx} blog={blog} />);
    else if (m[3] !== undefined) out.push(<strong key={k++}>{m[3]}</strong>);
    else out.push(<em key={k++}>{m[4]}</em>);
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function MdLink({ label, href, lang, ctx, blog }: { label: string; href: string; lang: Lang; ctx: string; blog: Map<string, string | null> }) {
  if (/^https:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener nofollow">{label}</a>;
  if (!/^\/(?!\/)/.test(href)) return <>{label}</>;
  if (isBlogHref(href)) {
    const to = blog.get(href);
    return to ? <Link href={to}>{label}</Link> : <>{label}</>;
  }
  const status = linkStatus(href, lang);
  if (status === "noindex") return <>{label}</>;
  if (status === "unknown") console.warn(`[places] unknown internal link ${href} in ${ctx} (${lang})`);
  return <Link href={lp(lang, href)}>{label}</Link>;
}
