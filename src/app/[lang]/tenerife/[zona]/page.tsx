import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { OfferMap } from "@/components/map";
import { ZONE_CENTER } from "@/lib/data/geo";
import { offerPins } from "@/lib/map-pins";

import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { zones } from "@/lib/data/catalog";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
import { allCategories, allZones, discount, filterOffers, getZone } from "@/lib/queries";

const T = {
  es: {
    home: "Inicio",
    metaTitle: (z: string, max: number) => `Qué hacer en ${z}: ofertas${max ? ` hasta -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurantes, actividades y spa con descuento en ${z}.`,
    h1: (z: string) => `Qué hacer en ${z}`,
    empty: (z: string) => `Estamos sumando negocios en ${z}.`,
    areaZones: (a: string) => `Zona ${a.toLowerCase()}`,
    otherZones: "Otras zonas",
  },
  en: {
    home: "Home",
    metaTitle: (z: string, max: number) => `Things to do in ${z}: deals${max ? ` up to -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurants, activities and spas with discounts in ${z}.`,
    h1: (z: string) => `Things to do in ${z}`,
    empty: (z: string) => `We are adding businesses in ${z}.`,
    areaZones: (a: string) => `${a} area`,
    otherZones: "Other areas",
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => zones.map((z) => ({ zona: z.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/[zona]">): Promise<Metadata> {
  const { lang: l, zona } = await params;
  const lang = l as Lang;
  const z = getZone(zona, lang);
  if (!z) return {};
  const list = filterOffers({ zona: z.slug }, lang);
  const max = list.length ? Math.max(...list.map(discount)) : 0;
  return {
    title: T[lang].metaTitle(z.name, max),
    description: T[lang].metaDesc(z.intro, z.name),
    alternates: alternates(lang, `/tenerife/${z.slug}`),
    openGraph: { locale: OG_LOCALE[lang] },
  };
}

export default async function ZonePage({ params }: PageProps<"/[lang]/tenerife/[zona]">) {
  const { lang: l, zona } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const z = getZone(zona, lang);
  if (!z) notFound();
  const list = filterOffers({ zona: z.slug }, lang);
  const cats = allCategories(lang).filter((c) => list.some((o) => o.category === c.slug));
  const zs = allZones(lang);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/ofertas-tenerife"), label: "Tenerife" }, { label: z.name }]}
        title={t.h1(z.name)}
        intro={z.intro}
        image={z.image}
        count={list.length}
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-black/60">
          {z.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-magenta-500" />{h}</li>
          ))}
        </ul>
        {cats.length > 0 && <ChipLinks items={cats.map((c) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: `${c.emoji} ${c.label}` }))} />}
      </ListingHero>
      {list.length > 0 && ZONE_CENTER[z.slug] && (
        <section className="container-x pt-8">
          <OfferMap className="h-72" center={ZONE_CENTER[z.slug]} zoom={13} label={z.name} pins={offerPins(list, lang)} />
        </section>
      )}
      <ListingBody
        lang={lang}
        offers={list}
        emptyText={t.empty(z.name)}
        related={[
          { title: t.areaZones(z.area), links: zs.filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}`), label: x.name })) },
          { title: t.otherZones, links: zs.filter((x) => x.area !== z.area).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}`), label: x.name })) },
        ]}
      />
    </>
  );
}
