import { ACCOUNT_SEGMENTS, SEGMENTS, type Lang } from "./config";
import { LANDING_SLUGS } from "./slugs";

const invert = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const SEG_ES = invert(SEGMENTS);
const ACC_ES = invert(ACCOUNT_SEGMENTS);
const LANDING_ES = invert(LANDING_SLUGS);

function split(href: string) {
  const i = href.search(/[?#]/);
  return i < 0 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}

/** Localize a canonical Spanish path ("/producto/x?y") for a language. External links pass through. */
export function lp(lang: Lang, href: string): string {
  if (lang === "es" || !href.startsWith("/") || href.startsWith("//")) return href;
  const [path, rest] = split(href);
  const segs = path.split("/").filter(Boolean);
  if (!segs.length) return `/en${rest}`;
  const [first, second] = segs;
  if (first === "mi-cuenta" && second) segs[1] = ACCOUNT_SEGMENTS[second] ?? second;
  segs[0] = SEGMENTS[first] ?? LANDING_SLUGS[first] ?? first;
  return `/en/${segs.join("/")}${rest}`;
}

/** Inverse of lp: any public path (Spanish or /en/…) → canonical Spanish path. */
export function toEs(href: string): string {
  const [path, rest] = split(href);
  const segs = path.split("/").filter(Boolean);
  if (segs[0] === "es") segs.shift();
  if (segs[0] !== "en") return `/${segs.join("/")}${rest}`;
  segs.shift();
  if (!segs.length) return `/${rest}`;
  const [first, second] = segs;
  segs[0] = SEG_ES[first] ?? LANDING_ES[first] ?? first;
  if (segs[0] === "mi-cuenta" && second) segs[1] = ACC_ES[second] ?? second;
  return `/${segs.join("/")}${rest}`;
}

/**
 * Same page in another language. Blog posts have a different slug per language, so for them
 * this falls back to the blog index; the header upgrades the link from the page's hreflang tags.
 */
export function switchLang(pathname: string, to: Lang) {
  const es = toEs(pathname);
  return /^\/blog\/[^/?#]+/.test(es) ? lp(to, "/blog") : lp(to, es);
}

/** canonical + hreflang alternates for a page given its Spanish path. */
export function alternates(lang: Lang, esPath: string) {
  return {
    canonical: lp(lang, esPath),
    languages: { es: esPath, en: lp("en", esPath), "x-default": esPath },
  };
}
