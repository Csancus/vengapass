import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ListingBody, ListingHero } from "@/components/listing";
import { Breadcrumbs, Faq, JsonLd, faqJsonLd } from "@/components/ui";
import { IMG, categories, zones } from "@/lib/data/catalog";
import { getLanding, landings } from "@/lib/data/landings";
import { filterOffers } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => landings.map((l) => ({ landing: l.slug }));

export async function generateMetadata({ params }: PageProps<"/[landing]">): Promise<Metadata> {
  const l = getLanding((await params).landing);
  if (!l) return {};
  return { title: l.title, description: l.description, alternates: { canonical: `/${l.slug}` } };
}

export default async function LandingPage({ params }: PageProps<"/[landing]">) {
  const l = getLanding((await params).landing);
  if (!l) notFound();

  if (l.kind === "negocio") {
    return (
      <>
        <section className="bg-ink text-white">
          <div className="bg-grain">
            <div className="container-x py-16 lg:py-24">
              <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs items={[{ href: "/", label: "Inicio" }, { href: "/para-negocios", label: "Para negocios" }, { label: l.keyword }]} /></div>
              <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{l.h1}</h1>
              <p className="mt-5 max-w-2xl text-lg text-white/75">{l.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/registro-de-vendedor" className="btn-primary px-7 py-3.5 text-base">Registra tu negocio gratis <ArrowRight className="size-4" /></Link>
                <Link href="/para-negocios" className="btn bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20">Ver cómo funciona</Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                {["Alta gratuita", "Sin cuota mensual", "0 % comisión en el lanzamiento", "Cobras cada mes"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5"><Check className="size-4 text-emerald-400" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="container-x grid gap-6 py-16 md:grid-cols-2">
          {l.blocks.map((b) => (
            <div key={b.title} className="card p-8">
              <h2 className="text-2xl font-bold">{b.title}</h2>
              <p className="mt-3 leading-relaxed text-black/65">{b.body}</p>
            </div>
          ))}
        </section>
        <section className="container-x max-w-3xl py-6">
          <h2 className="mb-6 text-2xl font-extrabold">Preguntas frecuentes</h2>
          <Faq items={l.faq} />
          <JsonLd data={faqJsonLd(l.faq)} />
        </section>
        <section className="container-x py-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-r from-brand-600 to-magenta-500 p-10 text-white md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold">Empieza hoy, sin coste</h2>
              <p className="mt-2 text-white/85">Revisamos tu solicitud en 24–48 h y te ayudamos a crear la primera oferta.</p>
            </div>
            <Link href="/registro-de-vendedor" className="btn bg-white px-7 py-3.5 text-base text-ink hover:bg-white/90">Solicitar alta</Link>
          </div>
        </section>
      </>
    );
  }

  const list = filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags, zones: l.filter?.zones });
  const image = list[0]?.images[0] ?? (l.kind === "regalo" ? IMG.balloons : IMG.beach);
  return (
    <>
      <ListingHero crumbs={[{ href: "/", label: "Inicio" }, { label: l.h1 }]} title={l.h1} intro={l.intro} image={image} count={list.length} />
      <ListingBody
        offers={list}
        blocks={l.blocks}
        faq={l.faq}
        related={[
          { title: "Categorías", links: categories.map((c) => ({ href: `/categoria-producto/${c.slug}`, label: c.name })) },
          { title: "Zonas", links: zones.map((z) => ({ href: `/tenerife/${z.slug}`, label: z.name })) },
          { title: "Más ideas", links: landings.filter((x) => x.kind !== "negocio" && x.slug !== l.slug).map((x) => ({ href: `/${x.slug}`, label: x.h1 })) },
        ]}
      />
    </>
  );
}
