import Link from "next/link";
import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { catalogLangs } from "@/lib/i18n/localize";
import { notFound } from "next/navigation";
import { OfferMap } from "@/components/map";
import { KNOWN_POS, VENDOR_POS } from "@/lib/data/geo";
import { Clock, Globe, Languages, MapPin, Phone } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { pinEmoji } from "@/lib/map-pins";
import { list as listRecords } from "@/lib/partners/store";
import { Breadcrumbs, DemoBadge, Empty, JsonLd, Stars } from "@/components/ui";
import { vendors } from "@/lib/data/catalog";
import { LOCALE, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { categoryIndexable, zoneCatIndexable, zoneIndexable } from "@/lib/links";
import { SITE, getCategory, getVendor, getZone, live } from "@/lib/queries";
import { applyRatings, hasRealRating, listReviews } from "@/lib/reviews";

const T = {
  es: {
    home: "Inicio",
    crumb: "Negocios",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Ofertas y bonos`,
    metaDesc: (d: string, n: string) => `${d} Compra bonos de ${n} con descuento en Vengapass.`,
    web: "Web del negocio",
    offersOf: (n: string) => `Ofertas de ${n}`,
    reviewsH: "Opiniones de clientes", writeReview: "Escribir una opinión",
    none: "Este negocio no tiene ofertas activas ahora mismo",
  },
  en: {
    home: "Home",
    crumb: "Businesses",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Deals and vouchers`,
    metaDesc: (d: string, n: string) => `${d} Buy ${n} vouchers at a discount on Vengapass.`,
    web: "Business website",
    offersOf: (n: string) => `Deals from ${n}`,
    reviewsH: "Customer reviews", writeReview: "Write a review",
    none: "This business has no active deals right now",
  },
  fr: {
    home: "Accueil",
    crumb: "Établissements",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Bons de réduction`,
    metaDesc: (d: string, n: string) => `${d} Vos bons de réduction chez ${n}, sur Vengapass.`,
    web: "Site de l’établissement",
    offersOf: (n: string) => `Offres de ${n}`,
    reviewsH: "Avis clients", writeReview: "Laisser un avis",
    none: "Cet établissement n’a pas d’offre en cours pour le moment",
  },
  de: {
    home: "Startseite",
    crumb: "Anbieter",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Gutscheine`,
    metaDesc: (d: string, n: string) => `${d} Gutscheine für ${n} günstiger bei Vengapass kaufen.`,
    web: "Website des Anbieters",
    offersOf: (n: string) => `Angebote von ${n}`,
    reviewsH: "Kundenbewertungen", writeReview: "Bewertung schreiben",
    none: "Dieser Anbieter hat derzeit keine aktiven Angebote",
  },
  it: {
    home: "Home",
    crumb: "Locali",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Buoni sconto`,
    metaDesc: (d: string, n: string) => `${d} Acquista buoni sconto per ${n} su Vengapass.`,
    web: "Sito del locale",
    offersOf: (n: string) => `Offerte di ${n}`,
    reviewsH: "Recensioni dei clienti", writeReview: "Scrivi una recensione",
    none: "Al momento questo locale non ha offerte attive",
  },
  ru: {
    home: "Главная",
    crumb: "Заведения",
    metaTitle: (n: string, z?: string) => `${n}${z ? ` (${z})` : ""} · Скидки и купоны`,
    metaDesc: (d: string, n: string) => `${d} Купоны ${n} со скидкой на Vengapass.`,
    web: "Сайт заведения",
    offersOf: (n: string) => `Предложения ${n}`,
    reviewsH: "Отзывы клиентов", writeReview: "Написать отзыв",
    none: "Сейчас у этого заведения нет активных предложений",
  },
};

// New partners and approved offers appear without a rebuild; unknown slugs still 404 (notFound()).
export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = () => vendors.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/vendors/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const v = getVendor(slug, lang);
  if (!v) return {};
  const z = getZone(v.zone, lang);
  return pageMeta({
    lang,
    esPath: `/vendors/${v.slug}`,
    langs: catalogLangs("vendors", v.slug),
    // Long business + zone names: drop the zone so the title stays within ~60 characters.
    title: T[lang].metaTitle(v.name, z?.name).length > 60 ? T[lang].metaTitle(v.name) : T[lang].metaTitle(v.name, z?.name),
    description: clip(T[lang].metaDesc(v.description, v.name)),
    ...(v.status !== "activo" ? { robots: { index: false } } : {}),
  });
}

export default async function VendorPage({ params }: PageProps<"/[lang]/vendors/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  await applyRatings(); // rating = real reviews only (voucher reviews + published opinions), cached for a minute
  const found = getVendor(slug, lang);
  if (!found) notFound();
  const v = found;
  const z = getZone(v.zone, lang);
  const c = getCategory(v.category, lang);
  const list = live(lang).filter((o) => o.vendor === v.slug);
  const catHref = c && z && zoneCatIndexable(z.slug, c.slug, lang) ? lp(lang, `/tenerife/${z.slug}/${c.slug}`) : c ? lp(lang, `/categoria-producto/${c.slug}`) : undefined;
  // Shown with a comment: published /feedback opinions + reviews of redeemed vouchers (not hidden by staff).
  const [opinions, voucherReviews] = await Promise.all([listRecords("feedback"), listReviews({ vendor: v.slug })]);
  const reviews = [
    ...opinions.filter((f) => f.vendorSlug === v.slug && f.status === "publicada").map((f) => ({ id: f.id, rating: f.rating, comment: f.comment, name: f.name, createdAt: f.createdAt })),
    ...voucherReviews.filter((r) => r.comment).map((r) => ({ id: r.id, rating: r.rating, comment: r.comment!, name: r.name ?? "", createdAt: r.createdAt })),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 20);
  const realRating = v.reviews > 0 && hasRealRating("vendor", v.slug);
  // Profile links only when they look like real URLs (the imported Instagram handle has spaces).
  const sameAs = [v.web, v.instagram, v.facebook].filter((u): u is string => !!u && /^https:\/\/[^\s%]+$/.test(u));
  const initials = v.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <>
      {/* Schema only for real partners and only with data we hold; demo businesses are invented. */}
      {!v.demo && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": v.category === "restaurantes" ? "Restaurant" : "LocalBusiness",
            "@id": `${SITE.url}${lp("es", `/vendors/${v.slug}`)}#business`,
            inLanguage: lang,
            name: v.name,
            description: v.description,
            address: { "@type": "PostalAddress", streetAddress: v.address, addressRegion: "Santa Cruz de Tenerife", addressCountry: "ES" },
            telephone: v.phone,
            url: `${SITE.url}${lp(lang, `/vendors/${v.slug}`)}`,
            ...(KNOWN_POS[v.slug] ? { geo: { "@type": "GeoCoordinates", latitude: KNOWN_POS[v.slug][0], longitude: KNOWN_POS[v.slug][1] } } : {}),
            ...(sameAs.length ? { sameAs } : {}),
            // Only ratings from published customer feedback, never seeded numbers.
            ...(realRating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: v.rating, reviewCount: v.reviews, bestRating: 5, worstRating: 1 } } : {}),
          }}
        />
      )}
      <section className="bg-grain">
        <div className="container-x py-10">
          <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/negocios"), label: t.crumb }, { label: v.name }]} />
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
            <span className="grid size-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-3xl font-extrabold text-white shadow-lift">{initials}</span>
            <div>
              {/* Keyword links to the business's category and zone (zone × category when indexable). */}
              <p className="text-sm font-semibold text-magenta-500">
                {c?.emoji}{" "}
                {c && categoryIndexable(c.slug, lang) ? <Link href={catHref!} className="hover:underline">{c.name}</Link> : c?.name}
                {" · "}
                {z && zoneIndexable(z.slug, lang) ? <Link href={lp(lang, `/tenerife/${z.slug}`)} className="hover:underline">{z.name}</Link> : z?.name}
              </p>
              <h1 className="mt-1 flex items-center gap-3 text-4xl font-extrabold">{v.name} {v.demo && <DemoBadge />}</h1>
              <Stars value={v.rating} reviews={v.reviews} lang={lang} className="mt-2 text-sm" />
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-lg text-black/65">{v.description}</p>
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><MapPin className="size-4 shrink-0 text-brand-600" />{v.address}</span>
            <a href={`tel:${v.phone.replace(/\s/g, "")}`} className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Phone className="size-4 shrink-0 text-brand-600" />{v.phone}</a>
            {v.hours && <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Clock className="size-4 shrink-0 text-brand-600" />{v.hours}</span>}
            <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Languages className="size-4 shrink-0 text-brand-600" />{v.languages.join(", ")}</span>
          </div>
          {v.web && /^https?:\/\//i.test(v.web) && (
            <a href={v.web} target="_blank" rel="noopener nofollow" className="btn-ghost btn-sm mt-4"><Globe className="size-3.5" /> {t.web}</a>
          )}
          {VENDOR_POS[v.slug] && (
            <OfferMap className="mt-6 h-64" center={VENDOR_POS[v.slug]} zoom={14} label={v.name} pins={[{ pos: VENDOR_POS[v.slug], title: v.name, lines: [v.address, v.hours], emoji: pinEmoji(list, v.category) }]} />
          )}
        </div>
      </section>
      <section className="container-x py-10">
        <h2 className="mb-6 text-2xl font-extrabold">{t.offersOf(v.name)}</h2>
        {list.length ? <OfferGrid offers={list} lang={lang} /> : <Empty title={t.none} />}
      </section>
      <section className="container-x pb-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">{t.reviewsH}</h2>
          <Link href={`${lp(lang, "/feedback")}?negocio=${v.slug}`} className="btn-ghost btn-sm">{t.writeReview}</Link>
        </div>
        {reviews.length > 0 && (
          <ul className="grid gap-3 md:grid-cols-2">
            {reviews.map((f) => (
              <li key={f.id} className="card p-5">
                <Stars value={f.rating} reviews={1} lang={lang} className="text-sm" />
                <p className="mt-2 text-sm text-black/75">«{f.comment}»</p>
                <p className="mt-2 text-xs text-black/45">{f.name.split(" ")[0]}{f.name ? " · " : ""}{new Date(f.createdAt).toLocaleDateString(LOCALE[lang], { month: "long", year: "numeric" })}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
