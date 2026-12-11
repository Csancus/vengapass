import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RelatedLinks } from "@/components/listing";
import { JsonLd } from "@/components/ui";
import { ArticlesAbout } from "./articles-about";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { landingLinks, placeIndexable, placeLinks, placeName, regionSlugs, tenerifeLinks, top10Links, topicIndexable } from "@/lib/links";
import { TodoCards, todoListLd } from "./place-pages";
import { childrenOf, getTopic, hubPath, islandText, placeText, topText, topics } from "@/lib/places/data";
import { PT } from "@/lib/places/i18n";
import { absUrl, baseCrumbs, imageUrl, top10Crumbs } from "@/lib/places/nav";
import { mdText, PlaceMd } from "./place-md";
import { CtaLink, FactsBox, PlaceCards, PlaceFaq, PlaceHero, PlaceImage } from "./ui";


/** /tenerife/top-10/<slug>: ten numbered items with photos, each linked to its place hub. */
export function Top10Page({ lang, topicKey }: { lang: Lang; topicKey: string }) {
  const topic = getTopic(topicKey)!;
  const { text } = topText(topicKey, lang)!;
  const t = PT[lang];
  const ctx = `top10/${topicKey}`;
  const items = [...text.items].sort((a, b) => a.rank - b.rank);
  const url = absUrl(lp(lang, `/tenerife/top-10/${topic.slugs.es}`));
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: text.h1,
    url,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((it) => ({
      "@type": "ListItem",
      position: it.rank,
      item: {
        "@type": "TouristAttraction",
        name: it.title,
        description: mdText(it.md).slice(0, 300),
        ...(imageUrl(it.image) ? { image: imageUrl(it.image) } : {}),
        ...(it.place && placeIndexable(it.place, lang) ? { containedInPlace: { "@type": "Place", name: placeName(it.place, lang), url: absUrl(lp(lang, hubPath(it.place))) } } : {}),
      },
    })),
  };
  return (
    <>
      <PlaceHero lang={lang} crumbs={top10Crumbs(lang, text.h1)} title={text.h1} image={items[0]?.image} />
      <JsonLd data={ld} />
      <section className="container-x max-w-3xl pt-10">
        <h2 className="text-3xl font-extrabold">{text.h2}</h2>
        <PlaceMd md={text.intro} lang={lang} ctx={ctx} className="prose-vp text-lg" />
      </section>
      <section className="container-x max-w-5xl py-10">
        <ol className="space-y-10">
          {items.map((it) => (
            <li key={it.rank} className="grid gap-6 rounded-[2rem] bg-white p-5 ring-1 ring-black/5 sm:p-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <PlaceImage k={it.image} lang={lang} fallbackAlt={it.title} sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 100vw" imgClassName="aspect-[4/3] rounded-2xl bg-mist" />
              <div>
                <h3 className="flex items-start gap-3 font-display text-2xl font-extrabold">
                  <span aria-label={t.rank(it.rank)} className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 text-lg text-white">{it.rank}</span>
                  <span className="pt-1">{it.title}</span>
                </h3>
                <PlaceMd md={it.md} lang={lang} ctx={ctx} level={3} />
                {it.place && placeIndexable(it.place, lang) && (
                  <Link href={lp(lang, hubPath(it.place))} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    <ArrowRight className="size-3.5" /> {t.guideOf(placeName(it.place, lang))}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
        {text.outro && <PlaceMd md={text.outro} lang={lang} ctx={ctx} className="prose-vp mt-10 max-w-3xl text-lg" />}
      </section>
      <PlaceFaq lang={lang} items={text.faq} />
      <ArticlesAbout lang={lang} paths={[lp(lang, `/tenerife/top-10/${topic.slugs.es}`)]} />
      <RelatedLinks
        groups={[
          { title: t.moreTop10, links: top10Links(lang, undefined, 6, topicKey) },
          { title: t.explore, links: placeLinks(lang, items.map((i) => i.place ?? "").filter(Boolean), 6) },
          { title: t.tenerife, links: tenerifeLinks(lang, { regions: 0 }) },
        ]}
      />
    </>
  );
}

/** /tenerife/top-10: every top-10 page of the language as a photo card. */
export function Top10IndexPage({ lang }: { lang: Lang }) {
  const t = PT[lang];
  const list = topics().filter((x) => topicIndexable(x.key, lang)).map((x) => ({ topic: x, text: topText(x.key, lang)!.text }));
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.index.h1,
    itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.text.h1, url: absUrl(lp(lang, `/tenerife/top-10/${x.topic.slugs.es}`)) })),
  };
  return (
    <>
      <PlaceHero lang={lang} crumbs={top10Crumbs(lang)} title={t.index.h1} image={list[0]?.text.items[0]?.image} />
      <JsonLd data={ld} />
      <section className="container-x max-w-3xl pt-10">
        <h2 className="text-3xl font-extrabold">{t.index.h2}</h2>
        <p className="mt-3 text-lg leading-relaxed text-black/70">{t.index.intro}</p>
      </section>
      <PlaceCards
        lang={lang}
        title={t.top10Lists}
        items={list.map((x) => ({
          href: lp(lang, `/tenerife/top-10/${x.topic.slugs.es}`),
          label: x.text.h1,
          image: [...x.text.items].sort((a, b) => a.rank - b.rank)[0]?.image,
          sub: x.text.metaDescription,
        }))}
      />
      <RelatedLinks groups={[{ title: t.explore, links: tenerifeLinks(lang, { top10: 0 }).filter((l) => l.href !== lp(lang, "/tenerife/top-10")) }]} />
    </>
  );
}

/** /tenerife: the island hub. Region cards, the municipalities of each region and the top-10 lists. */
export function IslandHubPage({ lang }: { lang: Lang }) {
  const t = PT[lang];
  const own = islandText(lang);
  const h = own?.hub;
  const regions = regionSlugs().filter((s) => placeIndexable(s, lang));
  const tops = topics().filter((x) => topicIndexable(x.key, lang));
  const title = h?.h1 ?? t.island.h1;
  // The island's things-to-do items are a section of this page; the full "qué hacer en Tenerife" page is the landing.
  const todo = own?.todo?.items?.length ? own.todo : undefined;
  const todoLanding = landingLinks(lang, ["que-hacer-en-tenerife"], 1)[0];
  const ld = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: "Tenerife",
    description: h?.metaDescription ?? t.island.metaDescription,
    url: absUrl(lp(lang, "/tenerife")),
    ...(imageUrl("tenerife-cover") ? { image: imageUrl("tenerife-cover") } : {}),
    geo: { "@type": "GeoCoordinates", latitude: 28.29, longitude: -16.6 },
    containsPlace: regions.map((s) => ({ "@type": "TouristDestination", name: placeName(s, lang), url: absUrl(lp(lang, hubPath(s))) })),
  };
  return (
    <>
      <PlaceHero lang={lang} crumbs={[...baseCrumbs(lang).slice(0, 1), { label: t.tenerife }]} title={title} image="tenerife-cover">
        {todoLanding && <CtaLink href={todoLanding.href} label={todoLanding.label} />}
      </PlaceHero>
      <JsonLd data={ld} />
      <section className="container-x grid gap-10 pt-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article>
        <h2 className="text-3xl font-extrabold">{h?.h2 ?? t.island.h2}</h2>
        {h ? <PlaceMd md={h.intro} lang={lang} ctx="places/tenerife" className="prose-vp text-lg" /> : <p className="mt-3 text-lg leading-relaxed text-black/70">{t.island.intro}</p>}
        {h?.sections.map((s) => (
          <section key={s.h2}>
            <h2 className="mt-10 text-2xl font-extrabold">{s.h2}</h2>
            <PlaceMd md={s.md} lang={lang} ctx="places/tenerife" />
          </section>
        ))}
        </article>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <FactsBox lang={lang} facts={h?.facts} />
        </div>
      </section>
      {todo && (
        <section className="container-x py-10" id="ideas">
          <JsonLd data={todoListLd(t.ideas(todo.items.length), todo.items)} />
          <h2 className="mb-6 text-2xl font-extrabold sm:text-3xl">{t.ideas(todo.items.length)}</h2>
          <TodoCards lang={lang} items={todo.items} ctx="places/tenerife todo" />
          {todoLanding && (
            <Link href={todoLanding.href} className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700">
              <ArrowRight className="size-4" /> {todoLanding.label}
            </Link>
          )}
        </section>
      )}
      <PlaceCards
        lang={lang}
        title={t.regionsTitle}
        items={regions.map((s) => ({ href: lp(lang, hubPath(s)), label: t.guideOf(placeName(s, lang)), image: `${s}-cover`, sub: placeText(s, lang)?.text.hub.metaDescription }))}
      />
      <RelatedLinks groups={regions.map((s) => ({ title: placeName(s, lang), links: placeLinks(lang, childrenOf(s).map((c) => c.slug), 12) }))} />
      <PlaceCards
        lang={lang}
        title={t.top10Lists}
        items={tops.map((x) => {
          const tx = topText(x.key, lang)!.text;
          return { href: lp(lang, `/tenerife/top-10/${x.slugs.es}`), label: tx.h1, image: [...tx.items].sort((a, b) => a.rank - b.rank)[0]?.image, sub: tx.metaDescription };
        })}
      />
      <PlaceFaq lang={lang} items={h?.faq} />
    </>
  );
}
