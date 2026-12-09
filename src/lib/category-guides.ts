import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fallbackChain, type Lang } from "./i18n/config";
import type { Faq } from "./places/data";

/**
 * Editorial guide of a category page (content/categories/<lang>/<slug>.json), rendered below the offer listing:
 * an H2, sections (H2 + markdown with Spanish canonical links, see src/components/places/place-md.tsx) and a FAQ.
 * Read along the fallback chain (lang → en → es); cached per process except in `next dev`.
 */
export interface CategoryGuide {
  h2: string;
  sections: { h2: string; md: string }[];
  faq?: Faq[];
}

const ROOT = path.join(process.cwd(), "content", "categories");
const DEV = process.env.NODE_ENV === "development";
const memo = new Map<string, CategoryGuide | undefined>();

function read(lang: Lang, slug: string): CategoryGuide | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const key = `${lang}/${slug}`;
  if (!DEV && memo.has(key)) return memo.get(key);
  const f = path.join(ROOT, lang, `${slug}.json`);
  let out: CategoryGuide | undefined;
  if (existsSync(f)) {
    try {
      out = JSON.parse(readFileSync(f, "utf8")) as CategoryGuide;
    } catch (e) {
      throw new Error(`content/categories/${key}.json: ${(e as Error).message}`);
    }
  }
  memo.set(key, out);
  return out;
}

export function categoryGuide(slug: string, lang: Lang): CategoryGuide | undefined {
  for (const l of fallbackChain(lang)) {
    const g = read(l, slug);
    if (g) return g;
  }
  return undefined;
}
