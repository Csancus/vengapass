import { ACCOUNT_SEGMENTS, LANGS, PREFIXED_LANGS, SEGMENTS, TODO_SEGMENT, isLang, type Lang, type PrefixedLang } from "./config";
import { LANDING_SLUGS } from "./slugs";
import { TOP10_SLUGS } from "./top10-slugs";

const invert = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const per = <T,>(f: (l: PrefixedLang) => T) => Object.fromEntries(PREFIXED_LANGS.map((l) => [l, f(l)])) as Record<PrefixedLang, T>;
const SEG_ES = per((l) => invert(SEGMENTS[l]));
const ACC_ES = per((l) => invert(ACCOUNT_SEGMENTS[l]));
const LANDING_ES = per((l) => invert(LANDING_SLUGS[l]));
const TOP10_ES = per((l) => invert(TOP10_SLUGS[l]));

function split(href: string) {
  const i = href.search(/[?#]/);
  return i < 0 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}

const get = (o: Record<string, string>, k: string | undefined) => (k !== undefined && Object.hasOwn(o, k) ? o[k] : undefined);

/** Localize a canonical Spanish path ("/producto/x?y") for a language. External links pass through. */
export function lp(lang: Lang, href: string): string {
  if (lang === "es" || !href.startsWith("/") || href.startsWith("//")) return href;
  const [path, rest] = split(href);
  const segs = path.split("/").filter(Boolean);
  if (!segs.length) return `/${lang}${rest}`;
  const [first, second] = segs;
  if (first === "mi-cuenta" && second) segs[1] = get(ACCOUNT_SEGMENTS[lang], second) ?? second;
  segs[0] = get(SEGMENTS[lang], first) ?? get(LANDING_SLUGS[lang], first) ?? first;
  if (first === "tenerife") placeSegs(segs, (s) => (s === "que-hacer" ? TODO_SEGMENT[lang] : s), (s) => get(TOP10_SLUGS[lang], s) ?? s);
  return `/${lang}/${segs.join("/")}${rest}`;
}

/** Inverse of lp: any public path (Spanish or /<lang>/…) → canonical Spanish path. */
export function toEs(href: string): string {
  const [path, rest] = split(href);
  const segs = path.split("/").filter(Boolean);
  if (segs[0] === "es") segs.shift();
  const lang = segs[0];
  if (!isLang(lang) || lang === "es") return `/${segs.join("/")}${rest}`;
  segs.shift();
  if (!segs.length) return `/${rest}`;
  const [first, second] = segs;
  segs[0] = get(SEG_ES[lang], first) ?? get(LANDING_ES[lang], first) ?? first;
  if (segs[0] === "mi-cuenta" && second) segs[1] = get(ACC_ES[lang], second) ?? second;
  if (segs[0] === "tenerife") placeSegs(segs, (s) => (s === TODO_SEGMENT[lang] ? "que-hacer" : s), (s) => get(TOP10_ES[lang], s) ?? s);
  return `/${segs.join("/")}${rest}`;
}

/**
 * Places section below /tenerife: the "things to do" segment (/tenerife/que-hacer, /tenerife/<place>/que-hacer)
 * and the translated top-10 slug (/tenerife/top-10/<slug>). Mutates segs (already split, first = tenerife segment).
 */
function placeSegs(segs: string[], todo: (s: string) => string, top10: (s: string) => string) {
  if (segs[1] === "top-10") {
    if (segs.length === 3) segs[2] = top10(segs[2]);
  } else if (segs.length === 2) segs[1] = todo(segs[1]);
  else if (segs.length === 3) segs[2] = todo(segs[2]);
}

/**
 * Same page in another language. Blog posts have a different slug per language, so for them
 * this falls back to the blog index; the header upgrades the link from the page's hreflang tags.
 */
export function switchLang(pathname: string, to: Lang) {
  const es = toEs(pathname);
  return /^\/blog\/[^/?#]+/.test(es) ? lp(to, "/blog") : lp(to, es);
}

/**
 * canonical + hreflang alternates for a page given its Spanish path. `langs` limits the
 * hreflang set to the languages that really have this page translated (default: all).
 * x-default points to the English page (or Spanish when English is not available).
 */
export function alternates(lang: Lang, esPath: string, langs: readonly Lang[] = LANGS) {
  const languages: Record<string, string> = Object.fromEntries(langs.map((l) => [l, lp(l, esPath)]));
  languages["x-default"] = langs.includes("en") ? lp("en", esPath) : esPath;
  return { canonical: lp(lang, esPath), languages };
}
