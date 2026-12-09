import Image from "next/image";
import Link from "next/link";
import type { Offer } from "@/lib/types";
import { OfferGrid } from "./offer-card";
import { Breadcrumbs, Empty, Faq, JsonLd, faqJsonLd } from "./ui";
import { SITE } from "@/lib/queries";
import type { Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { lp } from "@/lib/i18n/paths";

export function ListingHero({
  crumbs,
  title,
  intro,
  image,
  count,
  children,
  lang = "es",
}: {
  lang?: Lang;
  crumbs: { href?: string; label: string }[];
  title: string;
  intro: string;
  image?: string;
  count: number;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-grain">
      <div className="container-x grid items-center gap-8 py-10 lg:grid-cols-[1.4fr_1fr] lg:py-14">
        <div>
          <Breadcrumbs items={crumbs} lang={lang} />
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-black/65">{intro}</p>
          <p className="mt-4 text-sm font-semibold text-brand-700">{COMMON[lang].offersAvailable(count)}</p>
          {children}
        </div>
        {image && (
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-lift lg:block">
            <Image src={image} alt={title} fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

export function ChipLinks({ items, active }: { items: { href: string; label: string }[]; active?: string }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {/* The current page's chip is not a link (a page never links to itself). */}
      {items.map((i) =>
        active === i.href ? (
          <span key={i.href} aria-current="page" className="chip bg-brand-600 py-2 text-sm text-white ring-1 ring-brand-600">
            {i.label}
          </span>
        ) : (
          <Link key={i.href} href={i.href} className="chip bg-white py-2 text-sm text-ink ring-1 ring-black/10 transition hover:ring-brand-300">
            {i.label}
          </Link>
        ),
      )}
    </div>
  );
}

export function ListingBody({
  heading,
  offers,
  blocks,
  faq,
  related,
  emptyText,
  children,
  lang = "es",
}: {
  lang?: Lang;
  /** First H2 of the page, above the offers: repeats the H1's keyword in a natural variant. */
  heading?: string;
  /** Editorial content rendered between the offers and the FAQ. */
  children?: React.ReactNode;
  offers: Offer[];
  blocks?: { title: string; body: string }[];
  faq?: { q: string; a: string }[];
  related?: { title: string; links: { href: string; label: string }[] }[];
  emptyText?: string;
}) {
  const t = COMMON[lang];
  const rel = related?.filter((r) => r.links.length > 0);
  return (
    <>
      <section className="container-x py-10">
        {heading && <h2 className="mb-6 text-2xl font-extrabold">{heading}</h2>}
        {offers.length ? (
          <OfferGrid offers={offers} priorityFirst lang={lang} />
        ) : (
          <Empty title={t.noOffers}>
            {emptyText ?? t.noOffersText}{" "}
            <Link href={lp(lang, "/tienda")} className="font-semibold text-brand-600">{t.seeAllOffers}</Link>
          </Empty>
        )}
      </section>
      {offers.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: offers.slice(0, 20).map((o, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${lp(lang, `/producto/${o.slug}`)}`, name: o.title })),
          }}
        />
      )}
      {!!blocks?.length && (
        <section className="container-x grid gap-6 py-10 md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-3xl bg-mist p-8">
              <h2 className="text-xl font-bold">{b.title}</h2>
              <p className="mt-3 leading-relaxed text-black/65">{b.body}</p>
            </div>
          ))}
        </section>
      )}
      {children}
      {!!faq?.length && (
        <section className="container-x max-w-3xl py-10">
          <h2 className="mb-6 text-2xl font-extrabold">{t.faq}</h2>
          <Faq items={faq} />
          <JsonLd data={faqJsonLd(faq)} />
        </section>
      )}
      {!!rel?.length && <RelatedLinks groups={rel} />}
    </>
  );
}

/** Blocks of keyword links to related indexable pages ("Restaurantes en Costa Adeje", "Planes en Los Cristianos"…). */
export function RelatedLinks({ groups, className }: { groups: { title: string; links: { href: string; label: string }[] }[]; className?: string }) {
  const rel = groups.filter((r) => r.links.length > 0);
  if (!rel.length) return null;
  return (
    <section className={className ?? "container-x py-10"}>
      <div className="grid gap-8 rounded-[2rem] ring-1 ring-black/5 p-8 md:grid-cols-2 lg:grid-cols-3">
        {rel.map((r) => (
          <div key={r.title}>
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-black/45">{r.title}</h2>
            <ul className="flex flex-wrap gap-2">
              {r.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="chip bg-mist py-1.5 text-sm text-ink hover:bg-brand-50 hover:text-brand-700">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
