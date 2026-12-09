import type { Lang } from "@/lib/i18n/config";
import type { CategorySlug } from "@/lib/types";

export interface AdLanding {
  slug: string;
  name: string;
  audience: string;
  lang: Lang;
  kind: "b2c" | "b2b";
  eyebrow: string;
  h1: string;
  sub: string;
  cta: string;
  bullets: string[];
  filter?: { categories?: CategorySlug[]; tags?: string[] };
}

const TOURIST_CATS: CategorySlug[] = ["experiencias", "bienestar", "restaurantes"];

// Paid-traffic landing pages: no navigation, one goal, noindex. One for buyers (b2c) and one for
// businesses (b2b) in every site language. Claims stay factual (no ratings, no launch promos).
export const adLandings: AdLanding[] = [
  // ───────────── buyers ─────────────
  {
    slug: "ofertas-tenerife",
    name: "Compradores ES · ofertas generales",
    audience: "Google Ads «ofertas tenerife», «qué hacer en tenerife»; residentes y turistas nacionales",
    lang: "es",
    kind: "b2c",
    eyebrow: "Planes con descuento en Tenerife",
    h1: "Los mejores planes de Tenerife, más baratos",
    sub: "Excursiones al Teide, salidas en barco, spa y cenas con vistas, de negocios locales. Compras en un minuto y recibes tu bono al instante.",
    cta: "Ver ofertas",
    bullets: ["Bono al instante por email y en tu cuenta", "Pago seguro", "Negocios locales revisados por nuestro equipo"],
  },
  {
    slug: "tenerife-deals",
    name: "Buyers EN · Meta Ads",
    audience: "Meta / Google Ads, UK and Irish tourists before or during their trip",
    lang: "en",
    kind: "b2c",
    eyebrow: "Local deals in Tenerife",
    h1: "The best things to do in Tenerife, for less",
    sub: "Mount Teide tours, boat trips, spa days and sea-view dinners from local businesses. Book in a minute and get your voucher on your phone straight away.",
    cta: "See the deals",
    bullets: ["Instant voucher with QR code", "Secure payment", "Local businesses checked by our team"],
    filter: { categories: TOURIST_CATS },
  },
  {
    slug: "bons-plans-tenerife",
    name: "Acheteurs FR · Meta / Google Ads",
    audience: "Touristes français : « que faire à Tenerife », « activités Tenerife »",
    lang: "fr",
    kind: "b2c",
    eyebrow: "Bons plans à Tenerife",
    h1: "Les meilleures activités à Tenerife, à prix doux",
    sub: "Excursions au Teide, sorties en mer, spa et dîners face à l’océan, chez des prestataires locaux. Réservez en une minute : votre bon arrive aussitôt sur votre téléphone.",
    cta: "Voir les offres",
    bullets: ["Bon reçu immédiatement, avec QR code", "Paiement sécurisé", "Établissements locaux vérifiés par notre équipe"],
    filter: { categories: TOURIST_CATS },
  },
  {
    slug: "teneriffa-angebote",
    name: "Käufer DE · Meta / Google Ads",
    audience: "Deutsche Urlauber: „Teneriffa Aktivitäten“, „Teneriffa Ausflüge“",
    lang: "de",
    kind: "b2c",
    eyebrow: "Lokale Angebote auf Teneriffa",
    h1: "Die schönsten Erlebnisse auf Teneriffa – günstiger",
    sub: "Touren zum Teide, Bootsausflüge, Spa-Tage und Abendessen mit Meerblick von lokalen Anbietern. In einer Minute gebucht, der Gutschein kommt sofort aufs Handy.",
    cta: "Angebote ansehen",
    bullets: ["Gutschein sofort per E-Mail, mit QR-Code", "Sichere Zahlung", "Lokale Anbieter, von uns geprüft"],
    filter: { categories: TOURIST_CATS },
  },
  {
    slug: "offerte-tenerife",
    name: "Acquirenti IT · Meta / Google Ads",
    audience: "Turisti italiani: «cosa fare a Tenerife», «escursioni Tenerife»",
    lang: "it",
    kind: "b2c",
    eyebrow: "Offerte locali a Tenerife",
    h1: "Le migliori esperienze a Tenerife, spendendo meno",
    sub: "Escursioni sul Teide, uscite in barca, spa e cene vista oceano, proposte da realtà locali. Prenoti in un minuto e ricevi subito il buono sul telefono.",
    cta: "Vedi le offerte",
    bullets: ["Buono subito disponibile, con codice QR", "Pagamento sicuro", "Attività locali verificate dal nostro team"],
    filter: { categories: TOURIST_CATS },
  },
  {
    slug: "skidki-tenerife",
    name: "Покупатели RU · Meta / Google Ads",
    audience: "Русскоязычные туристы и жители: «что посмотреть на Тенерифе», «экскурсии на Тенерифе»",
    lang: "ru",
    kind: "b2c",
    eyebrow: "Местные предложения на Тенерифе",
    h1: "Лучшие впечатления на Тенерифе — дешевле",
    sub: "Экскурсии на Тейде, морские прогулки, спа и ужины с видом на океан от местных заведений. Покупка за минуту — купон сразу приходит на телефон.",
    cta: "Смотреть предложения",
    bullets: ["Купон с QR-кодом приходит сразу", "Безопасная оплата", "Местные заведения, проверенные нашей командой"],
    filter: { categories: TOURIST_CATS },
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

  // ───────────── businesses ─────────────
  {
    slug: "negocios-tenerife",
    name: "Negocios ES · captación B2B",
    audience: "Google Ads «publicidad restaurante tenerife», Meta Ads a dueños de negocios locales",
    lang: "es",
    kind: "b2b",
    eyebrow: "Para restaurantes, spas y actividades",
    h1: "Clientes nuevos para tu negocio, sin pagar por adelantado",
    sub: "Publica tu oferta gratis en Vengapass, en seis idiomas. Solo pagas comisión cuando vendes, y cobras cada mes los bonos canjeados.",
    cta: "Quiero más clientes",
    bullets: ["Alta gratuita en 24–48 h", "Sin cuota ni permanencia", "Validación de bonos desde el móvil"],
  },
  {
    slug: "tenerife-business",
    name: "Businesses EN · B2B",
    audience: "Meta / Google Ads, English-speaking business owners in Tenerife",
    lang: "en",
    kind: "b2b",
    eyebrow: "For restaurants, spas and activity providers",
    h1: "New customers for your Tenerife business, with nothing to pay upfront",
    sub: "List your offer on Vengapass for free, in six languages. You only pay commission when you sell, and redeemed vouchers are paid out every month.",
    cta: "I want more customers",
    bullets: ["Free sign-up, live in 24–48 h", "No fees, no lock-in", "Redeem vouchers from your phone"],
  },
  {
    slug: "professionnels-tenerife",
    name: "Établissements FR · B2B",
    audience: "Propriétaires francophones d’établissements à Tenerife",
    lang: "fr",
    kind: "b2b",
    eyebrow: "Restaurants, spas et prestataires d’activités",
    h1: "De nouveaux clients pour votre établissement à Tenerife, sans rien payer d’avance",
    sub: "Publiez votre offre gratuitement sur Vengapass, en six langues. Vous ne payez une commission que sur les ventes, et les bons utilisés vous sont versés chaque mois.",
    cta: "Je veux plus de clients",
    bullets: ["Inscription gratuite, en ligne sous 24–48 h", "Sans abonnement ni engagement", "Validation des bons depuis votre mobile"],
  },
  {
    slug: "partner-teneriffa",
    name: "Betriebe DE · B2B",
    audience: "Deutschsprachige Inhaber von Restaurants, Spas und Aktivitäten auf Teneriffa",
    lang: "de",
    kind: "b2b",
    eyebrow: "Für Restaurants, Spas und Aktivitätsanbieter",
    h1: "Neue Gäste für Ihren Betrieb auf Teneriffa – ohne Vorabkosten",
    sub: "Stellen Sie Ihr Angebot kostenlos auf Vengapass ein, in sechs Sprachen. Provision fällt nur an, wenn Sie verkaufen; eingelöste Gutscheine werden monatlich ausgezahlt.",
    cta: "Mehr Gäste gewinnen",
    bullets: ["Kostenlose Anmeldung, online in 24–48 Std.", "Keine Grundgebühr, keine Mindestlaufzeit", "Gutscheine per Handy einlösen"],
  },
  {
    slug: "aziende-tenerife",
    name: "Attività IT · B2B",
    audience: "Titolari italiani di ristoranti, spa e attività a Tenerife",
    lang: "it",
    kind: "b2b",
    eyebrow: "Per ristoranti, spa e attività",
    h1: "Nuovi clienti per la tua attività a Tenerife, senza pagare in anticipo",
    sub: "Pubblica gratis la tua offerta su Vengapass, in sei lingue. Paghi una commissione solo quando vendi e ogni mese ti versiamo l'importo dei buoni riscattati.",
    cta: "Voglio più clienti",
    bullets: ["Iscrizione gratuita, online in 24–48 ore", "Nessun canone, nessun vincolo", "Convalida dei buoni dal telefono"],
  },
  {
    slug: "biznes-tenerife",
    name: "Бизнес RU · B2B",
    audience: "Русскоязычные владельцы ресторанов, спа и экскурсионных компаний на Тенерифе",
    lang: "ru",
    kind: "b2b",
    eyebrow: "Для ресторанов, спа и организаторов экскурсий",
    h1: "Новые клиенты для вашего бизнеса на Тенерифе — без предоплаты",
    sub: "Разместите предложение на Vengapass бесплатно, на шести языках. Комиссию вы платите только с продаж, а деньги за погашенные купоны получаете раз в месяц.",
    cta: "Хочу больше клиентов",
    bullets: ["Бесплатная регистрация, запуск за 24–48 часов", "Без абонплаты и обязательств", "Погашение купонов с телефона"],
  },
];

export const adminLps = adLandings.map(({ slug, name, audience, lang, kind }) => ({ slug, name, audience, lang, kind }));
export const getAdLanding = (slug: string) => adLandings.find((l) => l.slug === slug);
