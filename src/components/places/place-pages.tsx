import { OfferMap } from "@/components/map";
import { RelatedLinks } from "@/components/listing";
import { OfferGrid } from "@/components/offer-card";
import { JsonLd } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import {
  placeIndexable,
  placeLinks,
  placeName,
  placeTextOwn,
  todoIndexable,
  todoLinks,
  top10Links,
  topicsAbout,
} from "@/lib/links";
import { ancestors, childrenOf, getPlace, hubPath, neighbours, placeText, todoPath, todoText, zonesWithin, type Place, type TodoItem } from "@/lib/places/data";
import { PT } from "@/lib/places/i18n";
import { absUrl, imageUrl, placeCrumbs } from "@/lib/places/nav";
import { filterOffers } from "@/lib/queries";
import { ArticlesAbout } from "./articles-about";
import { mdText, PlaceMd } from "./place-md";
import { CtaLink, FactsBox, PlaceCards, PlaceFaq, PlaceHero, PlaceImage } from "./ui";

const ZOOM = { island: 9, region: 10, municipality: 12, zone: 13 } as const;

function PlaceMap({ lang, p, name }: { lang: Lang; p: Place; name: string }) {
  if (typeof p.lat !== "number" || typeof p.lng !== "number") return null;
  return <OfferMap className="h-64" center={[p.lat, p.lng]} zoom={ZOOM[p.type] ?? 11} label={PT[lang].mapOf(name)} pins={[{ pos: [p.lat, p.lng], title: name, lines: [] }]} />;
}

/** TouristDestination JSON-LD of a place hub. */
function destinationLd(lang: Lang, p: Place, name: string, description: string) {
  const parent = p.parent ? getPlace(p.parent) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name,
    description,
    url: absUrl(lp(lang, hubPath(p.slug))),
    ...(imageUrl(`${p.slug}-cover`) ? { image: imageUrl(`${p.slug}-cover`) } : {}),
    ...(typeof p.lat === "number" && typeof p.lng === "number" ? { geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } } : {}),
    containedInPlace: parent
      ? { "@type": "Place", name: placeName(parent.slug, lang), url: absUrl(lp(lang, hubPath(parent.slug))) }
      : { "@type": "Place", name: "Tenerife", url: absUrl(lp(lang, "/tenerife")) },
  };
}

/** Child places as cards with their cover photo (indexable ones only). */
function ChildCards({ lang, slug, name }: { lang: Lang; slug: string; name: string }) {
  const kids = childrenOf(slug).filter((c) => placeIndexable(c.slug, lang));
  return (
    <PlaceCards
      lang={lang}
      title={PT[lang].placesIn(name)}
      items={kids.map((c) => ({
        href: lp(lang, hubPath(c.slug)),
        label: PT[lang].guideOf(placeName(c.slug, lang)),
        image: `${c.slug}-cover`,
        sub: placeText(c.slug, lang)?.text.hub.metaDescription,
      }))}
    />
  );
}

function Offers({ lang, slug, name }: { lang: Lang; slug: string; name: string }) {
  const list = filterOffers({ zones: zonesWithin(slug) }, lang);
  if (!list.length) return null;
  return (
    <section className="container-x py-10">
      <h2 className="mb-6 text-2xl font-extrabold">{PT[lang].dealsIn(name)}</h2>
      <OfferGrid offers={list.slice(0, 8)} lang={lang} />
    </section>
  );
}

/** Place hub of a region or municipality that is not a catalogue zone: /tenerife/<place>. */
export function PlaceHubPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = getPlace(slug)!;
  const { text } = placeText(slug, lang)!;
  const h = text.hub;
  const t = PT[lang];
  const ctx = `places/${slug}`;
  const near = neighbours(p, 3).map((x) => x.slug);
  const up = ancestors(p).map((a) => a.slug).reverse();
  return (
    <>
      <PlaceHero lang={lang} crumbs={placeCrumbs(lang, slug, text.name)} title={h.h1} image={`${slug}-cover`}>
        {todoIndexable(slug, lang) && <CtaLink href={lp(lang, todoPath(slug))} label={t.todoIn(text.name)} />}
      </PlaceHero>
      <JsonLd data={destinationLd(lang, p, text.name, h.metaDescription)} />
      <section className="container-x grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article>
          <h2 className="text-3xl font-extrabold">{h.h2}</h2>
          <PlaceMd md={h.intro} lang={lang} ctx={ctx} className="prose-vp text-lg" />
          {h.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="mt-10 text-2xl font-extrabold">{s.h2}</h2>
              <PlaceMd md={s.md} lang={lang} ctx={ctx} />
            </section>
          ))}
        </article>
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <FactsBox lang={lang} facts={h.facts} />
          <PlaceMap lang={lang} p={p} name={text.name} />
        </div>
      </section>
      <ChildCards lang={lang} slug={slug} name={text.name} />
      <Offers lang={lang} slug={slug} name={text.name} />
      <PlaceFaq lang={lang} items={h.faq} />
      <ArticlesAbout lang={lang} paths={[lp(lang, hubPath(slug)), lp(lang, todoPath(slug))]} name={text.name} />
      <RelatedLinks
        groups={[
          { title: t.near(text.name), links: [...placeLinks(lang, near, 3), ...todoLinks(lang, near, 3)] },
          { title: t.explore, links: [...placeLinks(lang, up, 2), ...todoLinks(lang, [slug], 1)] },
          { title: t.top10Lists, links: top10Links(lang, topicsAbout(slug).length ? topicsAbout(slug) : undefined, 4) },
        ]}
      />
    </>
  );
}

/**
 * Place-hub summary merged into an existing zone page (santa-cruz-de-tenerife, la-orotava, anaga, teide…):
 * the hub's first H2 and intro, the facts, the child places and the things-to-do link. Only with the place's
 * own text in this language (a translated zone page never gets a block in another language).
 */
export function PlaceSummary({ lang, slug }: { lang: Lang; slug: string }) {
  const p = getPlace(slug);
  if (!p || !placeTextOwn(slug, lang)) return null;
  const { text } = placeText(slug, lang)!;
  const h = text.hub;
  return (
    <>
      <JsonLd data={destinationLd(lang, p, text.name, h.metaDescription)} />
      <section className="container-x grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">{h.h2}</h2>
          <PlaceMd md={h.intro} lang={lang} ctx={`places/${slug}`} className="prose-vp text-lg" />
          {todoIndexable(slug, lang) && <CtaLink href={lp(lang, todoPath(slug))} label={PT[lang].todoIn(text.name)} />}
        </div>
        <FactsBox lang={lang} facts={h.facts} />
      </section>
      <ChildCards lang={lang} slug={slug} name={text.name} />
    </>
  );
}

/** FAQ of the place hub, to merge into the zone page FAQ (own language only). */
export const placeFaq = (slug: string, lang: Lang) => (placeTextOwn(slug, lang) ? placeText(slug, lang)?.text.hub.faq ?? [] : []);

/** ItemList JSON-LD of things-to-do items. */
export const todoListLd = (name: string, items: TodoItem[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "TouristAttraction", name: it.title, description: mdText(it.md).slice(0, 300), ...(imageUrl(it.image) ? { image: imageUrl(it.image) } : {}) },
  })),
});

/** Things-to-do items as photo cards (h3 per item). */
export function TodoCards({ lang, items, ctx }: { lang: Lang; items: TodoItem[]; ctx: string }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((it) => (
        <li key={it.title} className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
          <PlaceImage k={it.image} lang={lang} fallbackAlt={it.title} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" imgClassName="aspect-[3/2] bg-mist" className="[&_figcaption]:px-6" />
          <div className="p-6 pt-4">
            <h3 className="font-display text-xl font-bold">{it.title}</h3>
            <PlaceMd md={it.md} lang={lang} ctx={ctx} level={3} className="prose-vp text-[15px]" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** /tenerife/<place>/que-hacer: the things-to-do items as photo cards. */
export function TodoPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = getPlace(slug)!;
  const { text } = todoText(slug, lang)!;
  const td = text.todo;
  const t = PT[lang];
  const ctx = `places/${slug} todo`;
  const hubHref = lp(lang, hubPath(slug));
  const crumbs = placeCrumbs(lang, slug, t.todo);
  if (placeIndexable(slug, lang)) crumbs.splice(crumbs.length - 1, 0, { href: hubHref, label: text.name });
  const near = neighbours(p, 3).map((x) => x.slug);
  const up = ancestors(p).map((a) => a.slug).reverse();
  return (
    <>
      <PlaceHero lang={lang} crumbs={crumbs} title={td.h1} image={`${slug}-cover`} />
      <JsonLd data={todoListLd(td.h1, td.items)} />
      <section className="container-x max-w-3xl pt-10">
        <h2 className="text-3xl font-extrabold">{td.h2}</h2>
        <PlaceMd md={td.intro} lang={lang} ctx={ctx} className="prose-vp text-lg" />
      </section>
      <section className="container-x py-10">
        <TodoCards lang={lang} items={td.items} ctx={ctx} />
      </section>
      <Offers lang={lang} slug={slug} name={text.name} />
      <PlaceFaq lang={lang} items={td.faq} />
      <ArticlesAbout lang={lang} paths={[hubHref, lp(lang, todoPath(slug))]} name={text.name} />
      <RelatedLinks
        groups={[
          { title: t.explore, links: [...placeLinks(lang, [slug, ...up], 3), ...todoLinks(lang, up, 1)] },
          { title: t.near(text.name), links: todoLinks(lang, near, 3) },
          { title: t.top10Lists, links: top10Links(lang, topicsAbout(slug).length ? topicsAbout(slug) : undefined, 4) },
        ]}
      />
    </>
  );
}
