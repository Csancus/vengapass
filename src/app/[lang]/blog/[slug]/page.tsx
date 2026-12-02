import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { findPost, postsFor } from "@/lib/i18n/localize";
import { alternates, lp } from "@/lib/i18n/paths";
import { SITE, fmtDate, getOffer } from "@/lib/queries";
import type { Offer } from "@/lib/types";

const T = {
  es: {
    home: "Inicio",
    crumb: "Guías",
    read: (n: number) => `${n} min de lectura`,
    bizTitle: "¿Quieres probarlo en tu negocio?",
    bizText: "Alta gratuita y 0 % de comisión durante el lanzamiento.",
    bizCta: "Registra tu negocio",
    related: "Ofertas relacionadas",
  },
  en: {
    home: "Home",
    crumb: "Guides",
    read: (n: number) => `${n} min read`,
    bizTitle: "Want to try it at your business?",
    bizText: "Free sign-up and 0% commission during the launch.",
    bizCta: "List your business",
    related: "Related deals",
  },
};

export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: Promise<{ lang: string }> | { lang: string } }) => {
  const { lang } = await params;
  return postsFor(lang as Lang).map((p) => ({ slug: p.slug }));
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const p = findPost(lang, slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: alternates(lang, `/blog/${p.esSlug}`),
    openGraph: { type: "article", images: [p.image], locale: OG_LOCALE[lang] },
  };
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const t = T[lang];
  const p = findPost(lang, slug);
  if (!p) notFound();
  const related = (p.related ?? []).map((s) => getOffer(s, lang)).filter((o): o is Offer => !!o && o.status === "publicada");
  const isBusiness = p.esSlug && postsFor("es").find((x) => x.esSlug === p.esSlug)?.category === "Para negocios";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          inLanguage: lang,
          headline: p.title,
          image: p.image,
          datePublished: p.date,
          author: { "@type": "Organization", name: "Vengapass" },
          publisher: { "@type": "Organization", name: "Vengapass", logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
          mainEntityOfPage: `${SITE.url}${lp(lang, `/blog/${p.esSlug}`)}`,
        }}
      />
      <article className="container-x max-w-3xl py-10">
        <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { href: lp(lang, "/blog"), label: t.crumb }, { label: p.title }]} />
        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-black/45">{fmtDate(p.date, lang)} · {t.read(p.readingMinutes)}</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem]">
          <Image src={p.image} alt={p.title} fill priority sizes="768px" className="object-cover" />
        </div>
        <div className="prose-vp mt-8">
          {p.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
        </div>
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
    </>
  );
}
