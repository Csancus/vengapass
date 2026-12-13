import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfferMap } from "@/components/map";
import { VENDOR_POS } from "@/lib/data/geo";
import { CalendarClock, Check, Clock, ExternalLink, Gift, Globe, MapPin, Phone, ShieldCheck, Ticket } from "lucide-react";
import { AddToCartButton, BuyNowButton } from "@/components/add-to-cart";
import { FavoriteButton } from "@/components/favorites";
import { Gallery, ShareButton } from "@/components/gallery";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, DemoBadge, JsonLd, Stars } from "@/components/ui";
import { offers } from "@/lib/data/catalog";
import { COMMON } from "@/lib/i18n/common";
import type { Lang } from "@/lib/i18n/config";
import { catalogLangs } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";
import { categoryLinks, zoneCatIndexable, zoneLinks } from "@/lib/links";
import { SITE, discount, eur, fmtDate, getCategory, getOffer, getVendor, getZone, isScheduled, live, onSale } from "@/lib/queries";
import { applyRatings, hasRealRating } from "@/lib/reviews";

const T = {
  es: {
    home: "Inicio",
    detailsH2: (s: string) => `Detalles del bono: ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} por ${price} (-${d}%)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Antes ${was}, ahora ${now} con Vengapass.`,
    flexible: "Flexible",
    valid: (n: number) => `Válido ${n} días`,
    conditions: "Condiciones del Vengapass",
    generalTerms: "Condiciones generales de Vengapass",
    save: (x: string) => `Ahorras ${x} · IGIC incluido`,
    notPublished: "Esta oferta todavía no está publicada.",
    scheduled: (d: string) => `Esta oferta estará disponible a partir del ${d}.`,
    secure: "Pago seguro con Stripe",
    instant: "Código único y QR al instante por email",
    gift: "Puedes regalarlo (bono sin precio)",
    theBusiness: "El negocio",
    visitWeb: "Visitar su web",
    directions: "Cómo llegar",
    alsoLike: "También te puede gustar",
  },
  en: {
    home: "Home",
    detailsH2: (s: string) => `Voucher details: ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} for ${price} (-${d}%)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Was ${was}, now ${now} with Vengapass.`,
    flexible: "Flexible",
    valid: (n: number) => `Valid ${n} days`,
    conditions: "Voucher conditions",
    generalTerms: "Vengapass terms and conditions",
    save: (x: string) => `You save ${x} · IGIC included`,
    notPublished: "This deal is not published yet.",
    scheduled: (d: string) => `This deal will be available from ${d}.`,
    secure: "Secure payment with Stripe",
    instant: "Unique code and QR emailed instantly",
    gift: "You can give it as a gift (voucher without a price)",
    theBusiness: "The business",
    visitWeb: "Visit their website",
    directions: "Get directions",
    alsoLike: "You may also like",
  },
  fr: {
    home: "Accueil",
    detailsH2: (s: string) => `Détails du bon : ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} à ${price} (-${d} %)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Au lieu de ${was}, seulement ${now} avec Vengapass.`,
    flexible: "Flexible",
    valid: (n: number) => `Valable ${n} jours`,
    conditions: "Conditions du bon",
    generalTerms: "Conditions générales de Vengapass",
    save: (x: string) => `Vous économisez ${x} · IGIC inclus`,
    notPublished: "Cette offre n’est pas encore en ligne.",
    scheduled: (d: string) => `Cette offre sera disponible à partir du ${d}.`,
    secure: "Paiement sécurisé avec Stripe",
    instant: "Code unique et QR envoyés instantanément par e-mail",
    gift: "Idéal à offrir (bon sans prix affiché)",
    theBusiness: "L’établissement",
    visitWeb: "Voir son site",
    directions: "Itinéraire",
    alsoLike: "Vous aimerez aussi",
  },
  de: {
    home: "Startseite",
    detailsH2: (s: string) => `Details zum Gutschein: ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} für ${price} (-${d} %)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Statt ${was} jetzt nur ${now} mit Vengapass.`,
    flexible: "Flexibel",
    valid: (n: number) => `${n} Tage gültig`,
    conditions: "Gutscheinbedingungen",
    generalTerms: "AGB von Vengapass",
    save: (x: string) => `Du sparst ${x} · inkl. IGIC`,
    notPublished: "Dieses Angebot ist noch nicht veröffentlicht.",
    scheduled: (d: string) => `Dieses Angebot ist ab dem ${d} erhältlich.`,
    secure: "Sichere Zahlung mit Stripe",
    instant: "Persönlicher Code und QR-Code sofort per E-Mail",
    gift: "Auch als Geschenk möglich (Gutschein ohne Preis)",
    theBusiness: "Der Anbieter",
    visitWeb: "Zur Website",
    directions: "Route planen",
    alsoLike: "Das könnte dir auch gefallen",
  },
  it: {
    home: "Home",
    detailsH2: (s: string) => `Dettagli del buono: ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} a ${price} (-${d}%)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Prima ${was}, ora ${now} con Vengapass.`,
    flexible: "Flessibile",
    valid: (n: number) => `Valido ${n} giorni`,
    conditions: "Condizioni del buono",
    generalTerms: "Condizioni generali di Vengapass",
    save: (x: string) => `Risparmi ${x} · IGIC inclusa`,
    notPublished: "Questa offerta non è ancora pubblicata.",
    scheduled: (d: string) => `Questa offerta sarà disponibile dal ${d}.`,
    secure: "Pagamento sicuro con Stripe",
    instant: "Codice unico e QR via email in pochi secondi",
    gift: "Puoi regalarlo (buono senza prezzo indicato)",
    theBusiness: "Il locale",
    visitWeb: "Visita il sito web",
    directions: "Come arrivare",
    alsoLike: "Potrebbe piacerti anche",
  },
  ru: {
    home: "Главная",
    detailsH2: (s: string) => `Подробности купона: ${s}`,
    metaTitle: (t: string, price: string, d: number) => `${t} за ${price} (-${d} %)`,
    metaDesc: (s: string, was: string, now: string) => `${s} Было ${was}, теперь ${now} с Vengapass.`,
    flexible: "Гибко",
    valid: (n: number) => `Действует ${n} ${ruPl(n, "день", "дня", "дней")}`,
    conditions: "Условия купона",
    generalTerms: "Общие условия Vengapass",
    save: (x: string) => `Вы экономите ${x} · IGIC включён`,
    notPublished: "Это предложение ещё не опубликовано.",
    scheduled: (d: string) => `Это предложение будет доступно с ${d}.`,
    secure: "Безопасная оплата через Stripe",
    instant: "Уникальный код и QR сразу на e-mail",
    gift: "Можно подарить (купон без указания цены)",
    theBusiness: "Заведение",
    visitWeb: "Сайт заведения",
    directions: "Как добраться",
    alsoLike: "Вам может понравиться",
  },
};

function ruPl(n: number, one: string, few: string, many: string) {
  return n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? few : many;
}

// New partners and approved offers appear without a rebuild; unknown slugs still 404 (notFound()).
export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = () => offers.map((o) => ({ slug: o.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/producto/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const o = getOffer(slug, lang);
  if (!o || o.status === "archivada") return {};
  const t = T[lang];
  return pageMeta({
    lang,
    esPath: `/producto/${o.slug}`,
    langs: catalogLangs("offers", o.id),
    title: t.metaTitle(o.shortTitle, eur(o.price, lang), discount(o)),
    description: clip(t.metaDesc(o.summary, eur(o.originalPrice, lang), eur(o.price, lang))),
    image: o.images[0],
    ...(!onSale(o) ? { robots: { index: false } } : {}),
  });
}

export default async function ProductPage({ params }: PageProps<"/[lang]/producto/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const common = COMMON[lang];
  await applyRatings(); // ratings only from real customer reviews (cached for a minute)
  const o = getOffer(slug, lang);
  if (!o || o.status === "archivada") notFound(); // archived: hidden everywhere (sold vouchers stay valid)
  const v = getVendor(o.vendor, lang)!;
  const c = getCategory(o.category, lang)!;
  const zone = getZone(o.zones[0], lang);
  const d = discount(o);
  const related = live(lang).filter((x) => x.id !== o.id && (x.category === o.category || x.zones.some((z) => o.zones.includes(z)))).slice(0, 4);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}`;
  const vendorHref = lp(lang, `/vendors/${v.slug}`);
  // Keyword links to the offer's zone × category, zone, category and vendor pages (indexable ones only).
  const explore = [
    ...(zone && zoneCatIndexable(zone.slug, c.slug, lang) ? [{ href: lp(lang, `/tenerife/${zone.slug}/${c.slug}`), label: common.moreIn(c.name, zone.name) }] : []),
    ...(zone ? zoneLinks(lang, [zone.slug], 1) : []),
    ...categoryLinks(lang, [c.slug], 1),
    ...(v.status === "activo" && catalogLangs("vendors", v.slug).includes(lang) ? [{ href: vendorHref, label: common.dealsFrom(v.name) }] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          inLanguage: lang,
          name: o.title,
          image: o.images,
          description: o.summary,
          brand: { "@type": "Brand", name: v.name },
          // Only ratings from real customer reviews (voucher reviews), never demo or self-made numbers.
          ...(o.reviews > 0 && !o.demo && hasRealRating("offer", o.id) ? { aggregateRating: { "@type": "AggregateRating", ratingValue: o.rating, reviewCount: o.reviews, bestRating: 5, worstRating: 1 } } : {}),
          offers: {
            "@type": "Offer",
            price: o.price,
            priceCurrency: "EUR",
            availability: onSale(o) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `${SITE.url}${lp(lang, `/producto/${o.slug}`)}`,
            seller: { "@type": "Organization", name: "Vengapass" },
          },
        }}
      />

      <div className="container-x pt-6">
        <Breadcrumbs
          lang={lang}
          items={[
            { href: lp(lang, "/"), label: t.home },
            { href: lp(lang, `/categoria-producto/${c.slug}`), label: c.name },
            ...(zone ? [{ href: lp(lang, `/tenerife/${zone.slug}`), label: zone.name }] : []),
            { label: o.shortTitle },
          ]}
        />
      </div>

      <div className="container-x grid gap-10 py-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0">
          <Gallery images={o.images} alt={o.title} />

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <Link href={vendorHref} className="text-sm font-semibold text-brand-600 hover:underline">{v.name}</Link>
              <Stars value={o.rating} reviews={o.reviews} lang={lang} />
              {o.demo && <DemoBadge />}
            </div>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{o.title}</h1>
            <p className="mt-4 text-lg text-black/65">{o.summary}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: MapPin, t: zone?.name ?? "Tenerife" },
                { icon: Clock, t: o.duration ?? t.flexible },
                { icon: CalendarClock, t: t.valid(o.validityDays) },
                ...(o.sold > 0 ? [{ icon: Ticket, t: common.sold(o.sold) }] : []),
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-2 rounded-2xl bg-mist px-3 py-3 text-sm font-medium">
                  <f.icon className="size-4 shrink-0 text-brand-600" />
                  <span className="truncate">{f.t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            <h2 className="text-2xl font-extrabold">{t.detailsH2(o.shortTitle)}</h2>
            {o.sections.map((s) => (
              <section key={s.title}>
                <h3 className="text-xl font-bold">{s.title}</h3>
                {s.body && <p className="mt-3 leading-relaxed text-black/70">{s.body}</p>}
                {s.list && (
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-2 text-black/75"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="rounded-3xl bg-amber-50 p-6 ring-1 ring-amber-200/60">
              <h2 className="text-xl font-bold">{t.conditions}</h2>
              <ul className="mt-3 space-y-2 text-sm text-black/75">
                {o.conditions.map((li) => (
                  <li key={li} className="flex gap-2"><span className="text-amber-600">•</span>{li}</li>
                ))}
              </ul>
              <Link href={lp(lang, "/condiciones-generales")} className="mt-4 inline-block text-xs font-semibold text-black/50 underline">{t.generalTerms}</Link>
            </section>
            {explore.length > 0 && (
              <section>
                <h2 className="text-xl font-bold">{common.keepExploring}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {explore.map((x) => (
                    <li key={x.href}>
                      <Link href={x.href} className="chip bg-mist py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-700">{x.label}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* BUY BOX */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <div className="flex items-end justify-between">
              <div>
                <span className="block text-sm text-black/45 line-through">{eur(o.originalPrice, lang)}</span>
                <span className="font-display text-4xl font-extrabold text-brand-700">{eur(o.price, lang)}</span>
              </div>
              <span className="chip bg-magenta-500 px-3 py-1.5 text-sm text-white">-{d}%</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-emerald-700">{t.save(eur(o.originalPrice - o.price, lang))}</p>
            <div className="mt-6">
              {onSale(o) ? (
                <AddToCartButton offer={o} vendorName={v.name} />
              ) : (
                <p className="rounded-2xl bg-mist p-4 text-sm">{o.status === "publicada" && isScheduled(o) ? t.scheduled(fmtDate(o.publishAt!, lang)) : t.notPublished}</p>
              )}
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-black/65">
              <li className="flex gap-2"><ShieldCheck className="size-4 shrink-0 text-emerald-600" /> {t.secure}</li>
              <li className="flex gap-2"><Ticket className="size-4 shrink-0 text-brand-600" /> {t.instant}</li>
              <li className="flex gap-2"><Gift className="size-4 shrink-0 text-magenta-500" /> {t.gift}</li>
            </ul>
            <div className="mt-5 flex items-center justify-center gap-4 border-t border-black/5 pt-4 text-center">
              <ShareButton title={o.title} />
              <FavoriteButton id={o.id} label />
            </div>
          </div>

          <div className="card mt-4 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-black/40">{t.theBusiness}</p>
            <Link href={vendorHref} className="mt-1 block font-display text-lg font-bold hover:text-brand-600">{v.name}</Link>
            <ul className="mt-3 space-y-2 text-sm text-black/70">
              <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{v.address}</li>
              <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" /><a href={`tel:${v.phone.replace(/\s/g, "")}`} className="hover:underline">{v.phone}</a></li>
              {v.web && /^https?:\/\//i.test(v.web) && <li className="flex gap-2"><Globe className="mt-0.5 size-4 shrink-0" /><a href={v.web} target="_blank" rel="noopener nofollow" className="hover:underline">{t.visitWeb}</a></li>}
            </ul>
            {VENDOR_POS[v.slug] && (
              <OfferMap
                className="mt-4 h-48"
                center={VENDOR_POS[v.slug]}
                zoom={14}
                label={v.name}
                pins={[{ pos: VENDOR_POS[v.slug], title: v.name, lines: [v.address], emoji: c.emoji }]}
              />
            )}
            <a href={maps} target="_blank" rel="noopener" className="btn-ghost btn-sm mt-4">{t.directions} <ExternalLink className="size-3.5" /></a>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x py-12">
          <h2 className="mb-6 text-2xl font-extrabold">{t.alsoLike}</h2>
          <OfferGrid offers={related} lang={lang} />
        </section>
      )}

      {/* mobile sticky buy bar */}
      {onSale(o) && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div>
            <span className="text-xs text-black/45 line-through">{eur(o.originalPrice, lang)}</span>
            <span className="ml-2 font-display text-xl font-extrabold text-brand-700">{eur(o.price, lang)}</span>
          </div>
          <BuyNowButton offer={o} vendorName={v.name} />
        </div>
      )}
    </>
  );
}
