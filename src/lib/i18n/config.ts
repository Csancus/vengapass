// Shared by next.config.ts (rewrites) and the app. Keep it dependency-free.

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (s: string | undefined): s is Lang => !!s && (LANGS as readonly string[]).includes(s);

/**
 * Spanish canonical first path segment → English segment.
 * Internally every page lives under /[lang]/<spanish-segment>; next.config rewrites
 * /en/<english-segment> to /en/<spanish-segment> and / to /es.
 */
export const SEGMENTS: Record<string, string> = {
  tienda: "shop",
  "categoria-producto": "category",
  producto: "product",
  vendors: "vendors",
  negocios: "businesses",
  "para-negocios": "for-businesses",
  "como-funciona": "how-it-works",
  blog: "blog",
  carrito: "cart",
  "finalizar-pedido": "checkout",
  "pedido-confirmado": "order-confirmed",
  acceder: "login",
  "mi-cuenta": "account",
  favoritos: "favorites",
  contacto: "contact",
  mapa: "map",
  tenerife: "tenerife",
  "condiciones-generales": "terms",
  "aviso-legal": "legal-notice",
  "politica-de-privacidad": "privacy-policy",
  "politica-de-cookies-ue": "cookie-policy",
  "registro-de-vendedor": "become-a-partner",
  "registro-enviado": "application-sent",
  "finalizar-registro": "complete-registration",
  feedback: "feedback",
};

/** Second-level segments under /mi-cuenta. */
export const ACCOUNT_SEGMENTS: Record<string, string> = { bonos: "vouchers", pedidos: "orders", perfil: "profile" };

export const LOCALE: Record<Lang, string> = { es: "es-ES", en: "en-GB" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_ES", en: "en_GB" };
