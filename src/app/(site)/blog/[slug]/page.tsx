import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { getPost, posts } from "@/lib/data/posts";
import { SITE, fmtDate, getOffer } from "@/lib/queries";
import type { Offer } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", images: [p.image] } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const related = (p.related ?? []).map(getOffer).filter((o): o is Offer => !!o && o.status === "publicada");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          image: p.image,
          datePublished: p.date,
          author: { "@type": "Organization", name: "Vengapass" },
          publisher: { "@type": "Organization", name: "Vengapass", logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
        }}
      />
      <article className="container-x max-w-3xl py-10">
        <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { href: "/blog", label: "Guías" }, { label: p.title }]} />
        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-black/45">{fmtDate(p.date)} · {p.readingMinutes} min de lectura</p>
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
        {p.category === "Para negocios" && (
          <div className="mt-10 rounded-3xl bg-ink p-8 text-white">
            <h2 className="text-2xl font-bold">¿Quieres probarlo en tu negocio?</h2>
            <p className="mt-2 text-white/70">Alta gratuita y 0 % de comisión durante el lanzamiento.</p>
            <Link href="/registro-de-vendedor" className="btn-primary mt-5">Registra tu negocio</Link>
          </div>
        )}
      </article>
      {related.length > 0 && (
        <section className="container-x py-10">
          <h2 className="mb-6 text-2xl font-extrabold">Ofertas relacionadas</h2>
          <OfferGrid offers={related} />
        </section>
      )}
    </>
  );
}
