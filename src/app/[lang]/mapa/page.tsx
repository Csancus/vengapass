import type { Metadata } from "next";
import Link from "next/link";
import { clsx } from "clsx";
import { OfferMap } from "@/components/map";
import { Breadcrumbs } from "@/components/ui";
import { TENERIFE_CENTER } from "@/lib/data/geo";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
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
    list: "Businesses on the map",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/mapa">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].desc, alternates: alternates(lang, "/mapa"), openGraph: { locale: OG_LOCALE[lang] } };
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
