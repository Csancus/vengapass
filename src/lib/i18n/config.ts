// Shared by next.config.ts (rewrites) and the app. Keep it dependency-free.
//
// Adding a language: add its code to LANGS, its names/locales below, its path segments in
// SEGMENTS and ACCOUNT_SEGMENTS, its landing slugs in slugs.ts, then let `tsc` list every
// UI dictionary (Record<Lang, …>) that needs the new strings. Long content (catalogue
// overlays, landings, zone guides, legal) is optional per language and falls back to English.

export const LANGS = ["es", "en", "fr", "de", "it", "ru"] as const;
export type Lang = (typeof LANGS)[number];
/** Languages served under a /<lang> prefix (Spanish lives at the root). */
export type PrefixedLang = Exclude<Lang, "es">;
export const PREFIXED_LANGS = LANGS.filter((l): l is PrefixedLang => l !== "es");
export const isLang = (s: string | undefined | null): s is Lang => !!s && (LANGS as readonly string[]).includes(s);

/** Native names for the language switch. */
export const LANG_NAMES: Record<Lang, string> = { es: "Español", en: "English", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский" };

export const LOCALE: Record<Lang, string> = { es: "es-ES", en: "en-GB", fr: "fr-FR", de: "de-DE", it: "it-IT", ru: "ru-RU" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_ES", en: "en_GB", fr: "fr_FR", de: "de_DE", it: "it_IT", ru: "ru_RU" };

/** Content lookup order: the language itself, then English, then Spanish (the source of truth). */
export const fallbackChain = (lang: Lang): Lang[] => [...new Set<Lang>([lang, "en", "es"])];

/** Value for a language from a partial map, following fallbackChain. */
export function pickLang<T>(map: { es: T } & Partial<Record<Lang, T>>, lang: Lang): T {
  for (const l of fallbackChain(lang)) {
    const v = map[l];
    if (v !== undefined) return v;
  }
  return map.es;
}

/** Language of a public path ("/fr/boutique" → "fr", "/tienda" → "es"). */
export function langOfPath(path: string | null | undefined): Lang {
  const first = (path ?? "").split(/[/?#]/).filter(Boolean)[0];
  return isLang(first) ? first : "es";
}

/** The Spanish first path segments (every page lives under src/app/[lang]/<spanish-segment>). */
export type SegmentEs =
  | "tienda" | "categoria-producto" | "producto" | "vendors" | "negocios" | "para-negocios" | "como-funciona" | "blog"
  | "carrito" | "finalizar-pedido" | "pedido-confirmado" | "acceder" | "mi-cuenta" | "favoritos" | "contacto" | "mapa"
  | "tenerife" | "condiciones-generales" | "aviso-legal" | "politica-de-privacidad" | "politica-de-cookies-ue"
  | "registro-de-vendedor" | "registro-enviado" | "finalizar-registro" | "feedback";

/**
 * Spanish canonical first path segment → localized segment, per prefixed language.
 * next.config rewrites /<lang>/<localized> to /<lang>/<spanish> (and / to /es) and 308-redirects
 * /<lang>/<spanish> to the localized URL. Latin characters only (Russian is transliterated).
 */
export const SEGMENTS: Record<PrefixedLang, Record<SegmentEs, string>> = {
  en: {
    tienda: "shop", "categoria-producto": "category", producto: "product", vendors: "vendors", negocios: "businesses",
    "para-negocios": "for-businesses", "como-funciona": "how-it-works", blog: "blog", carrito: "cart", "finalizar-pedido": "checkout",
    "pedido-confirmado": "order-confirmed", acceder: "login", "mi-cuenta": "account", favoritos: "favorites", contacto: "contact",
    mapa: "map", tenerife: "tenerife", "condiciones-generales": "terms", "aviso-legal": "legal-notice",
    "politica-de-privacidad": "privacy-policy", "politica-de-cookies-ue": "cookie-policy", "registro-de-vendedor": "become-a-partner",
    "registro-enviado": "application-sent", "finalizar-registro": "complete-registration", feedback: "feedback",
  },
  fr: {
    tienda: "boutique", "categoria-producto": "categorie", producto: "produit", vendors: "etablissements", negocios: "commerces",
    "para-negocios": "professionnels", "como-funciona": "comment-ca-marche", blog: "blog", carrito: "panier", "finalizar-pedido": "commande",
    "pedido-confirmado": "commande-confirmee", acceder: "connexion", "mi-cuenta": "mon-compte", favoritos: "favoris", contacto: "contact",
    mapa: "carte", tenerife: "tenerife", "condiciones-generales": "conditions-generales", "aviso-legal": "mentions-legales",
    "politica-de-privacidad": "politique-de-confidentialite", "politica-de-cookies-ue": "politique-cookies", "registro-de-vendedor": "devenir-partenaire",
    "registro-enviado": "demande-envoyee", "finalizar-registro": "finaliser-inscription", feedback: "avis",
  },
  de: {
    tienda: "shop", "categoria-producto": "kategorie", producto: "produkt", vendors: "anbieter", negocios: "unternehmen",
    "para-negocios": "fuer-unternehmen", "como-funciona": "so-funktionierts", blog: "blog", carrito: "warenkorb", "finalizar-pedido": "kasse",
    "pedido-confirmado": "bestellung-bestaetigt", acceder: "anmelden", "mi-cuenta": "mein-konto", favoritos: "favoriten", contacto: "kontakt",
    mapa: "karte", tenerife: "teneriffa", "condiciones-generales": "agb", "aviso-legal": "impressum",
    "politica-de-privacidad": "datenschutz", "politica-de-cookies-ue": "cookie-richtlinie", "registro-de-vendedor": "partner-werden",
    "registro-enviado": "anfrage-gesendet", "finalizar-registro": "registrierung-abschliessen", feedback: "feedback",
  },
  it: {
    tienda: "negozio", "categoria-producto": "categoria", producto: "prodotto", vendors: "attivita", negocios: "locali",
    "para-negocios": "per-le-aziende", "como-funciona": "come-funziona", blog: "blog", carrito: "carrello", "finalizar-pedido": "cassa",
    "pedido-confirmado": "ordine-confermato", acceder: "accedi", "mi-cuenta": "il-mio-account", favoritos: "preferiti", contacto: "contatti",
    mapa: "mappa", tenerife: "tenerife", "condiciones-generales": "condizioni-generali", "aviso-legal": "note-legali",
    "politica-de-privacidad": "privacy", "politica-de-cookies-ue": "cookie-policy", "registro-de-vendedor": "diventa-partner",
    "registro-enviado": "richiesta-inviata", "finalizar-registro": "completa-registrazione", feedback: "feedback",
  },
  ru: {
    tienda: "magazin", "categoria-producto": "kategoriya", producto: "produkt", vendors: "zavedeniya", negocios: "kompanii",
    "para-negocios": "dlya-biznesa", "como-funciona": "kak-eto-rabotaet", blog: "blog", carrito: "korzina", "finalizar-pedido": "oformlenie-zakaza",
    "pedido-confirmado": "zakaz-podtverzhden", acceder: "vhod", "mi-cuenta": "moy-akkaunt", favoritos: "izbrannoe", contacto: "kontakty",
    mapa: "karta", tenerife: "tenerife", "condiciones-generales": "usloviya", "aviso-legal": "pravovaya-informatsiya",
    "politica-de-privacidad": "politika-konfidentsialnosti", "politica-de-cookies-ue": "politika-cookie", "registro-de-vendedor": "stat-partnerom",
    "registro-enviado": "zayavka-otpravlena", "finalizar-registro": "zavershit-registratsiyu", feedback: "otzyv",
  },
};

/**
 * "Things to do" sub-page of a place: /tenerife/<place>/que-hacer and /tenerife/que-hacer (the island).
 * next.config rewrites the localized segment to que-hacer and redirects /<lang>/…/que-hacer to it.
 */
export const TODO_SEGMENT: Record<Lang, string> = { es: "que-hacer", en: "things-to-do", fr: "que-faire", de: "unternehmungen", it: "cosa-fare", ru: "chem-zanyatsya" };

/** Second-level segments under /mi-cuenta. */
export type AccountSegmentEs = "bonos" | "pedidos" | "perfil";
export const ACCOUNT_SEGMENTS: Record<PrefixedLang, Record<AccountSegmentEs, string>> = {
  en: { bonos: "vouchers", pedidos: "orders", perfil: "profile" },
  fr: { bonos: "bons", pedidos: "commandes", perfil: "profil" },
  de: { bonos: "gutscheine", pedidos: "bestellungen", perfil: "profil" },
  it: { bonos: "buoni", pedidos: "ordini", perfil: "profilo" },
  ru: { bonos: "kupony", pedidos: "zakazy", perfil: "profil" },
};

/** Map navigator.languages entries ("fr-CA", "de") to one of our languages. */
export function matchBrowserLang(tags: readonly string[]): Lang | undefined {
  for (const tag of tags) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLang(base)) return base;
  }
  return undefined;
}
