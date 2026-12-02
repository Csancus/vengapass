import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ListingBody, ListingHero } from "@/components/listing";
import { Breadcrumbs, Faq, JsonLd, faqJsonLd } from "@/components/ui";
import { IMG } from "@/lib/data/catalog";
import { COMMON } from "@/lib/i18n/common";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { findLanding, landingsFor } from "@/lib/i18n/localize";
import { alternates, lp } from "@/lib/i18n/paths";
import { allCategories, allZones, filterOffers } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    forBiz: "Para negocios",
    register: "Registra tu negocio gratis",
    seeHow: "Ver cómo funciona",
    perks: ["Alta gratuita", "Sin cuota mensual", "0 % comisión en el lanzamiento", "Cobras cada mes"],
    startToday: "Empieza hoy, sin coste",
    review: "Revisamos tu solicitud en 24–48 h y te ayudamos a crear la primera oferta.",
    apply: "Solicitar alta",
    categories: "Categorías",
    zones: "Zonas",
    moreIdeas: "Más ideas",
  },
  en: {
    home: "Home",
    forBiz: "For businesses",
    register: "List your business for free",
    seeHow: "See how it works",
    perks: ["Free sign-up", "No monthly fee", "0% commission at launch", "Paid every month"],
    startToday: "Start today, at no cost",
    review: "We review your application in 24 to 48 hours and help you create your first deal.",
    apply: "Apply now",
    categories: "Categories",
    zones: "Areas",
    moreIdeas: "More ideas",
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
  return { title: l.title, description: l.description, alternates: alternates(lang, `/${l.esSlug}`), openGraph: { locale: OG_LOCALE[lang] } };
}

export default async function LandingPage({ params }: PageProps<"/[lang]/[landing]">) {
  const { lang: lg, landing } = await params;
  const lang = lg as Lang;
  const t = T[lang];
  const l = findLanding(lang, landing);
  if (!l) notFound();

  if (l.kind === "negocio") {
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
        <section className="container-x grid gap-6 py-16 md:grid-cols-2">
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

  const list = filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags, zones: l.filter?.zones }, lang);
  const image = list[0]?.images[0] ?? (l.kind === "regalo" ? IMG.balloons : IMG.beach);
  return (
    <>
      <ListingHero lang={lang} crumbs={[{ href: lp(lang, "/"), label: t.home }, { label: l.h1 }]} title={l.h1} intro={l.intro} image={image} count={list.length} />
      <ListingBody
        lang={lang}
        offers={list}
        blocks={l.blocks}
        faq={l.faq}
        related={[
          { title: t.categories, links: allCategories(lang).map((c) => ({ href: lp(lang, `/categoria-producto/${c.slug}`), label: c.name })) },
          { title: t.zones, links: allZones(lang).map((z) => ({ href: lp(lang, `/tenerife/${z.slug}`), label: z.name })) },
          { title: t.moreIdeas, links: landingsFor(lang).filter((x) => x.kind !== "negocio" && x.esSlug !== l.esSlug).map((x) => ({ href: lp(lang, `/${x.esSlug}`), label: x.h1 })) },
        ]}
      />
    </>
  );
}
