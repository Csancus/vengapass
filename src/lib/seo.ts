import type { Metadata } from "next";
import { LANGS, OG_LOCALE, type Lang } from "./i18n/config";
import { alternates } from "./i18n/paths";

/**
 * Metadata for a public page. Next replaces (does not merge) nested objects such as
 * openGraph between layout and page, so every page needs the full set: canonical,
 * hreflang, og:title/description/url/locale/siteName and the Twitter card.
 */
export function pageMeta(opts: {
  lang: Lang;
  esPath: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  /** Use when the URLs are not derived from the Spanish path (e.g. blog posts with their own slugs). */
  alternates?: Metadata["alternates"];
  /**
   * Languages in which this page has its own text (default: all). hreflang lists only these, and
   * the page is noindex in any other language (it shows fallback text: no duplicate thin pages).
   */
  langs?: readonly Lang[];
  robots?: Metadata["robots"];
  /** Use the title as-is, without the "| Vengapass" template. */
  absoluteTitle?: boolean;
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[]; tags?: string[] };
}): Metadata {
  const alt = opts.alternates ?? alternates(opts.lang, opts.esPath, opts.langs);
  const robots = opts.robots ?? (opts.langs && !opts.langs.includes(opts.lang) ? { index: false, follow: true } : undefined);
  const url = typeof alt?.canonical === "string" ? alt.canonical : undefined;
  // A page-level openGraph object hides the file-based opengraph-image of [lang], so point to it explicitly.
  const image = opts.image ?? `/${opts.lang}/opengraph-image`;
  return {
    title: opts.absoluteTitle || !withBrand(opts.title) ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: alt,
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: "Vengapass",
      locale: OG_LOCALE[opts.lang],
      alternateLocale: LANGS.filter((l) => l !== opts.lang).map((l) => OG_LOCALE[l]),
      type: opts.type ?? "website",
      images: [image],
      ...(opts.type === "article" && opts.article ? opts.article : {}),
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
    ...(robots ? { robots } : {}),
  };
}

const BRAND_SUFFIX = " | Vengapass";
const TITLE_MAX = 60;

/**
 * Whether the layout's "%s | Vengapass" template should be applied: not when the title already names the
 * brand (no "Vengapass … | Vengapass") and not when the suffix would push it past ~60 characters.
 */
export function withBrand(title: string) {
  return !/vengapass/i.test(title) && title.length + BRAND_SUFFIX.length <= TITLE_MAX;
}

/** Trim a description to ~155 characters on a word boundary. */
export function clip(s: string, max = 155) {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
