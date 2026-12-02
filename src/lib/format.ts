import { LOCALE, type Lang } from "./i18n/config";

export const eur = (n: number, lang: Lang = "es") =>
  new Intl.NumberFormat(LOCALE[lang], { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);

export const fmtDate = (iso: string, lang: Lang = "es") =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
