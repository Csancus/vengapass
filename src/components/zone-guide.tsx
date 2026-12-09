import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GuideSection } from "@/lib/data/zone-guides";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { zoneCatIndexable } from "@/lib/links";
import { categories } from "@/lib/data/catalog";
import { isBlogHref, resolveBlogHref } from "@/lib/places/blog-links";

/** Editorial links may point to zone × category listings that are still thin (noindex): leave those out. */
function indexable(href: string, lang: Lang) {
  const m = href.match(/^\/tenerife\/([^/?#]+)\/([^/?#]+)$/);
  return !m || !categories.some((c) => c.slug === m[2]) || zoneCatIndexable(m[1], m[2], lang);
}

/** Editorial guide sections of a zone or district page (H2 per section, internal links under each). */
export async function GuideSections({ sections, lang, title }: { sections: GuideSection[]; lang: Lang; title?: string }) {
  if (!sections.length) return null;
  // Blog posts have their own slug per language: "/blog/<es-slug>" goes to the post of the same translation group
  // in this language, or is left out when there is none (lp() alone would produce a dead /<lang>/blog/<es-slug>).
  const hrefOf = new Map<string, string | null>();
  for (const l of sections.flatMap((s) => s.links ?? []))
    if (!hrefOf.has(l.href)) hrefOf.set(l.href, isBlogHref(l.href) ? ((r) => (r === "unknown" ? null : r))(await resolveBlogHref(l.href, lang)) : lp(lang, l.href));
  const H = title ? "h3" : "h2";
  return (
    <section className="container-x py-10">
      {title && <h2 className="mb-6 text-2xl font-extrabold sm:text-3xl">{title}</h2>}
      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((s) => ({ ...s, links: s.links?.filter((l) => indexable(l.href, lang) && !!hrefOf.get(l.href)) })).map((s) => (
          <div key={s.h} className="rounded-3xl bg-mist p-7 sm:p-8">
            <H className="text-xl font-bold">{s.h}</H>
            {s.p.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-black/70">{p}</p>
            ))}
            {!!s.links?.length && (
              <ul className="mt-4 flex flex-col gap-1.5">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={hrefOf.get(l.href)!} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                      <ArrowRight className="size-3.5" /> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
