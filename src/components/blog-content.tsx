import Link from "next/link";
import type { ReactNode } from "react";
import { OfferCard, OfferGrid } from "./offer-card";
import { sanitizePostHtml, splitBlocks, type Block } from "@/lib/blog/sanitize";
import { withHeadingIds } from "@/lib/blog/outline";
import type { Lang } from "@/lib/i18n/config";
import { filterOffers, getOffer, onSale } from "@/lib/queries";

const safeHref = (h?: string) => (h && (/^\/(?!\/)/.test(h) || /^https:\/\//.test(h)) ? h : undefined);
const safeImg = (s?: string) => (s && /^https:\/\//.test(s) ? s : undefined);

function BlockView({ block, lang }: { block: Block; lang: Lang }) {
  if (block.type === "offer-card") {
    const o = getOffer(block.slug, lang);
    if (!o || !onSale(o)) return null;
    return (
      <div className="my-8 max-w-sm">
        <OfferCard offer={o} lang={lang} />
      </div>
    );
  }
  if (block.type === "offer-grid") {
    const list = filterOffers({ categoria: block.category, zona: block.zone }, lang).slice(0, block.limit);
    if (!list.length) return null;
    return (
      <div className="my-8">
        <OfferGrid offers={list} lang={lang} />
      </div>
    );
  }
  const href = safeHref(block.ctaHref);
  const img = safeImg(block.image);
  if (!block.title && !block.text) return null;
  return (
    <aside className="my-10 grid overflow-hidden rounded-[2rem] bg-ink text-white sm:grid-cols-[1fr_1.2fr]">
      {img && (
        // eslint-disable-next-line @next/next/no-img-element -- editor-provided URL, host not known at build time
        <img src={img} alt={block.alt ?? ""} loading="lazy" decoding="async" className="h-48 w-full object-cover sm:h-full" />
      )}
      <div className="p-7">
        {block.title && <p className="font-display text-2xl font-extrabold">{block.title}</p>}
        {block.text && <p className="mt-2 text-white/75">{block.text}</p>}
        {href && block.ctaLabel && (
          <Link href={href} className="btn-primary mt-5">
            {block.ctaLabel}
          </Link>
        )}
      </div>
    </aside>
  );
}

/** Renders stored post HTML: sanitized rich text with the embeddable blocks as real components. */
export function BlogContent({ html, lang, midSlot }: { html: string; lang: Lang; midSlot?: ReactNode }) {
  const clean = withHeadingIds(sanitizePostHtml(html)).html;
  // midSlot (e.g. matching offers) goes before the middle H2, so readers meet it halfway through the article.
  const starts = [...clean.matchAll(/<h2 id=/g)].map((m) => m.index ?? 0);
  const cut = midSlot && starts.length >= 4 ? starts[Math.floor(starts.length / 2)] : clean.length;
  const render = (part: string, k: string) =>
    splitBlocks(part).map((p, i) => ("html" in p ? <div key={k + i} className="prose-vp" dangerouslySetInnerHTML={{ __html: p.html }} /> : <BlockView key={k + i} block={p.block} lang={lang} />));
  return (
    <div>
      {render(clean.slice(0, cut), "a")}
      {cut < clean.length && midSlot}
      {render(clean.slice(cut), "b")}
    </div>
  );
}
