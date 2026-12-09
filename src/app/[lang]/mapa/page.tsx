import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { clsx } from "clsx";
import { OfferMap } from "@/components/map";
import { Breadcrumbs } from "@/components/ui";
import { TENERIFE_CENTER } from "@/lib/data/geo";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { offerPins } from "@/lib/map-pins";
import { allCategories, filterOffers } from "@/lib/queries";

const T = {
  es: {
    title: "Mapa de ofertas en Tenerife",
    desc: "Todas las ofertas de Vengapass en el mapa de Tenerife: restaurantes, spa, actividades y ocio cerca de ti.",
    h1: "Ofertas en el mapa",
    intro: "Busca lo que tienes cerca. Toca un punto para ver el negocio y sus ofertas.",
    all: "Todas",
    home: "Inicio",
    mapLabel: "Mapa de ofertas en Tenerife",
    list: "Negocios en el mapa",
  },
  en: {
    title: "Map of Tenerife deals",
    desc: "Every Vengapass deal on a map of Tenerife: restaurants, spas, activities and nightlife near you.",
    h1: "Deals on the map",
    intro: "Find what is near you. Tap a pin to see the business and its deals.",
    all: "All",
    home: "Home",
    mapLabel: "Map of deals in Tenerife",
    list: "Businesses with deals on the map",
  },
  fr: {
    title: "Carte des offres à Tenerife",
    desc: "Toutes les offres Vengapass sur la carte de Tenerife : restaurants, spas, activités et sorties près de chez vous.",
    h1: "Les offres sur la carte",
    intro: "Repérez les bons plans autour de vous. Touchez un point pour afficher l’établissement et ses offres.",
    all: "Toutes",
    home: "Accueil",
    mapLabel: "Carte des offres à Tenerife",
    list: "Établissements sur la carte",
  },
  de: {
    title: "Karte der Angebote auf Teneriffa",
    desc: "Alle Vengapass-Angebote auf der Teneriffa-Karte: Restaurants, Spas, Aktivitäten und Nachtleben in deiner Nähe.",
    h1: "Angebote auf der Karte",
    intro: "Finde heraus, was es in deiner Nähe gibt. Tipp auf einen Punkt, um den Anbieter und seine Angebote zu sehen.",
    all: "Alle",
    home: "Startseite",
    mapLabel: "Karte der Angebote auf Teneriffa",
    list: "Anbieter auf der Karte",
  },
  it: {
    title: "Mappa delle offerte a Tenerife",
    desc: "Tutte le offerte Vengapass sulla mappa di Tenerife: ristoranti, spa, attività e vita notturna vicino a te.",
    h1: "Le offerte sulla mappa",
    intro: "Trova le offerte vicino a te. Tocca un punto per vedere il locale e le sue proposte.",
    all: "Tutte",
    home: "Home",
    mapLabel: "Mappa delle offerte a Tenerife",
    list: "Locali sulla mappa",
  },
  ru: {
    title: "Карта скидок на Тенерифе",
    desc: "Все предложения Vengapass на карте Тенерифе: рестораны, спа, развлечения и ночная жизнь рядом с вами.",
    h1: "Предложения на карте",
    intro: "Найдите то, что рядом. Нажмите на точку, чтобы увидеть заведение и его предложения.",
    all: "Все",
    home: "Главная",
    mapLabel: "Карта предложений на Тенерифе",
    list: "Заведения на карте",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/mapa">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/mapa", title: T[lang].title, description: clip(T[lang].desc) });
}

export default async function MapPage({ params, searchParams }: PageProps<"/[lang]/mapa">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const sp = await searchParams;
  const cat = typeof sp.categoria === "string" ? sp.categoria : undefined;
  const offers = filterOffers({ categoria: cat }, lang);
  const pins = offerPins(offers, lang);
  const cats = allCategories(lang);
  return (
    <section className="container-x py-10">
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.h1 }]} />
      <h1 className="mt-4 text-4xl font-extrabold">{t.h1}</h1>
      <p className="mt-2 text-black/60">{t.intro}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href={lp(lang, "/mapa")} className={clsx("chip py-2 text-sm ring-1", !cat ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-black/10 hover:ring-brand-300")}>
          {t.all}
        </Link>
        {cats.map((c) => (
          <Link
            key={c.slug}
            href={lp(lang, `/mapa?categoria=${c.slug}`)}
            className={clsx("chip py-2 text-sm ring-1", cat === c.slug ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-black/10 hover:ring-brand-300")}
          >
            {c.emoji} {c.name}
          </Link>
        ))}
      </div>
      <OfferMap pins={pins} center={TENERIFE_CENTER} zoom={10} className="mt-6 h-[60vh] min-h-[420px]" label={t.mapLabel} />
      <h2 className="mt-10 text-xl font-bold">{t.list}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pins.map((p) => (
          <li key={p.title}>
            <Link href={p.href ?? "#"} className="block rounded-2xl bg-white p-4 ring-1 ring-black/5 hover:ring-brand-300">
              <span className="font-semibold">
                {p.emoji} {p.title}
              </span>
              {p.lines.map((l) => (
                <span key={l} className="block truncate text-sm text-black/55">
                  {l}
                </span>
              ))}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
