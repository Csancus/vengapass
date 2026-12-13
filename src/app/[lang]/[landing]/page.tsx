import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ListingBody, ListingHero } from "@/components/listing";
import { Breadcrumbs, Faq, JsonLd, faqJsonLd } from "@/components/ui";
import { IMG } from "@/lib/data/catalog";
import { COMMON } from "@/lib/i18n/common";
import type { Lang } from "@/lib/i18n/config";
import { findLanding, landingLangs, landingsFor } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";
import { categoryLinks, landingLinks, placeLinks, regionSlugs, top10Links, topZonesOf, zoneLinks } from "@/lib/links";
import { PlaceMd } from "@/components/places/place-md";
import { PT } from "@/lib/places/i18n";
import { MIN_OFFERS_INDEX, filterOffers } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    bizHub: "Vender en Vengapass: guía para negocios",
    forBiz: "Para negocios",
    register: "Registra tu negocio gratis",
    seeHow: "Ver cómo funciona",
    perks: ["Alta gratuita", "Sin cuota mensual", "Tú eliges la comisión, desde 0 %", "Cobras cada mes"],
    startToday: "Empieza hoy, sin coste",
    review: "Revisamos tu solicitud en 24–48 h y te ayudamos a crear la primera oferta.",
    apply: "Solicitar alta",
    categories: "Categorías",
    zones: "Zonas",
    moreIdeas: "Más ideas",
  },
  en: {
    home: "Home",
    bizHub: "Selling on Vengapass: guide for businesses",
    forBiz: "For businesses",
    register: "List your business for free",
    seeHow: "See how it works",
    perks: ["Free sign-up", "No monthly fee", "You choose the commission, from 0%", "Paid every month"],
    startToday: "Start today, at no cost",
    review: "We review your application in 24 to 48 hours and help you create your first deal.",
    apply: "Apply now",
    categories: "Categories",
    zones: "Areas",
    moreIdeas: "More ideas",
  },
  fr: {
    home: "Accueil",
    bizHub: "Vendre sur Vengapass : guide pour les pros",
    forBiz: "Pour les pros",
    register: "Inscrivez votre établissement gratuitement",
    seeHow: "Voir comment ça marche",
    perks: ["Inscription gratuite", "Sans abonnement mensuel", "Commission au choix, dès 0 %", "Versements mensuels"],
    startToday: "Commencez dès aujourd’hui, gratuitement",
    review: "Nous examinons votre demande sous 24 à 48 h et vous aidons à créer votre première offre.",
    apply: "Demander l’inscription",
    categories: "Catégories",
    zones: "Zones",
    moreIdeas: "Plus d’idées",
  },
  de: {
    home: "Startseite",
    bizHub: "Verkaufen auf Vengapass: Infos für Unternehmen",
    forBiz: "Für Unternehmen",
    register: "Ihr Unternehmen kostenlos eintragen",
    seeHow: "So funktioniert’s",
    perks: ["Kostenlose Anmeldung", "Keine Monatsgebühr", "Provision frei wählbar, ab 0 %", "Monatliche Auszahlung"],
    startToday: "Heute starten, ohne Kosten",
    review: "Wir prüfen Ihre Anfrage innerhalb von 24–48 Std. und helfen Ihnen beim ersten Angebot.",
    apply: "Jetzt anmelden",
    categories: "Kategorien",
    zones: "Gebiete",
    moreIdeas: "Weitere Ideen",
  },
  it: {
    home: "Home",
    bizHub: "Vendere su Vengapass: guida per le attività",
    forBiz: "Per le attività",
    register: "Registra la tua attività gratis",
    seeHow: "Scopri come funziona",
    perks: ["Iscrizione gratuita", "Nessun canone mensile", "Scegli tu la commissione, da 0%", "Incassi ogni mese"],
    startToday: "Inizia oggi, a costo zero",
    review: "Esaminiamo la tua richiesta in 24–48 h e ti aiutiamo a creare la prima offerta.",
    apply: "Richiedi l’iscrizione",
    categories: "Categorie",
    zones: "Zone",
    moreIdeas: "Altre idee",
  },
  ru: {
    home: "Главная",
    bizHub: "Продажи на Vengapass: всё для бизнеса",
    forBiz: "Для бизнеса",
    register: "Добавьте своё заведение бесплатно",
    seeHow: "Как это работает",
    perks: ["Бесплатная регистрация", "Без абонплаты", "Комиссию выбираете вы, от 0 %", "Выплаты каждый месяц"],
    startToday: "Начните сегодня бесплатно",
    review: "Мы рассмотрим заявку за 24–48 ч и поможем создать первое предложение.",
    apply: "Подать заявку",
    categories: "Категории",
    zones: "Районы",
    moreIdeas: "Ещё идеи",
  },
};

export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: Promise<{ lang: string }> | { lang: string } }) => {
  const { lang } = await params;
  return landingsFor(lang as Lang).map((l) => ({ landing: l.slug }));
};

export async function generateMetadata({ params }: PageProps<"/[lang]/[landing]">): Promise<Metadata> {
  const { lang: lg, landing } = await params;
  const lang = lg as Lang;
  const l = findLanding(lang, landing);
  if (!l) return {};
  return pageMeta({ lang, esPath: `/${l.esSlug}`, langs: landingLangs(l.esSlug), title: l.title, description: clip(l.description) });
}

export default async function LandingPage({ params }: PageProps<"/[lang]/[landing]">) {
  const { lang: lg, landing } = await params;
  const lang = lg as Lang;
  const t = T[lang];
  const l = findLanding(lang, landing);
  if (!l) notFound();

  if (l.kind === "negocio") {
    // B2B pages cross-link each other: the B2B hub, the sign-up form and the other B2B landings.
    const bizLinks = [
      { href: lp(lang, "/para-negocios"), label: t.bizHub },
      { href: lp(lang, "/registro-de-vendedor"), label: t.register },
      ...landingLinks(lang, landingsFor(lang).filter((x) => x.kind === "negocio" && x.esSlug !== l.esSlug).map((x) => x.esSlug), 3),
    ];
    return (
      <>
        <section className="bg-ink text-white">
          <div className="bg-grain">
            <div className="container-x py-16 lg:py-24">
              <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/para-negocios"), label: t.forBiz }, { label: l.keyword }]} /></div>
              <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{l.h1}</h1>
              <p className="mt-5 max-w-2xl text-lg text-white/75">{l.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary px-7 py-3.5 text-base">{t.register} <ArrowRight className="size-4" /></Link>
                <Link href={lp(lang, "/para-negocios")} className="btn bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20">{t.seeHow}</Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                {t.perks.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5"><Check className="size-4 text-emerald-400" />{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="container-x pt-16">
          <h2 className="max-w-3xl text-3xl font-extrabold sm:text-4xl">{l.h2}</h2>
        </section>
        <section className="container-x grid gap-6 pb-16 pt-8 md:grid-cols-2">
          {l.blocks.map((b) => (
            <div key={b.title} className="card p-8">
              <h2 className="text-2xl font-bold">{b.title}</h2>
              <p className="mt-3 leading-relaxed text-black/65">{b.body}</p>
            </div>
          ))}
        </section>
        <section className="container-x max-w-3xl py-6">
          <h2 className="mb-6 text-2xl font-extrabold">{COMMON[lang].faq}</h2>
          <Faq items={l.faq} />
          <JsonLd data={faqJsonLd(l.faq)} />
        </section>
        <section className="container-x pt-6">
          <div className="rounded-[2rem] p-8 ring-1 ring-black/5">
            <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-black/45">{COMMON[lang].moreForBiz}</h2>
            <ul className="flex flex-wrap gap-2">
              {bizLinks.map((x) => (
                <li key={x.href}>
                  <Link href={x.href} className="chip bg-mist py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-700">{x.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="container-x py-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-r from-brand-600 to-magenta-500 p-10 text-white md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold">{t.startToday}</h2>
              <p className="mt-2 text-white/85">{t.review}</p>
            </div>
            <Link href={lp(lang, "/registro-de-vendedor")} className="btn bg-white px-7 py-3.5 text-base text-ink hover:bg-white/90">{t.apply}</Link>
          </div>
        </section>
      </>
    );
  }

  const matches = filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags, zones: l.filter?.zones }, lang);
  // Thin offer set: top up with the landing's fallback filter (related offers, listed after the exact matches).
  const fb = l.filter?.fallback;
  const list =
    fb && matches.length < MIN_OFFERS_INDEX
      ? [...matches, ...filterOffers({ categories: fb.categories, tags: fb.tags }, lang).filter((o) => !matches.some((m) => m.id === o.id))]
      : matches;
  // "More ideas": the landing's own related landings first, then same kind (gift → gifts, intent → intents).
  const related = l.related ?? [];
  const ideas = [
    ...related,
    ...landingsFor(lang)
      .filter((x) => x.kind !== "negocio" && x.esSlug !== l.esSlug && !related.includes(x.esSlug))
      .sort((a, b) => Number(b.kind === l.kind) - Number(a.kind === l.kind))
      .map((x) => x.esSlug),
  ];
  const image = list[0]?.images[0] ?? (l.kind === "regalo" ? IMG.balloons : IMG.beach);
  return (
    <>
      <ListingHero lang={lang} crumbs={[{ href: lp(lang, "/"), label: t.home }, { label: l.h1 }]} title={l.h1} intro={l.intro} image={image} count={list.length} />
      <ListingBody
        lang={lang}
        heading={l.h2}
        offers={list}
        faq={l.faq}
        related={[
          { title: t.categories, links: categoryLinks(lang, l.filter?.categories ?? [...new Set(list.map((o) => o.category))], 4) },
          { title: t.zones, links: zoneLinks(lang, l.filter?.zones ?? topZonesOf(list), 4) },
          {
            title: t.moreIdeas,
            links: landingLinks(lang, ideas, related.length ? 4 : 3),
          },
          // Region hubs of the Places section plus two top-10 lists (indexable in this language only).
          { title: PT[lang].explore, links: [...placeLinks(lang, regionSlugs(), 3), ...top10Links(lang, undefined, 2)] },
        ]}
      >
        {/* Editorial blocks with keyword links (markdown links to canonical Spanish paths, see PlaceMd). */}
        {!!l.blocks.length && (
          <section className="container-x grid gap-6 py-10 md:grid-cols-2">
            {l.blocks.map((b) => (
              <div key={b.title} className="rounded-3xl bg-mist p-8">
                <h2 className="text-xl font-bold">{b.title}</h2>
                <PlaceMd md={b.body} lang={lang} ctx={`landing ${l.esSlug}`} className="mt-3 leading-relaxed text-black/65 [&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline [&_a]:decoration-brand-200 [&_a]:underline-offset-2 [&_a:hover]:decoration-brand-600" />
              </div>
            ))}
          </section>
        )}
      </ListingBody>
    </>
  );
}
