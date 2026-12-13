import { LOCALE, type Lang } from "./i18n/config";

export const eur = (n: number, lang: Lang = "es") =>
  new Intl.NumberFormat(LOCALE[lang], { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);

/** next/image only optimizes the hosts in next.config; other partner photo links are shown unoptimized. */
export const unoptimizedSrc = (src: string) =>
  !src.startsWith("/") && !/^https:\/\/(images\.unsplash\.com\/|vengapass\.com\/wp-content\/uploads\/|(?:jutxadykboxztvwyitux|yxsizvjjjmiphmezcmnf)\.supabase\.co\/storage\/v1\/object\/public\/media\/)/.test(src);

/** Today's date (YYYY-MM-DD) in Tenerife (Atlantic/Canary), for scheduled offers. */
export const todayCanary = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Canary", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

export const fmtDate = (iso: string, lang: Lang = "es") =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
