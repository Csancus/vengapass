import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent } from "@/components/blog-content";
import { Cover } from "@/components/cover";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, JsonLd, faqJsonLd } from "@/components/ui";
import { RelatedLinks } from "@/components/listing";
import { COMMON } from "@/lib/i18n/common";
import { exploreGroups, landingLinks, topZonesOf } from "@/lib/links";
import { blockOfferSlugs, sanitizePostHtml } from "@/lib/blog/sanitize";
import { faqOf, withHeadingIds } from "@/lib/blog/outline";
import { shopListingHref, shopOffersFor } from "@/lib/blog/shop-match";
import { getLivePost, livePosts, translationsOf } from "@/lib/blog/store";
import { seedPosts } from "@/lib/blog/seed";
import { BUSINESS_CATEGORY, postPath, readingMinutes, type BlogPost } from "@/lib/blog/types";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { SITE, fmtDate, getOffer, onSale } from "@/lib/queries";
import { clip, pageMeta } from "@/lib/seo";
import type { Offer } from "@/lib/types";

const T = {
  es: {
    home: "Inicio",
    crumb: "Guías",
    read: (n: number) => `${n} min de lectura`,
    by: "Por",
    updated: "Actualizado",
    bizTitle: "¿Quieres probarlo en tu negocio?",
    bizText: "Alta gratuita y 0 % de comisión durante el lanzamiento.",
    bizCta: "Registra tu negocio",
    related: "Ofertas relacionadas",
    more: "Más guías",
    toc: "En esta guía",
    shopMid: "Ofertas para este plan",
    shopAll: "Ver todas las ofertas",
    ctaTitle: "Ahorra en tu próximo plan en Tenerife",
    ctaText: "Cupones y experiencias de negocios locales de toda la isla.",
    ctaShop: "Ver ofertas",
    bizLine: "¿Tienes un negocio relacionado con esta guía? Publica tu oferta gratis.",
  },
  en: {
    home: "Home",
    crumb: "Guides",
    read: (n: number) => `${n} min read`,
    by: "By",
    updated: "Updated",
    bizTitle: "Want to try it at your business?",
    bizText: "Free sign-up and 0% commission during the launch.",
    bizCta: "List your business",
    related: "Related deals",
    more: "More guides",
    toc: "In this guide",
    shopMid: "Deals for this plan",
    shopAll: "See all deals",
    ctaTitle: "Save on your next plan in Tenerife",
    ctaText: "Vouchers and experiences from local businesses across the island.",
    ctaShop: "See deals",
    bizLine: "Run a business related to this guide? List your deal for free.",
  },
  fr: {
    home: "Accueil",
    crumb: "Guides",
    read: (n: number) => `${n} min de lecture`,
    by: "Par",
    updated: "Mis à jour",
    bizTitle: "Et si vous testiez Vengapass dans votre établissement ?",
    bizText: "Inscription gratuite et 0 % de commission pendant le lancement.",
    bizCta: "Inscrire mon établissement",
    related: "Offres associées",
    more: "Plus de guides",
    toc: "Dans ce guide",
    shopMid: "Offres pour ce plan",
    shopAll: "Voir toutes les offres",
    ctaTitle: "Économisez sur votre prochaine sortie à Tenerife",
    ctaText: "Bons et expériences de commerces locaux dans toute l'île.",
    ctaShop: "Voir les offres",
    bizLine: "Vous avez un commerce lié à ce guide ? Publiez votre offre gratuitement.",
  },
  de: {
    home: "Startseite",
    crumb: "Reiseführer",
    read: (n: number) => `${n} Min. Lesezeit`,
    by: "Von",
    updated: "Aktualisiert",
    bizTitle: "Möchten Sie es in Ihrem Betrieb ausprobieren?",
    bizText: "Kostenlose Anmeldung und 0 % Provision während der Startphase.",
    bizCta: "Betrieb registrieren",
    related: "Passende Angebote",
    more: "Weitere Reiseführer",
    toc: "In diesem Reiseführer",
    shopMid: "Angebote zu diesem Thema",
    shopAll: "Alle Angebote ansehen",
    ctaTitle: "Sparen Sie bei Ihrem nächsten Ausflug auf Teneriffa",
    ctaText: "Gutscheine und Erlebnisse von lokalen Betrieben auf der ganzen Insel.",
    ctaShop: "Angebote ansehen",
    bizLine: "Sie haben ein passendes Geschäft? Veröffentlichen Sie Ihr Angebot kostenlos.",
  },
  it: {
    home: "Home",
    crumb: "Guide",
    read: (n: number) => `${n} min di lettura`,
    by: "Di",
    updated: "Aggiornato",
    bizTitle: "Vuoi provare Vengapass nella tua attività?",
    bizText: "Iscrizione gratuita e 0% di commissione durante il lancio.",
    bizCta: "Registra la tua attività",
    related: "Offerte correlate",
    more: "Altre guide",
    toc: "In questa guida",
    shopMid: "Offerte per questo piano",
    shopAll: "Vedi tutte le offerte",
    ctaTitle: "Risparmia sul tuo prossimo piano a Tenerife",
    ctaText: "Buoni ed esperienze di attività locali in tutta l'isola.",
    ctaShop: "Vedi le offerte",
    bizLine: "Hai un'attività legata a questa guida? Pubblica la tua offerta gratis.",
  },
  ru: {
    home: "Главная",
    crumb: "Путеводители",
    read: (n: number) => `${n} мин чтения`,
    by: "Автор:",
    updated: "Обновлено",
    bizTitle: "У вас своё заведение на Тенерифе?",
    bizText: "Бесплатная регистрация и 0 % комиссии на старте.",
    bizCta: "Зарегистрировать заведение",
    related: "Похожие предложения",
    more: "Другие путеводители",
    toc: "В этом путеводителе",
    shopMid: "Предложения по теме",
    shopAll: "Все предложения",
    ctaTitle: "Экономьте на следующем плане на Тенерифе",
    ctaText: "Купоны и впечатления от местных заведений по всему острову.",
    ctaShop: "Смотреть предложения",
    bizLine: "У вас бизнес по теме? Разместите предложение бесплатно.",
  },
};

// Seed posts are prerendered; posts created in the admin render on first request (ISR).
export const revalidate = 300;
export const dynamicParams = true;
export const generateStaticParams = async ({ params }: { params: Promise<{ lang: string }> | { lang: string } }) => {
  const { lang } = await params;
  return seedPosts.filter((p) => p.lang === lang && p.status === "publicado").map((p) => ({ slug: p.slug }));
};

async function hreflang(p: BlogPost): Promise<Metadata["alternates"]> {
  const versions = await translationsOf(p);
  const languages: Record<string, string> = Object.fromEntries(versions.map((v) => [v.lang, postPath(v)]));
  languages["x-default"] = languages.en ?? languages.es ?? postPath(p);
  return { canonical: postPath(p), languages };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const p = await getLivePost(lang, slug);
  if (!p) return {};
  return pageMeta({
    lang,
    esPath: postPath(p),
    alternates: await hreflang(p),
    title: p.metaTitle || p.title,
    description: clip(p.metaDescription || p.excerpt),
    image: p.coverUrl || undefined,
    type: "article",
    article: { publishedTime: p.publishedAt, modifiedTime: p.updatedAt, authors: [p.author], tags: p.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const p = await getLivePost(lang, slug);
  if (!p) notFound();
  const inBlocks = new Set(blockOfferSlugs(p.html));
  const related = [...new Set(p.relatedOffers)]
    .filter((s) => !inBlocks.has(s))
    .map((s) => getOffer(s, lang))
    .filter((o): o is Offer => !!o && onSale(o))
    .slice(0, 4);
  // Buy CTAs: offers of partners that fit this topic (empty until such a partner has a live offer).
  const shop = isBusinessPost(p) ? [] : shopOffersFor(p.group, lang, [...inBlocks, ...related.map((o) => o.slug)]);
  const midShop = inBlocks.size === 0 ? shop.slice(0, 3) : [];
  const endShop = shop.filter((o) => !midShop.includes(o)).slice(0, 4);
  const shopHref = shopListingHref(p.group, lang);
  const more = relatedPosts(p, await livePosts(lang), 3);
  const clean = sanitizePostHtml(p.html);
  const { toc } = withHeadingIds(clean);
  const faq = faqOf(clean, lang);
  const isBusiness = p.category === BUSINESS_CATEGORY[lang];
  // Keyword links to the category / zone / landing pages the post is about (from the offers it features).
  const featured = [...p.relatedOffers, ...inBlocks].map((s) => getOffer(s, lang)).filter((o): o is Offer => !!o);
  const c = COMMON[lang];
  const explore = isBusiness
    ? [{ title: c.moreForBiz, links: [{ href: lp(lang, "/para-negocios"), label: c.forBusinesses }, { href: lp(lang, "/registro-de-vendedor"), label: c.registerFree }, ...landingLinks(lang, ["captar-turistas-para-tu-negocio-tenerife", "marketing-restaurantes-tenerife", "promocionar-actividades-turisticas-tenerife"], 3)] }]
    : exploreGroups(lang, { categories: [...new Set(featured.map((o) => o.category))], zones: topZonesOf(featured, 4) });
  const url = `${SITE.url}${postPath(p)}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          inLanguage: lang,
          headline: p.title,
          description: p.metaDescription || p.excerpt,
          ...(p.coverUrl ? { image: [new URL(p.coverUrl, SITE.url).href] } : {}), // covers in public/blog/ are relative
          datePublished: p.publishedAt,
          dateModified: p.updatedAt,
          author: { "@type": "Organization", name: p.author || "Vengapass", url: SITE.url },
          publisher: { "@type": "Organization", name: "Vengapass", logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          ...(p.tags.length ? { keywords: p.tags.join(", ") } : {}),
          ...(p.category ? { articleSection: p.category } : {}),
        }}
      />
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}
      <article className="container-x max-w-3xl py-10">
        <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/blog"), label: t.crumb }, { label: p.title }]} />
        {p.category && <p className="mt-6 text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>}
        <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
        {p.excerpt && <p className="mt-4 text-lg text-black/65">{p.excerpt}</p>}
        <p className="mt-4 text-sm text-black/45">
          {t.by} {p.author} · <time dateTime={p.publishedAt}>{fmtDate(p.publishedAt, lang)}</time> · {t.read(readingMinutes(p.html))}
        </p>
        {p.coverUrl && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem]">
            <Cover src={p.coverUrl} alt={p.coverAlt} priority sizes="(max-width:800px) 100vw, 768px" />
          </div>
        )}
        {toc.length >= 4 && (
          <nav aria-label={t.toc} className="mt-8 rounded-3xl bg-mist p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-black/45">{t.toc}</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-black/75 hover:text-brand-600">{h.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="mt-8">
          <BlogContent
            html={p.html}
            lang={lang}
            midSlot={
              midShop.length > 0 ? (
                <section className="my-10 rounded-[2rem] bg-mist p-6">
                  <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="text-xl font-extrabold">{t.shopMid}</h2>
                    <Link href={shopHref} className="text-sm font-bold text-brand-600 hover:underline">{t.shopAll} →</Link>
                  </div>
                  <OfferGrid offers={midShop} lang={lang} />
                </section>
              ) : undefined
            }
          />
        </div>
        {p.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {p.tags.map((tag) => <li key={tag} className="chip bg-mist text-black/60">#{tag}</li>)}
          </ul>
        )}
        {isBusiness && (
          <div className="mt-10 rounded-3xl bg-ink p-8 text-white">
            <h2 className="text-2xl font-bold">{t.bizTitle}</h2>
            <p className="mt-2 text-white/70">{t.bizText}</p>
            <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary mt-5">{t.bizCta}</Link>
          </div>
        )}
      </article>
      {related.length > 0 && (
        <section className="container-x py-10">
          <h2 className="mb-6 text-2xl font-extrabold">{t.related}</h2>
          <OfferGrid offers={related} lang={lang} />
        </section>
      )}
      {endShop.length > 0 && (
        <section className="container-x pb-10">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-extrabold">{t.shopMid}</h2>
            <Link href={shopHref} className="text-sm font-bold text-brand-600 hover:underline">{t.shopAll} →</Link>
          </div>
          <OfferGrid offers={endShop} lang={lang} />
        </section>
      )}
      {!isBusiness && (
        <section className="container-x pb-14">
          <div className="rounded-[2rem] bg-ink p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div>
              <h2 className="text-2xl font-bold">{t.ctaTitle}</h2>
              <p className="mt-2 text-white/70">{t.ctaText}</p>
              <p className="mt-4 text-sm text-white/55">
                <Link href={lp(lang, "/para-negocios")} className="underline hover:text-white">{t.bizLine}</Link>
              </p>
            </div>
            <Link href={shopHref} className="btn-primary mt-6 shrink-0 sm:mt-0">{t.ctaShop}</Link>
          </div>
        </section>
      )}
      {more.length > 0 && (
        <section className="container-x pb-14">
          <h2 className="mb-6 text-2xl font-extrabold">{t.more}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.id} href={postPath(m)} className="group rounded-3xl bg-mist p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{m.category}</p>
                <h3 className="mt-1 font-bold group-hover:text-brand-600">{m.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-black/55">{m.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <RelatedLinks groups={explore} className="container-x pb-14" />
    </>
  );
}

/** Most related live posts: articles this one links to, then shared category and tags, then the newest. */
function relatedPosts(p: BlogPost, live: BlogPost[], n: number): BlogPost[] {
  const tags = new Set(p.tags.map((t) => t.toLowerCase()));
  const score = (m: BlogPost) =>
    (p.html.includes(`${postPath(m)}"`) ? 4 : 0) +
    (m.html.includes(`${postPath(p)}"`) ? 2 : 0) +
    (m.category && m.category === p.category ? 2 : 0) +
    m.tags.filter((t) => tags.has(t.toLowerCase())).length;
  return live
    .filter((m) => m.id !== p.id)
    .map((m, i) => ({ m, s: score(m), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, n)
    .map((x) => x.m);
}

const isBusinessPost = (p: BlogPost) => p.category === BUSINESS_CATEGORY[p.lang];
