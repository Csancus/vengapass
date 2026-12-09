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
    whatPlan: "¿Qué plan te apetece hoy?",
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
    tenerifeArea: (a: string) => `Tenerife ${a}`,
    giftH: "Regala experiencias en Tenerife",
    giftP: "Una cena, un spa o un barco con delfines. El bono llega al instante y la otra persona elige la fecha.",
    giftCta: "Ver ideas de regalo",
    bizH: "¿Tienes un negocio en Tenerife?",
    bizP: "Publica tu oferta gratis y llega a turistas y residentes. Solo pagas cuando vendes. Promo de lanzamiento: 0 % de comisión.",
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
    whatPlan: "What do you fancy today?",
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
    tenerifeArea: (a: string) => `${a} Tenerife`,
    giftH: "Give experiences in Tenerife",
    giftP: "A dinner, a spa day or a boat trip with dolphins. The voucher arrives instantly and they choose the date.",
    giftCta: "See gift ideas",
    bizH: "Own a business in Tenerife?",
    bizP: "List your deal for free and reach tourists and residents. You only pay when you sell. Launch promo: 0% commission.",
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
              <button className="btn py-3 bg-green-600 text-white shadow-lg shadow-green-600/25 hover:bg-green-700">{t.search}</button>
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

      {/* BLOG */}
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

      {/* FAQ */}
      <section className="container-x max-w-3xl pb-8">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={t.faq} />
      </section>
    </>
  );
}
