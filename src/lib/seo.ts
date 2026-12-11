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
  opts = { ...opts, description: padDescription(opts.description, opts.lang) };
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

// Generic closing sentences for descriptions that come out short (product summaries, contact/map pages…).
const DESC_TAIL: Record<Lang, string[]> = {
  es: ["Ofertas de negocios locales de Tenerife.", "Compra online y recibe tu bono al instante."],
  en: ["Deals from local businesses in Tenerife.", "Buy online and get your voucher instantly."],
  fr: ["Offres de commerces locaux à Tenerife.", "Achetez en ligne et recevez votre bon aussitôt."],
  de: ["Angebote lokaler Betriebe auf Teneriffa.", "Online kaufen, Gutschein sofort erhalten."],
  it: ["Offerte di attività locali a Tenerife.", "Compra online e ricevi subito il buono."],
  ru: ["Предложения местных заведений Тенерифе.", "Купите онлайн и сразу получите купон."],
};

/** Brings a description under ~120 characters up to a useful length (max 158) with the language's closing sentences. */
export function padDescription(desc: string, lang: Lang): string {
  let d = desc.replace(/\s+/g, " ").trim();
  if (!d) return d;
  for (const extra of DESC_TAIL[lang] ?? []) {
    if (d.length >= 120) break;
    if (d.toLowerCase().includes(extra.toLowerCase().slice(0, 20))) continue;
    const next = `${/[.!?…]$/.test(d) ? d : `${d}.`} ${extra}`;
    if (next.length <= 158) d = next;
  }
  return d;
}
