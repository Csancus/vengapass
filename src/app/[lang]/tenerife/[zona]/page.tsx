import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { districtsOf, zoneGuides } from "@/lib/data/zone-guides";
import { GuideSections } from "@/components/zone-guide";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { OfferMap } from "@/components/map";
import { ZONE_CENTER } from "@/lib/data/geo";
import { offerPins } from "@/lib/map-pins";

import { ChipLinks, ListingBody, ListingHero } from "@/components/listing";
import { zones } from "@/lib/data/catalog";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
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
    areas: "Por zonas:",
    areasTitle: (z: string) => `Zonas de ${z}`,
    guide: (z: string) => `Guía de ${z}`,
  },
  en: {
    home: "Home",
    metaTitle: (z: string, max: number) => `Things to do in ${z}: deals${max ? ` up to -${max}%` : ""}`,
    metaDesc: (intro: string, z: string) => `${intro} Restaurants, activities and spas with discounts in ${z}.`,
    h1: (z: string) => `Things to do in ${z}`,
    empty: (z: string) => `We are adding businesses in ${z}.`,
    areaZones: (a: string) => `${a} area`,
    otherZones: "Other areas",
    areas: "By area:",
    areasTitle: (z: string) => `Areas of ${z}`,
    guide: (z: string) => `${z} guide`,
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
  const g = zoneGuides[z.slug]?.[lang];
  return pageMeta({
    lang,
    esPath: `/tenerife/${z.slug}`,
    title: g?.metaTitle ?? T[lang].metaTitle(z.name, max),
    description: clip(g?.metaDesc ?? T[lang].metaDesc(z.intro, z.name)),
    image: z.image,
  });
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
  const g = zoneGuides[z.slug]?.[lang];
  const subs = districtsOf(z.slug);
  return (
    <>
      <ListingHero
        lang={lang}
        crumbs={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/ofertas-tenerife"), label: "Tenerife" }, { label: z.name }]}
        title={t.h1(z.name)}
        intro={g?.lead ?? z.intro}
        image={z.image}
        count={list.length}
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-black/60">
          {z.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-magenta-500" />{h}</li>
          ))}
        </ul>
        {cats.length > 0 && <ChipLinks items={cats.map((c) => ({ href: lp(lang, `/tenerife/${z.slug}/${c.slug}`), label: `${c.emoji} ${c.label}` }))} />}
        {subs.length > 0 && (
          <p className="mt-4 text-sm text-black/60">
            {t.areas}{" "}
            {subs.map((d, i) => (
              <span key={d.slug}>
                {i > 0 && " · "}
                <Link href={lp(lang, `/tenerife/${z.slug}/${d.slug}`)} className="font-semibold text-brand-600 hover:underline">{d.name}</Link>
              </span>
            ))}
          </p>
        )}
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
        faq={g?.faq}
        related={[
          ...(subs.length ? [{ title: t.areasTitle(z.name), links: subs.map((d) => ({ href: lp(lang, `/tenerife/${z.slug}/${d.slug}`), label: d.name })) }] : []),
          { title: t.areaZones(z.area), links: zs.filter((x) => x.area === z.area && x.slug !== z.slug).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}`), label: x.name })) },
          { title: t.otherZones, links: zs.filter((x) => x.area !== z.area).map((x) => ({ href: lp(lang, `/tenerife/${x.slug}`), label: x.name })) },
        ]}
      >
        {g && <GuideSections sections={g.sections} lang={lang} title={t.guide(z.name)} />}
      </ListingBody>
    </>
  );
}
