import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Gift, Mail, QrCode, Search, ShieldCheck, Store, Ticket } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import { IMG } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { Cover } from "@/components/cover";
import { livePosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { lp } from "@/lib/i18n/paths";
import { SITE, allCategories, allZones, eur, filterOffers, live } from "@/lib/queries";

const T = {
  es: {
    active: (n: number) => `${n} ofertas activas en Tenerife`,
    h1a: "Tu pasaporte a los mejores ",
    h1b: "descuentos",
    h1c: " de Tenerife",
    lead: "Restaurantes, cócteles, spa, tours y fiesta en negocios locales. Compra el bono online, recíbelo al instante y paga menos.",
    searchPh: "¿Qué te apetece? Spa, Teide, tapas…",
    searchAria: "Buscar",
    search: "Buscar",
    secure: "Pago seguro con Stripe",
    instant: "Bono al instante",
    verified: "Negocios verificados",
    altTeide: "Ruta en moto por el Teide",
    altTerrace: "Cena con vistas al mar",
    floatTour: "Tour en moto al Teide",
    yourVoucher: "Tu bono",
    explore: "Explora",
    whatPlan: "Descuentos en Tenerife: ¿qué plan te apetece hoy?",
    offers: "Ofertas",
    saveMore: "Ahorra más, disfruta más",
    topSellers: "Las ofertas más vendidas esta semana.",
    seeAll: "Ver todas",
    easy: "Así de fácil",
    buyMinute: "Compra en un minuto, disfruta cuando quieras",
    steps: [
      { t: "Elige tu plan", d: "Filtra por categoría, zona o momento y elige la oferta que más te guste." },
      { t: "Paga seguro", d: "Pagas con tarjeta, Apple Pay o Google Pay. El bono llega a tu email al instante." },
      { t: "Enséñalo y disfruta", d: "Reserva, presenta el código o QR en el negocio y paga menos. Así de simple." },
    ],
    ideas: "Ideas",
    plansMoment: "Planes para cada momento",
    moments: ["En pareja", "Con niños", "De noche", "Si llueve", "Para residentes"],
    allIsland: "Por toda la isla",
    byZone: "Ofertas por zona",
    byZoneSub: "Del sur soleado al norte más verde. Elige dónde estás y descubre qué hay cerca.",
    tenerifeArea: (a: string) => (({ Metropolitana: "Área metropolitana", Interior: "Interior de Tenerife" } as Record<string, string>)[a] ?? `Tenerife ${a}`),
    giftH: "Regala experiencias en Tenerife",
    giftP: "Una cena, un spa o un barco con delfines. El bono llega al instante y la otra persona elige la fecha.",
    giftCta: "Ver ideas de regalo",
    bizH: "¿Tienes un negocio en Tenerife?",
    bizP: "Publica tu oferta gratis y llega a turistas y residentes. Solo pagas cuando vendes. Tú eliges la comisión, desde 0 %.",
    bizCta: "Registra tu negocio gratis",
    bizHow: "Cómo funciona",
    localGuides: "Guías locales",
    tripIdeas: "Ideas para tu viaje",
    allGuides: "Todas las guías",
    doubts: "Dudas",
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Cómo recibo mi bono?", a: "Al terminar el pago te llega un email con tu código único y un QR. También lo tienes siempre en tu cuenta." },
      { q: "¿Dónde y cómo lo uso?", a: "Reserva con el negocio indicando tu número de pedido y enseña el código o el QR al llegar. Ellos lo validan en su panel." },
      { q: "¿Cuánto tiempo es válido?", a: "Cada oferta indica su validez. En general son 90 días desde la compra." },
      { q: "¿Puedo regalarlo?", a: "Sí. Marca la opción de regalo al pagar y te enviamos un bono sin precio, listo para entregar." },
    ],
  },
  en: {
    active: (n: number) => `${n} active deals in Tenerife`,
    h1a: "Your passport to the best ",
    h1b: "deals",
    h1c: " in Tenerife",
    lead: "Restaurants, cocktails, spas, tours and nightlife at local businesses. Buy the voucher online, get it instantly and pay less.",
    searchPh: "What are you in the mood for? Spa, Teide, tapas…",
    searchAria: "Search",
    search: "Search",
    secure: "Secure payment with Stripe",
    instant: "Instant voucher",
    verified: "Verified businesses",
    altTeide: "Motorbike ride around Teide",
    altTerrace: "Dinner with sea views",
    floatTour: "Motorbike tour to Teide",
    yourVoucher: "Your voucher",
    explore: "Explore",
    whatPlan: "Tenerife deals: what do you fancy today?",
    offers: "Deals",
    saveMore: "Save more, enjoy more",
    topSellers: "The best-selling deals this week.",
    seeAll: "See all",
    easy: "As easy as it gets",
    buyMinute: "Buy in a minute, enjoy whenever you like",
    steps: [
      { t: "Pick your plan", d: "Filter by category, area or occasion and choose the deal you like." },
      { t: "Pay securely", d: "Pay by card, Apple Pay or Google Pay. The voucher lands in your inbox instantly." },
      { t: "Show it and enjoy", d: "Book, show the code or QR at the business and pay less. That simple." },
    ],
    ideas: "Ideas",
    plansMoment: "Plans for every occasion",
    moments: ["As a couple", "With kids", "At night", "When it rains", "For residents"],
    allIsland: "All over the island",
    byZone: "Deals by area",
    byZoneSub: "From the sunny south to the greener north. Pick where you are and see what is nearby.",
    tenerifeArea: (a: string) => (({ Sur: "South Tenerife", Norte: "North Tenerife", Metropolitana: "Metropolitan area", Interior: "Inland Tenerife" } as Record<string, string>)[a] ?? a),
    giftH: "Give experiences in Tenerife",
    giftP: "A dinner, a spa day or a boat trip with dolphins. The voucher arrives instantly and they choose the date.",
    giftCta: "See gift ideas",
    bizH: "Own a business in Tenerife?",
    bizP: "List your deal for free and reach tourists and residents. You only pay when you sell. You choose your commission, from 0%.",
    bizCta: "List your business for free",
    bizHow: "How it works",
    localGuides: "Local guides",
    tripIdeas: "Ideas for your trip",
    allGuides: "All guides",
    doubts: "Questions",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "How do I get my voucher?", a: "Once you pay, we email you a unique code and a QR. It is also always available in your account." },
      { q: "Where and how do I use it?", a: "Book with the business quoting your order number and show the code or QR when you arrive. They validate it in their dashboard." },
      { q: "How long is it valid?", a: "Each deal states its validity. Usually it is 90 days from purchase." },
      { q: "Can I give it as a gift?", a: "Yes. Tick the gift option at checkout and we send you a voucher without a price, ready to hand over." },
    ],
  },
  fr: {
    active: (n: number) => `${n} ${n <= 1 ? "offre active" : "offres actives"} à Tenerife`,
    h1a: "Votre passeport pour les meilleurs ",
    h1b: "bons plans",
    h1c: " de Tenerife",
    lead: "Restaurants, cocktails, spa, excursions et soirées dans des établissements locaux. Achetez le bon en ligne, recevez-le immédiatement et payez moins.",
    searchPh: "Une envie ? Spa, Teide, tapas…",
    searchAria: "Rechercher",
    search: "Rechercher",
    secure: "Paiement sécurisé avec Stripe",
    instant: "Bon reçu instantanément",
    verified: "Établissements vérifiés",
    altTeide: "Balade à moto autour du Teide",
    altTerrace: "Dîner avec vue sur la mer",
    floatTour: "Excursion à moto au Teide",
    yourVoucher: "Votre bon",
    explore: "Explorer",
    whatPlan: "Bons plans à Tenerife : qu’est-ce qui vous tente aujourd’hui ?",
    offers: "Offres",
    saveMore: "Dépensez moins, profitez plus",
    topSellers: "Les offres les plus vendues cette semaine.",
    seeAll: "Tout voir",
    easy: "Rien de plus simple",
    buyMinute: "Achetez en une minute, profitez quand vous voulez",
    steps: [
      { t: "Choisissez votre sortie", d: "Filtrez par catégorie, zone ou occasion et choisissez l’offre qui vous plaît." },
      { t: "Payez en toute sécurité", d: "Par carte, Apple Pay ou Google Pay. Le bon arrive dans votre boîte mail dans la foulée." },
      { t: "Montrez-le et profitez", d: "Réservez, présentez le code ou le QR sur place et payez moins. Tout simplement." },
    ],
    ideas: "Idées",
    plansMoment: "Des idées pour chaque occasion",
    moments: ["En couple", "Avec des enfants", "Le soir", "Quand il pleut", "Pour les résidents"],
    allIsland: "Partout sur l’île",
    byZone: "Offres par zone",
    byZoneSub: "Du sud ensoleillé au nord plus verdoyant. Indiquez où vous êtes et découvrez les bons plans autour de vous.",
    tenerifeArea: (a: string) => (({ Sur: "Sud de Tenerife", Norte: "Nord de Tenerife", Metropolitana: "Zone métropolitaine", Interior: "Intérieur de Tenerife" } as Record<string, string>)[a] ?? a),
    giftH: "Offrez des expériences à Tenerife",
    giftP: "Un dîner, un spa ou une sortie en bateau avec les dauphins. Le bon arrive tout de suite et c’est le destinataire qui choisit la date.",
    giftCta: "Voir les idées cadeaux",
    bizH: "Vous avez un établissement à Tenerife ?",
    bizP: "Publiez votre offre gratuitement et touchez touristes et résidents. Vous ne payez que si vous vendez. Vous choisissez votre commission, dès 0 %.",
    bizCta: "Inscrivez votre établissement gratuitement",
    bizHow: "Comment ça marche",
    localGuides: "Guides locaux",
    tripIdeas: "Des idées pour votre séjour",
    allGuides: "Tous les guides",
    doubts: "Questions",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Comment vais-je recevoir mon bon ?", a: "Dès votre paiement validé, vous recevez un e-mail avec votre code unique et un QR. Vous le retrouvez aussi à tout moment dans votre compte." },
      { q: "Où et comment l’utiliser ?", a: "Réservez auprès de l’établissement en indiquant votre numéro de commande et montrez le code ou le QR à votre arrivée. L’établissement le valide depuis son espace pro." },
      { q: "Combien de temps est-il valable ?", a: "Chaque offre indique sa durée de validité. En général, c’est 90 jours à compter de l’achat." },
      { q: "Puis-je l’offrir ?", a: "Oui. Cochez l’option cadeau au moment du paiement et nous vous envoyons un bon sans mention du prix, prêt à offrir." },
    ],
  },
  de: {
    active: (n: number) => `${n} ${n === 1 ? "aktives Angebot" : "aktive Angebote"} auf Teneriffa`,
    h1a: "Dein Pass zu den besten ",
    h1b: "Angeboten",
    h1c: " auf Teneriffa",
    lead: "Restaurants, Cocktails, Spa, Touren und Nachtleben bei lokalen Anbietern. Gutschein online kaufen, sofort erhalten und weniger zahlen.",
    searchPh: "Worauf hast du Lust? Spa, Teide, Tapas…",
    searchAria: "Suchen",
    search: "Suchen",
    secure: "Sichere Zahlung mit Stripe",
    instant: "Gutschein sofort per E-Mail",
    verified: "Geprüfte Anbieter",
    altTeide: "Motorradtour rund um den Teide",
    altTerrace: "Abendessen mit Meerblick",
    floatTour: "Motorradtour zum Teide",
    yourVoucher: "Dein Gutschein",
    explore: "Entdecken",
    whatPlan: "Angebote auf Teneriffa: Worauf hast du heute Lust?",
    offers: "Angebote",
    saveMore: "Mehr sparen, mehr erleben",
    topSellers: "Die meistverkauften Angebote dieser Woche.",
    seeAll: "Alle ansehen",
    easy: "So einfach geht’s",
    buyMinute: "In einer Minute gekauft, eingelöst, wann du willst",
    steps: [
      { t: "Erlebnis auswählen", d: "Nach Kategorie, Gebiet oder Anlass filtern und das passende Angebot wählen." },
      { t: "Sicher bezahlen", d: "Per Karte, Apple Pay oder Google Pay. Der Gutschein landet sofort in deinem Postfach." },
      { t: "Vorzeigen und genießen", d: "Reservieren, Code oder QR-Code vor Ort vorzeigen und weniger zahlen. Ganz einfach." },
    ],
    ideas: "Ideen",
    plansMoment: "Ideen für jeden Anlass",
    moments: ["Zu zweit", "Mit Kindern", "Am Abend", "Bei Regen", "Für Residenten"],
    allIsland: "Auf der ganzen Insel",
    byZone: "Angebote nach Gebiet",
    byZoneSub: "Vom sonnigen Süden bis in den grünen Norden: Wähl deine Gegend und entdecke, was es in der Nähe gibt.",
    tenerifeArea: (a: string) => (({ Sur: "Süden Teneriffas", Norte: "Norden Teneriffas", Metropolitana: "Großraum Santa Cruz", Interior: "Inselinneres" } as Record<string, string>)[a] ?? a),
    giftH: "Erlebnisse auf Teneriffa verschenken",
    giftP: "Ein Abendessen, ein Spa-Tag oder eine Bootstour zu den Delfinen. Der Gutschein kommt sofort, den Termin wählt der Beschenkte.",
    giftCta: "Geschenkideen ansehen",
    bizH: "Sie haben ein Unternehmen auf Teneriffa?",
    bizP: "Stellen Sie Ihr Angebot kostenlos ein und erreichen Sie Urlauber und Einheimische. Sie zahlen nur, wenn Sie verkaufen. Provision frei wählbar, ab 0 %.",
    bizCta: "Ihr Unternehmen kostenlos eintragen",
    bizHow: "So funktioniert’s",
    localGuides: "Lokale Reiseführer",
    tripIdeas: "Ideen für deine Reise",
    allGuides: "Alle Reiseführer",
    doubts: "Fragen",
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Wie bekomme ich meinen Gutschein?", a: "Nach der Zahlung bekommst du eine E-Mail mit deinem persönlichen Code und einem QR-Code. Außerdem findest du ihn jederzeit in deinem Konto." },
      { q: "Wo und wie löse ich ihn ein?", a: "Reservier beim Anbieter unter Angabe deiner Bestellnummer und zeig bei der Ankunft den Code oder QR-Code vor. Der Anbieter bestätigt ihn in seinem Partnerbereich." },
      { q: "Wie lange ist er gültig?", a: "Bei jedem Angebot steht die Gültigkeit dabei. In der Regel sind es 90 Tage ab Kauf." },
      { q: "Kann ich ihn verschenken?", a: "Ja. Wähl beim Bezahlen die Geschenkoption und wir schicken dir einen Gutschein ohne Preisangabe, fertig zum Überreichen." },
    ],
  },
  it: {
    active: (n: number) => `${n} ${n === 1 ? "offerta attiva" : "offerte attive"} a Tenerife`,
    h1a: "Il tuo passaporto per i migliori ",
    h1b: "sconti",
    h1c: " di Tenerife",
    lead: "Ristoranti, cocktail, spa, tour e vita notturna nei locali del posto. Compra il buono online, ricevilo subito e paga meno.",
    searchPh: "Cosa ti va? Spa, Teide, tapas…",
    searchAria: "Cerca",
    search: "Cerca",
    secure: "Pagamento sicuro con Stripe",
    instant: "Buono subito via email",
    verified: "Attività verificate",
    altTeide: "Giro in moto sul Teide",
    altTerrace: "Cena vista mare",
    floatTour: "Tour in moto sul Teide",
    yourVoucher: "Il tuo buono",
    explore: "Esplora",
    whatPlan: "Sconti a Tenerife: cosa ti va di fare oggi?",
    offers: "Offerte",
    saveMore: "Spendi meno, goditi di più",
    topSellers: "Le offerte più vendute della settimana.",
    seeAll: "Vedi tutte",
    easy: "Facilissimo",
    buyMinute: "Acquisti in un minuto, te la godi quando vuoi",
    steps: [
      { t: "Scegli cosa fare", d: "Filtra per categoria, zona o occasione e scegli l'offerta che ti piace di più." },
      { t: "Paga in sicurezza", d: "Con carta, Apple Pay o Google Pay. Il buono ti arriva subito via email." },
      { t: "Mostralo e goditela", d: "Prenota, mostra il codice o il QR al locale e paga meno. Tutto qui." },
    ],
    ideas: "Idee",
    plansMoment: "Idee per ogni occasione",
    moments: ["In coppia", "Con i bambini", "Di sera", "Quando piove", "Per i residenti"],
    allIsland: "In tutta l'isola",
    byZone: "Offerte per zona",
    byZoneSub: "Dal sud soleggiato al nord più verde. Scegli dove ti trovi e scopri cosa c'è nei dintorni.",
    tenerifeArea: (a: string) => (({ Sur: "Sud di Tenerife", Norte: "Nord di Tenerife", Metropolitana: "Area metropolitana", Interior: "Entroterra di Tenerife" } as Record<string, string>)[a] ?? a),
    giftH: "Regala esperienze a Tenerife",
    giftP: "Una cena, una giornata alla spa o una gita in barca con i delfini. Il buono arriva subito e chi lo riceve sceglie la data.",
    giftCta: "Vedi idee regalo",
    bizH: "Hai un'attività a Tenerife?",
    bizP: "Pubblica la tua offerta gratis e raggiungi turisti e residenti. Paghi solo quando vendi. Scegli tu la commissione, da 0%.",
    bizCta: "Registra la tua attività gratis",
    bizHow: "Come funziona",
    localGuides: "Guide locali",
    tripIdeas: "Idee per il tuo viaggio",
    allGuides: "Tutte le guide",
    doubts: "Hai dubbi?",
    faqTitle: "Domande frequenti",
    faq: [
      { q: "Come ricevo il mio buono?", a: "Appena completi il pagamento ti arriva un'email con il tuo codice unico e un QR. Lo trovi sempre anche nel tuo account." },
      { q: "Dove e come lo uso?", a: "Prenota con il locale indicando il numero d'ordine e mostra il codice o il QR quando arrivi. Il locale lo convalida dal suo pannello." },
      { q: "Per quanto tempo è valido?", a: "Ogni offerta indica la sua validità. In genere sono 90 giorni dall'acquisto." },
      { q: "Posso regalarlo?", a: "Sì. Seleziona l'opzione regalo al pagamento e ti inviamo un buono senza prezzo indicato, pronto da consegnare." },
    ],
  },
  ru: {
    active: (n: number) =>
      `${n} ${n % 10 === 1 && n % 100 !== 11 ? "активное предложение" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "активных предложения" : "активных предложений"} на Тенерифе`,
    h1a: "Ваш пропуск к лучшим ",
    h1b: "скидкам",
    h1c: " на Тенерифе",
    lead: "Рестораны, коктейли, спа, экскурсии и ночная жизнь в местных заведениях. Покупайте купон онлайн, получайте его сразу и платите меньше.",
    searchPh: "Чего хочется? Спа, Тейде, тапас…",
    searchAria: "Поиск",
    search: "Найти",
    secure: "Безопасная оплата через Stripe",
    instant: "Купон приходит сразу",
    verified: "Проверенные заведения",
    altTeide: "Поездка на мотоцикле вокруг Тейде",
    altTerrace: "Ужин с видом на море",
    floatTour: "Мототур на Тейде",
    yourVoucher: "Ваш купон",
    explore: "Обзор",
    whatPlan: "Скидки на Тенерифе: чем займёмся сегодня?",
    offers: "Предложения",
    saveMore: "Экономьте больше, отдыхайте лучше",
    topSellers: "Самые популярные предложения этой недели.",
    seeAll: "Смотреть все",
    easy: "Проще простого",
    buyMinute: "Покупка за минуту, отдых — когда захотите",
    steps: [
      { t: "Выберите, чем заняться", d: "Отфильтруйте предложения по категории, району или поводу и выберите то, что нравится." },
      { t: "Оплатите безопасно", d: "Картой, через Apple Pay или Google Pay. Купон сразу придёт вам на почту." },
      { t: "Покажите код и отдыхайте", d: "Забронируйте, покажите код или QR в заведении и заплатите меньше. Вот и всё." },
    ],
    ideas: "Идеи",
    plansMoment: "Идеи на любой случай",
    moments: ["Для пар", "С детьми", "Вечером", "Если идёт дождь", "Для местных"],
    allIsland: "По всему острову",
    byZone: "Предложения по районам",
    byZoneSub: "От солнечного юга до зелёного севера. Выберите, где вы остановились, и посмотрите, что есть рядом.",
    tenerifeArea: (a: string) => (({ Sur: "Юг Тенерифе", Norte: "Север Тенерифе", Metropolitana: "Столичный район", Interior: "Центр острова" } as Record<string, string>)[a] ?? a),
    giftH: "Дарите впечатления на Тенерифе",
    giftP: "Ужин, спа или прогулка на лодке с дельфинами. Купон приходит сразу, а дату получатель выбирает сам.",
    giftCta: "Идеи подарков",
    bizH: "У вас бизнес на Тенерифе?",
    bizP: "Разместите предложение бесплатно и привлекайте туристов и местных жителей. Платите только с продаж, а комиссию выбираете сами, от 0 %.",
    bizCta: "Добавьте своё заведение бесплатно",
    bizHow: "Как это работает",
    localGuides: "Путеводители от местных",
    tripIdeas: "Идеи для поездки",
    allGuides: "Все путеводители",
    doubts: "Вопросы",
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Как я получу купон?", a: "Сразу после оплаты вам придёт письмо с уникальным кодом и QR-кодом. Купон также всегда доступен в вашем аккаунте." },
      { q: "Где и как его использовать?", a: "Забронируйте визит, назвав номер заказа, а на месте покажите код или QR. Заведение погасит его в своём личном кабинете." },
      { q: "Сколько он действует?", a: "Срок действия указан в каждом предложении. Обычно это 90 дней с момента покупки." },
      { q: "Можно ли его подарить?", a: "Да. При оплате отметьте «Это подарок» — и мы пришлём купон без указания цены, который останется только вручить." },
    ],
  },
};

const MOMENTS = [
  { href: "/planes-en-pareja-tenerife", emoji: "💞", img: IMG.fineDining },
  { href: "/planes-con-ninos-tenerife", emoji: "🐬", img: IMG.diving },
  { href: "/que-hacer-en-tenerife-de-noche", emoji: "🌙", img: IMG.bar },
  { href: "/que-hacer-en-tenerife-cuando-llueve", emoji: "🌧️", img: IMG.spa },
  { href: "/ofertas-residentes-canarias", emoji: "🏝️", img: IMG.groupDinner },
];

// The "guides" strip reads the blog engine; admin saves revalidate this page, the timer is a fallback.
export const revalidate = 300;

const HOME_META = {
  es: {
    title: "Vengapass · Bonos y descuentos en Tenerife",
    description: "Bonos de descuento en restaurantes, cócteles, spa, actividades y fiesta en Tenerife. Compra online, recibe tu código al instante y paga menos.",
  },
  en: {
    title: "Vengapass · Tenerife deals and discount vouchers",
    description: "Discount vouchers for restaurants, cocktails, spas, activities and nightlife in Tenerife. Buy online, get your code instantly and pay less.",
  },
  fr: {
    title: "Vengapass · Bons plans et bons de réduction à Tenerife",
    description: "Bons de réduction pour restaurants, cocktails, spa, activités et soirées à Tenerife. Achetez en ligne, recevez votre code aussitôt et payez moins.",
  },
  de: {
    title: "Vengapass · Gutscheine und Rabatte auf Teneriffa",
    description: "Rabattgutscheine für Restaurants, Cocktails, Spa, Aktivitäten und Nachtleben auf Teneriffa. Online kaufen, Code sofort erhalten, weniger zahlen.",
  },
  it: {
    title: "Vengapass · Buoni e sconti a Tenerife",
    description: "Buoni sconto per ristoranti, cocktail, spa, attività e vita notturna a Tenerife. Compra online, ricevi subito il codice e paga meno.",
  },
  ru: {
    title: "Vengapass · Купоны и скидки на Тенерифе",
    description: "Купоны со скидкой в рестораны, коктейль-бары, спа, на экскурсии и вечеринки на Тенерифе. Покупайте онлайн, получайте код сразу и платите меньше.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/", title: HOME_META[lang].title, description: HOME_META[lang].description, absoluteTitle: true });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const categories = allCategories(lang);
  const zones = allZones(lang);
  const posts = await livePosts(lang);
  const featured = filterOffers({}, lang).slice(0, 8);
  const count = live(lang).length;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Vengapass",
          url: SITE.url,
          inLanguage: lang,
          potentialAction: { "@type": "SearchAction", target: `${SITE.url}${lp(lang, "/tienda")}?q={search_term_string}`, "query-input": "required name=search_term_string" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Vengapass",
          url: SITE.url,
          logo: `${SITE.url}/logo.png`,
          email: SITE.email,
          ...([SITE.instagram, SITE.facebook].some(Boolean) ? { sameAs: [SITE.instagram, SITE.facebook].filter(Boolean) } : {}),
        }}
      />
      <JsonLd data={faqJsonLd(t.faq)} />

      {/* HERO */}
      <section className="bg-grain relative overflow-hidden">
        <div className="container-x grid items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-16">
          <div>
            <p className="chip mb-5 bg-white text-brand-700 shadow-card ring-1 ring-black/5">
              <span className="size-1.5 rounded-full bg-emerald-500" /> {t.active(count)}
            </p>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              {t.h1a}<span className="text-gradient">{t.h1b}</span>{t.h1c}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-black/65">{t.lead}</p>
            <form action={lp(lang, "/tienda")} className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-lift ring-1 ring-black/5">
              <Search className="ml-3 size-5 shrink-0 text-black/40" />
              <input name="q" placeholder={t.searchPh} className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none" aria-label={t.searchAria} />
              <button className="btn-primary py-3">{t.search}</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link key={c.slug} href={lp(lang, `/categoria-producto/${c.slug}`)} className="chip bg-white/80 py-2 text-sm text-ink ring-1 ring-black/5 backdrop-blur transition hover:bg-white hover:shadow-card">
                  {c.emoji} {c.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-black/60">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-emerald-600" /> {t.secure}</span>
              <span className="inline-flex items-center gap-1.5"><Mail className="size-4 text-brand-600" /> {t.instant}</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="size-4 text-magenta-500" /> {t.verified}</span>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-lg sm:h-[520px]">
            <div className="absolute right-0 top-0 h-[78%] w-[70%] overflow-hidden rounded-[2.5rem] shadow-lift">
              <Image src={IMG.teide} alt={t.altTeide} fill priority sizes="(max-width:1024px) 70vw, 30vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 h-[52%] w-[55%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
              <Image src={IMG.seaTerrace} alt={t.altTerrace} fill sizes="30vw" className="object-cover" />
            </div>
            <div className="animate-float absolute left-[6%] top-[12%] rounded-2xl bg-white p-4 shadow-lift">
              <p className="text-xs text-black/50">{t.floatTour}</p>
              <p className="font-display text-2xl font-extrabold text-brand-700">{eur(189, lang)} <span className="text-sm font-semibold text-black/35 line-through">{eur(219, lang)}</span></p>
            </div>
            <div className="absolute bottom-[14%] right-[4%] flex items-center gap-3 rounded-2xl bg-ink p-3 pr-5 text-white shadow-lift">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10"><QrCode className="size-5" /></span>
              <div>
                <p className="text-[11px] text-white/60">{t.yourVoucher}</p>
                <p className="font-mono text-sm font-semibold">VP-TEID-E189</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-16">
        <SectionTitle eyebrow={t.explore} title={t.whatPlan} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link key={c.slug} href={lp(lang, `/categoria-producto/${c.slug}`)} className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={c.image} alt={c.name} fill sizes="(max-width:768px) 50vw, 16vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <span className="text-2xl">{c.emoji}</span>
                <p className="font-display text-lg font-bold leading-tight">{c.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-x py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow={t.offers} title={t.saveMore} sub={t.topSellers} />
          <Link href={lp(lang, "/tienda")} className="btn-ghost mb-8">{t.seeAll} <ArrowRight className="size-4" /></Link>
        </div>
        <OfferGrid offers={featured} lang={lang} />
      </section>

      {/* HOW */}
      <section className="container-x py-20">
        <div className="overflow-hidden rounded-[2.5rem] bg-mist p-8 sm:p-12 lg:p-16">
          <SectionTitle eyebrow={t.easy} title={t.buyMinute} center />
          <div className="grid gap-6 md:grid-cols-3">
            {[Search, Ticket, QrCode].map((Icon, i) => (
              <div key={i} className="relative rounded-3xl bg-white p-7 shadow-card">
                <span className="absolute right-6 top-5 font-display text-5xl font-extrabold text-brand-100">{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><Icon className="size-6" /></span>
                <h3 className="mt-5 text-xl font-bold">{t.steps[i].t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/60">{t.steps[i].d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOMENTS */}
      <section className="container-x py-8">
        <SectionTitle eyebrow={t.ideas} title={t.plansMoment} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {MOMENTS.map((m, i) => (
            <Link key={m.href} href={lp(lang, m.href)} className="group relative h-44 overflow-hidden rounded-3xl md:h-56">
              <Image src={m.img} alt={t.moments[i]} fill sizes="20vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
              <p className="absolute bottom-4 left-4 font-display text-lg font-bold text-white">{m.emoji} {t.moments[i]}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ZONES */}
      <section className="container-x py-20">
        <SectionTitle eyebrow={t.allIsland} title={t.byZone} sub={t.byZoneSub} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {zones.slice(0, 8).map((z) => (
            <Link key={z.slug} href={lp(lang, `/tenerife/${z.slug}`)} className="group flex items-center gap-4 rounded-3xl bg-white p-3 shadow-card ring-1 ring-black/5 transition hover:shadow-lift">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={z.image} alt={z.name} fill sizes="80px" className="object-cover" />
              </span>
              <span>
                <span className="block font-display font-bold leading-tight group-hover:text-brand-600">{z.name}</span>
                <span className="text-xs text-black/50">{t.tenerifeArea(z.area)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* GIFT + B2B */}
      <section className="container-x grid gap-6 py-4 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sun-500 to-magenta-500 p-10 text-white">
          <Gift className="size-10" />
          <h2 className="mt-5 text-3xl font-extrabold">{t.giftH}</h2>
          <p className="mt-3 max-w-md text-white/85">{t.giftP}</p>
          <Link href={lp(lang, "/regalos-tenerife")} className="btn mt-6 bg-white text-ink hover:bg-white/90">{t.giftCta} <ArrowRight className="size-4" /></Link>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white">
          <div className="bg-grain absolute inset-0 opacity-60" />
          <div className="relative">
            <Store className="size-10 text-sun-400" />
            <h2 className="mt-5 text-3xl font-extrabold">{t.bizH}</h2>
            <p className="mt-3 max-w-md text-white/75">{t.bizP}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary">{t.bizCta}</Link>
              <Link href={lp(lang, "/para-negocios")} className="btn bg-white/10 text-white hover:bg-white/20">{t.bizHow}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG (hidden in languages without posts yet) */}
      {posts.length > 0 && (
      <section className="container-x py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow={t.localGuides} title={t.tripIdeas} />
          <Link href={lp(lang, "/blog")} className="btn-ghost mb-8">{t.allGuides} <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.id} href={postPath(p)} className="group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Cover src={p.coverUrl} alt={p.coverAlt} sizes="(max-width:768px) 100vw, 33vw" className="transition duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-magenta-500">{p.category}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-brand-600">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      )}

      {/* FAQ */}
      <section className="container-x max-w-3xl pb-8">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={t.faq} />
      </section>
    </>
  );
}
