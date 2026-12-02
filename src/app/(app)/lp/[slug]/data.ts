import type { CategorySlug } from "@/lib/types";

export interface AdLanding {
  slug: string;
  name: string;
  audience: string;
  lang: "es" | "en" | "de";
  kind: "b2c" | "b2b";
  eyebrow: string;
  h1: string;
  sub: string;
  cta: string;
  bullets: string[];
  filter?: { categories?: CategorySlug[]; tags?: string[] };
}

// Paid-traffic landing pages: no navigation, one goal, noindex.
export const adLandings: AdLanding[] = [
  {
    slug: "ofertas-tenerife",
    name: "Turistas ES · ofertas generales",
    audience: "Google Ads búsqueda «ofertas tenerife», «qué hacer en tenerife»",
    lang: "es",
    kind: "b2c",
    eyebrow: "Solo esta semana en Tenerife",
    h1: "Hasta -40 % en los mejores planes de Tenerife",
    sub: "Teide, barcos con delfines, spa y cenas con vistas. Compra en un minuto y recibe tu bono al instante.",
    cta: "Ver ofertas",
    bullets: ["Bono al instante por email", "Pago seguro con Stripe", "Negocios locales verificados"],
  },
  {
    slug: "tenerife-deals",
    name: "Tourists EN · Meta Ads",
    audience: "Meta Ads, UK/IE tourists already on the island",
    lang: "en",
    kind: "b2c",
    eyebrow: "Local deals in Tenerife",
    h1: "Save up to 40% on the best things to do in Tenerife",
    sub: "Mount Teide tours, dolphin boats, spa days and sea-view dinners, from local businesses. Instant voucher on your phone.",
    cta: "See the deals",
    bullets: ["Instant voucher with QR code", "Secure payment with Stripe", "Verified local businesses"],
    filter: { categories: ["experiencias", "bienestar", "restaurantes"] },
  },
  {
    slug: "spa-pareja-tenerife",
    name: "Parejas · spa y cenas",
    audience: "Google Ads «spa tenerife pareja», «cena romántica tenerife»",
    lang: "es",
    kind: "b2c",
    eyebrow: "Planes para dos",
    h1: "Spa, cenas y atardeceres en pareja, más baratos",
    sub: "Regala o disfruta un plan para dos en Tenerife. Bono sin precio si es un regalo.",
    cta: "Ver planes en pareja",
    bullets: ["Perfecto para regalar", "Elegís la fecha después", "Hasta 90 días de validez"],
    filter: { tags: ["pareja"] },
  },
  {
    slug: "negocios-tenerife",
    name: "Negocios · captación B2B",
    audience: "Google Ads «publicidad restaurante tenerife», Meta Ads a dueños de negocios locales",
    lang: "es",
    kind: "b2b",
    eyebrow: "Para restaurantes, spas y actividades",
    h1: "Clientes nuevos para tu negocio, sin pagar por adelantado",
    sub: "Publica tu oferta gratis en Vengapass. Solo pagas comisión cuando vendes, y durante el lanzamiento es 0 %.",
    cta: "Quiero más clientes",
    bullets: ["Alta gratuita en 24–48 h", "Sin cuota ni permanencia", "Validación de bonos desde el móvil"],
  },
];

export const adminLps = adLandings.map(({ slug, name, audience }) => ({ slug, name, audience }));
export const getAdLanding = (slug: string) => adLandings.find((l) => l.slug === slug);
