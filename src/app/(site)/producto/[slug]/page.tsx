import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, Check, Clock, ExternalLink, Gift, Globe, MapPin, Phone, ShieldCheck, Ticket } from "lucide-react";
import { AddToCartButton, BuyNowButton } from "@/components/add-to-cart";
import { Gallery, ShareButton } from "@/components/gallery";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, DemoBadge, JsonLd, Stars } from "@/components/ui";
import { offers } from "@/lib/data/catalog";
import { SITE, discount, eur, getCategory, getOffer, getVendor, getZone, live } from "@/lib/queries";

export const dynamicParams = false;
export const generateStaticParams = () => offers.map((o) => ({ slug: o.slug }));

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const o = getOffer((await params).slug);
  if (!o) return {};
  return {
    title: `${o.shortTitle} por ${eur(o.price)} (-${discount(o)}%)`,
    description: `${o.summary} Antes ${eur(o.originalPrice)}, ahora ${eur(o.price)} con Vengapass.`,
    alternates: { canonical: `/producto/${o.slug}` },
    openGraph: { images: [o.images[0]], title: o.title },
    ...(o.status !== "publicada" ? { robots: { index: false } } : {}),
  };
}

export default async function ProductPage({ params }: PageProps<"/producto/[slug]">) {
  const o = getOffer((await params).slug);
  if (!o) notFound();
  const v = getVendor(o.vendor)!;
  const c = getCategory(o.category)!;
  const zone = getZone(o.zones[0]);
  const d = discount(o);
  const related = live().filter((x) => x.id !== o.id && (x.category === o.category || x.zones.some((z) => o.zones.includes(z)))).slice(0, 4);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: o.title,
          image: o.images,
          description: o.summary,
          brand: { "@type": "Brand", name: v.name },
          ...(o.reviews ? { aggregateRating: { "@type": "AggregateRating", ratingValue: o.rating, reviewCount: o.reviews } } : {}),
          offers: {
            "@type": "Offer",
            price: o.price,
            priceCurrency: "EUR",
            availability: o.status === "publicada" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `${SITE.url}/producto/${o.slug}`,
            seller: { "@type": "Organization", name: "Vengapass" },
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
            { "@type": "ListItem", position: 2, name: c.name, item: `${SITE.url}/categoria-producto/${c.slug}` },
            { "@type": "ListItem", position: 3, name: o.shortTitle },
          ],
        }}
      />

      <div className="container-x pt-6">
        <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { href: `/categoria-producto/${c.slug}`, label: c.name }, ...(zone ? [{ href: `/tenerife/${zone.slug}`, label: zone.name }] : []), { label: o.shortTitle }]} />
      </div>

      <div className="container-x grid gap-10 py-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0">
          <Gallery images={o.images} alt={o.title} />

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/vendors/${v.slug}`} className="text-sm font-semibold text-brand-600 hover:underline">{v.name}</Link>
              <Stars value={o.rating} reviews={o.reviews} />
              {o.demo && <DemoBadge />}
            </div>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{o.title}</h1>
            <p className="mt-4 text-lg text-black/65">{o.summary}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: MapPin, t: zone?.name ?? "Tenerife" },
                { icon: Clock, t: o.duration ?? "Flexible" },
                { icon: CalendarClock, t: `Válido ${o.validityDays} días` },
                { icon: Ticket, t: `${o.sold} vendidos` },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-2 rounded-2xl bg-mist px-3 py-3 text-sm font-medium">
                  <f.icon className="size-4 shrink-0 text-brand-600" />
                  <span className="truncate">{f.t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            {o.sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-bold">{s.title}</h2>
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
              <h2 className="text-xl font-bold">Condiciones del Vengapass</h2>
              <ul className="mt-3 space-y-2 text-sm text-black/75">
                {o.conditions.map((li) => (
                  <li key={li} className="flex gap-2"><span className="text-amber-600">•</span>{li}</li>
                ))}
              </ul>
              <Link href="/condiciones-generales" className="mt-4 inline-block text-xs font-semibold text-black/50 underline">Condiciones generales de Vengapass</Link>
            </section>
          </div>
        </div>

        {/* BUY BOX */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <div className="flex items-end justify-between">
              <div>
                <span className="block text-sm text-black/45 line-through">{eur(o.originalPrice)}</span>
                <span className="font-display text-4xl font-extrabold text-brand-700">{eur(o.price)}</span>
              </div>
              <span className="chip bg-magenta-500 px-3 py-1.5 text-sm text-white">-{d}%</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-emerald-700">Ahorras {eur(o.originalPrice - o.price)} · IGIC incluido</p>
            <div className="mt-6">
              {o.status === "publicada" ? (
                <AddToCartButton offer={o} vendorName={v.name} />
              ) : (
                <p className="rounded-2xl bg-mist p-4 text-sm">Esta oferta todavía no está publicada.</p>
              )}
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-black/65">
              <li className="flex gap-2"><ShieldCheck className="size-4 shrink-0 text-emerald-600" /> Pago seguro con Stripe</li>
              <li className="flex gap-2"><Ticket className="size-4 shrink-0 text-brand-600" /> Código único y QR al instante por email</li>
              <li className="flex gap-2"><Gift className="size-4 shrink-0 text-magenta-500" /> Puedes regalarlo (bono sin precio)</li>
            </ul>
            <div className="mt-5 border-t border-black/5 pt-4 text-center"><ShareButton title={o.title} /></div>
          </div>

          <div className="card mt-4 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-black/40">El negocio</p>
            <Link href={`/vendors/${v.slug}`} className="mt-1 block font-display text-lg font-bold hover:text-brand-600">{v.name}</Link>
            <ul className="mt-3 space-y-2 text-sm text-black/70">
              <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{v.address}</li>
              <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0" /><a href={`tel:${v.phone.replace(/\s/g, "")}`} className="hover:underline">{v.phone}</a></li>
              {v.web && <li className="flex gap-2"><Globe className="mt-0.5 size-4 shrink-0" /><a href={v.web} target="_blank" rel="noopener nofollow" className="hover:underline">Visitar su web</a></li>}
            </ul>
            <a href={maps} target="_blank" rel="noopener" className="btn-ghost btn-sm mt-4">Cómo llegar <ExternalLink className="size-3.5" /></a>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x py-12">
          <h2 className="mb-6 text-2xl font-extrabold">También te puede gustar</h2>
          <OfferGrid offers={related} />
        </section>
      )}

      {/* mobile sticky buy bar */}
      {o.status === "publicada" && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div>
            <span className="text-xs text-black/45 line-through">{eur(o.originalPrice)}</span>
            <span className="ml-2 font-display text-xl font-extrabold text-brand-700">{eur(o.price)}</span>
          </div>
          <BuyNowButton offer={o} vendorName={v.name} />
        </div>
      )}
    </>
  );
}
