import type { ZoneGuide } from "../data/zone-guides";
import type { CategorySlug, Landing, OfferSection } from "../types";

// Shapes of the per-language content overlays (src/lib/data/<lang>/*). Every overlay is optional:
// a missing entry falls back to English, then to the Spanish source (see localize.ts).

export type CategoryT = { label: string; name: string; seoTitle: string; h1: string; intro: string };
export type ZoneT = { intro: string; highlights: string[] };
export type VendorT = { description: string; hours: string };
export type OfferT = {
  title: string;
  shortTitle: string;
  summary: string;
  duration?: string;
  sections: OfferSection[];
  conditions: string[];
};

/** Catalogue overlay of one language, keyed like the Spanish catalogue (category/zone/vendor slug, offer id). */
export interface CatalogT {
  categories: Partial<Record<CategorySlug, CategoryT>>;
  zones: Record<string, ZoneT>;
  vendors: Record<string, VendorT>;
  offers: Record<number, OfferT>;
}

/** Translated landing, keyed by the SPANISH landing slug. Its URL slug comes from i18n/slugs.ts. */
export type LandingT = Pick<Landing, "title" | "h1" | "h2" | "description" | "intro" | "blocks" | "faq" | "keyword">;

/** Zone guides keyed by zone slug; district guides keyed by "<zone>/<district>". */
export interface ZoneGuidesT {
  zones: Record<string, ZoneGuide>;
  districts: Record<string, ZoneGuide & { h1: string }>;
}
