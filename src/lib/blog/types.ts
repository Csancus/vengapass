import type { Lang } from "../i18n/config";

// Blog engine types. Client-safe (no server imports).

export type PostStatus = "borrador" | "publicado";

export interface BlogPost {
  id: string;
  /** Translation group: the ES and EN versions of one article share it (hreflang). */
  group: string;
  lang: Lang;
  slug: string;
  status: PostStatus;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  excerpt: string;
  coverUrl: string;
  coverAlt: string;
  category: string;
  tags: string[];
  author: string;
  /** ISO date (YYYY-MM-DD) shown on the post and used for ordering. */
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  /** Soft delete: hidden everywhere, restorable from the admin. */
  deletedAt?: string;
  /**
   * Rich text as HTML (Tiptap output). Embeddable blocks are empty divs:
   *   <div data-block="offer-card" data-slug="offer-slug"></div>
   *   <div data-block="offer-grid" data-category="bienestar" data-zone="costa-adeje" data-limit="3"></div>
   *   <div data-block="promo" data-image="https://…" data-alt="…" data-title="…" data-text="…" data-cta-label="…" data-cta-href="/tienda"></div>
   * Stored as written, sanitized on render.
   */
  html: string;
  /** Extra offers shown under the article (offer slugs). Offers used in blocks are added automatically. */
  relatedOffers: string[];
}

export const BLOG_CATEGORIES: Record<Lang, string[]> = {
  es: ["Qué hacer", "Gastro", "Experiencias", "Bienestar", "Zonas", "Para negocios"],
  en: ["Things to do", "Food and drink", "Experiences", "Wellness", "Areas", "For businesses"],
};

export const BUSINESS_CATEGORY = { es: "Para negocios", en: "For businesses" } as const;

export const readingMinutes = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Public path of a post in its own language (blog posts carry their own slug per language). */
export const postPath = (p: Pick<BlogPost, "lang" | "slug">) => (p.lang === "en" ? `/en/blog/${p.slug}` : `/blog/${p.slug}`);
