import "server-only";
import sanitizeHtml from "sanitize-html";

const BLOCK_ATTRS = ["data-block", "data-slug", "data-category", "data-zone", "data-limit", "data-image", "data-alt", "data-title", "data-text", "data-cta-label", "data-cta-href"];
const SITE_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://vengapass.com").host;

/** Allow-list sanitizer for stored post HTML. Runs on every render, so old rows are covered too. */
export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["h2", "h3", "h4", "p", "br", "strong", "b", "em", "i", "u", "s", "ul", "ol", "li", "a", "blockquote", "img", "hr", "div", "figure", "figcaption", "code"],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
      div: BLOCK_ATTRS,
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https"] },
    allowProtocolRelative: false,
    transformTags: {
      // The page already has the post title as <h1>.
      h1: "h2",
      img: (tag, attribs) => ({ tagName: tag, attribs: { ...attribs, alt: attribs.alt ?? "", loading: "lazy", decoding: "async" } }),
      a: (tag, attribs) => {
        const href = attribs.href ?? "";
        let external = false;
        try {
          external = /^https?:/i.test(href) && new URL(href).host !== SITE_HOST;
        } catch {}
        return { tagName: tag, attribs: external ? { ...attribs, target: "_blank", rel: "noopener nofollow" } : { href, ...(attribs.title ? { title: attribs.title } : {}) } };
      },
    },
    // Plain divs are dropped (content kept); only block placeholders survive.
    exclusiveFilter: (frame) => frame.tag === "div" && !frame.attribs["data-block"] && !frame.text.trim(),
  });
}

export type Block =
  | { type: "offer-card"; slug: string }
  | { type: "offer-grid"; category?: string; zone?: string; limit: number }
  | { type: "promo"; image?: string; alt?: string; title?: string; text?: string; ctaLabel?: string; ctaHref?: string };

export type Piece = { html: string } | { block: Block };

const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Split sanitized HTML into rich-text chunks and embeddable blocks. */
export function splitBlocks(clean: string): Piece[] {
  const out: Piece[] = [];
  const re = /<div ([^>]*data-block="[a-z-]+"[^>]*)>\s*<\/div>/g;
  let last = 0;
  for (let m = re.exec(clean); m; m = re.exec(clean)) {
    if (m.index > last) out.push({ html: clean.slice(last, m.index) });
    last = m.index + m[0].length;
    const a: Record<string, string> = {};
    for (const am of m[1].matchAll(/data-([a-z-]+)="([^"]*)"/g)) a[am[1]] = decode(am[2]);
    if (a.block === "offer-card" && a.slug) out.push({ block: { type: "offer-card", slug: a.slug } });
    else if (a.block === "offer-grid") out.push({ block: { type: "offer-grid", category: a.category || undefined, zone: a.zone || undefined, limit: Math.min(6, Math.max(1, Number(a.limit) || 3)) } });
    else if (a.block === "promo") out.push({ block: { type: "promo", image: a.image, alt: a.alt, title: a.title, text: a.text, ctaLabel: a["cta-label"], ctaHref: a["cta-href"] } });
  }
  if (last < clean.length) out.push({ html: clean.slice(last) });
  return out.filter((p) => !("html" in p) || p.html.trim());
}

/** Offer slugs referenced by offer-card blocks (for "related offers"). */
export const blockOfferSlugs = (html: string) => [...html.matchAll(/data-block="offer-card"[^>]*data-slug="([^"]+)"/g)].map((m) => m[1]);
