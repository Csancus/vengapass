import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Globe, Languages, MapPin, Phone } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, DemoBadge, Empty, JsonLd, Stars } from "@/components/ui";
import { vendors } from "@/lib/data/catalog";
import { SITE, getCategory, getVendor, getZone, live } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => vendors.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/vendors/[slug]">): Promise<Metadata> {
  const v = getVendor((await params).slug);
  if (!v) return {};
  const z = getZone(v.zone);
  return {
    title: `${v.name} (${z?.name}) · Ofertas y bonos`,
    description: `${v.description} Compra bonos de ${v.name} con descuento en Vengapass.`,
    alternates: { canonical: `/vendors/${v.slug}` },
    ...(v.status !== "activo" ? { robots: { index: false } } : {}),
  };
}

export default async function VendorPage({ params }: PageProps<"/vendors/[slug]">) {
  const v = getVendor((await params).slug);
  if (!v) notFound();
  const z = getZone(v.zone);
  const c = getCategory(v.category);
  const list = live().filter((o) => o.vendor === v.slug);
  const initials = v.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": v.category === "restaurantes" ? "Restaurant" : "LocalBusiness",
          name: v.name,
          address: { "@type": "PostalAddress", streetAddress: v.address, addressRegion: "Santa Cruz de Tenerife", addressCountry: "ES" },
          telephone: v.phone,
          url: `${SITE.url}/vendors/${v.slug}`,
          ...(v.reviews ? { aggregateRating: { "@type": "AggregateRating", ratingValue: v.rating, reviewCount: v.reviews } } : {}),
        }}
      />
      <section className="bg-grain">
        <div className="container-x py-10">
          <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { href: "/negocios", label: "Negocios" }, { label: v.name }]} />
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
            <span className="grid size-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-3xl font-extrabold text-white shadow-lift">{initials}</span>
            <div>
              <p className="text-sm font-semibold text-magenta-500">{c?.emoji} {c?.name} · {z?.name}</p>
              <h1 className="mt-1 flex items-center gap-3 text-4xl font-extrabold">{v.name} {v.demo && <DemoBadge />}</h1>
              <Stars value={v.rating} reviews={v.reviews} className="mt-2 text-sm" />
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-lg text-black/65">{v.description}</p>
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><MapPin className="size-4 shrink-0 text-brand-600" />{v.address}</span>
            <a href={`tel:${v.phone.replace(/\s/g, "")}`} className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Phone className="size-4 shrink-0 text-brand-600" />{v.phone}</a>
            <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Clock className="size-4 shrink-0 text-brand-600" />{v.hours}</span>
            <span className="flex gap-2 rounded-2xl bg-white p-3 shadow-card"><Languages className="size-4 shrink-0 text-brand-600" />{v.languages.join(", ")}</span>
          </div>
          {v.web && (
            <a href={v.web} target="_blank" rel="noopener nofollow" className="btn-ghost btn-sm mt-4"><Globe className="size-3.5" /> Web del negocio</a>
          )}
        </div>
      </section>
      <section className="container-x py-10">
        <h2 className="mb-6 text-2xl font-extrabold">Ofertas de {v.name}</h2>
        {list.length ? <OfferGrid offers={list} /> : <Empty title="Este negocio no tiene ofertas activas ahora mismo" />}
      </section>
    </>
  );
}
