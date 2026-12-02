import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Gift, Mail, QrCode, Search, ShieldCheck, Store, Ticket } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import { IMG, categories, zones } from "@/lib/data/catalog";
import { posts } from "@/lib/data/posts";
import { SITE, filterOffers, live } from "@/lib/queries";

const faq = [
  { q: "¿Cómo recibo mi bono?", a: "Al terminar el pago te llega un email con tu código único y un QR. También lo tienes siempre en tu cuenta." },
  { q: "¿Dónde y cómo lo uso?", a: "Reserva con el negocio indicando tu número de pedido y enseña el código o el QR al llegar. Ellos lo validan en su panel." },
  { q: "¿Cuánto tiempo es válido?", a: "Cada oferta indica su validez. En general son 90 días desde la compra." },
  { q: "¿Puedo regalarlo?", a: "Sí. Marca la opción de regalo al pagar y te enviamos un bono sin precio, listo para entregar." },
];

const moments = [
  { href: "/planes-en-pareja-tenerife", label: "En pareja", emoji: "💞", img: IMG.fineDining },
  { href: "/planes-con-ninos-tenerife", label: "Con niños", emoji: "🐬", img: IMG.diving },
  { href: "/que-hacer-en-tenerife-de-noche", label: "De noche", emoji: "🌙", img: IMG.bar },
  { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Si llueve", emoji: "🌧️", img: IMG.spa },
  { href: "/ofertas-residentes-canarias", label: "Para residentes", emoji: "🏝️", img: IMG.groupDinner },
];

export default function Home() {
  const featured = filterOffers({}).slice(0, 8);
  const count = live().length;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Vengapass",
          url: SITE.url,
          potentialAction: { "@type": "SearchAction", target: `${SITE.url}/tienda?q={search_term_string}`, "query-input": "required name=search_term_string" },
        }}
      />
      <JsonLd data={faqJsonLd(faq)} />

      {/* HERO */}
      <section className="bg-grain relative overflow-hidden">
        <div className="container-x grid items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-16">
          <div>
            <p className="chip mb-5 bg-white text-brand-700 shadow-card ring-1 ring-black/5">
              <span className="size-1.5 rounded-full bg-emerald-500" /> {count} ofertas activas en Tenerife
            </p>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Tu pasaporte a los mejores <span className="text-gradient">descuentos</span> de Tenerife
            </h1>
            <p className="mt-5 max-w-xl text-lg text-black/65">
              Restaurantes, cócteles, spa, tours y fiesta en negocios locales. Compra el bono online, recíbelo al instante y paga menos.
            </p>
            <form action="/tienda" className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-lift ring-1 ring-black/5">
              <Search className="ml-3 size-5 shrink-0 text-black/40" />
              <input name="q" placeholder="¿Qué te apetece? Spa, Teide, tapas…" className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none" aria-label="Buscar" />
              <button className="btn-primary py-3">Buscar</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link key={c.slug} href={`/categoria-producto/${c.slug}`} className="chip bg-white/80 py-2 text-sm text-ink ring-1 ring-black/5 backdrop-blur transition hover:bg-white hover:shadow-card">
                  {c.emoji} {c.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-black/60">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-emerald-600" /> Pago seguro con Stripe</span>
              <span className="inline-flex items-center gap-1.5"><Mail className="size-4 text-brand-600" /> Bono al instante</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="size-4 text-magenta-500" /> Negocios verificados</span>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-lg sm:h-[520px]">
            <div className="absolute right-0 top-0 h-[78%] w-[70%] overflow-hidden rounded-[2.5rem] shadow-lift">
              <Image src={IMG.teide} alt="Ruta en moto por el Teide" fill priority sizes="(max-width:1024px) 70vw, 30vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 h-[52%] w-[55%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
              <Image src={IMG.seaTerrace} alt="Cena con vistas al mar" fill sizes="30vw" className="object-cover" />
            </div>
            <div className="animate-float absolute left-[6%] top-[12%] rounded-2xl bg-white p-4 shadow-lift">
              <p className="text-xs text-black/50">Tour en moto al Teide</p>
              <p className="font-display text-2xl font-extrabold text-brand-700">189 € <span className="text-sm font-semibold text-black/35 line-through">219 €</span></p>
            </div>
            <div className="absolute bottom-[14%] right-[4%] flex items-center gap-3 rounded-2xl bg-ink p-3 pr-5 text-white shadow-lift">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10"><QrCode className="size-5" /></span>
              <div>
                <p className="text-[11px] text-white/60">Tu bono</p>
                <p className="font-mono text-sm font-semibold">VP-TEID-E189</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-16">
        <SectionTitle eyebrow="Explora" title="¿Qué plan te apetece hoy?" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categoria-producto/${c.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={c.image} alt={c.name} fill sizes="(max-width:768px) 50vw, 16vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <span className="text-2xl">{c.emoji}</span>
                <p className="font-display text-lg font-bold leading-tight">{c.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-x py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Ofertas" title={<>Ahorra más, disfruta más</>} sub="Las ofertas más vendidas esta semana." />
          <Link href="/tienda" className="btn-ghost mb-8">Ver todas <ArrowRight className="size-4" /></Link>
        </div>
        <OfferGrid offers={featured} />
      </section>

      {/* HOW */}
      <section className="container-x py-20">
        <div className="overflow-hidden rounded-[2.5rem] bg-mist p-8 sm:p-12 lg:p-16">
          <SectionTitle eyebrow="Así de fácil" title="Compra en un minuto, disfruta cuando quieras" center />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Search, t: "Elige tu plan", d: "Filtra por categoría, zona o momento y elige la oferta que más te guste." },
              { icon: Ticket, t: "Paga seguro", d: "Pagas con tarjeta, Apple Pay o Google Pay. El bono llega a tu email al instante." },
              { icon: QrCode, t: "Enséñalo y disfruta", d: "Reserva, presenta el código o QR en el negocio y paga menos. Así de simple." },
            ].map((s, i) => (
              <div key={s.t} className="relative rounded-3xl bg-white p-7 shadow-card">
                <span className="absolute right-6 top-5 font-display text-5xl font-extrabold text-brand-100">{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><s.icon className="size-6" /></span>
                <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/60">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOMENTS */}
      <section className="container-x py-8">
        <SectionTitle eyebrow="Ideas" title="Planes para cada momento" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {moments.map((m) => (
            <Link key={m.href} href={m.href} className="group relative h-44 overflow-hidden rounded-3xl md:h-56">
              <Image src={m.img} alt={m.label} fill sizes="20vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
              <p className="absolute bottom-4 left-4 font-display text-lg font-bold text-white">{m.emoji} {m.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ZONES */}
      <section className="container-x py-20">
        <SectionTitle eyebrow="Por toda la isla" title="Ofertas por zona" sub="Del sur soleado al norte más verde. Elige dónde estás y descubre qué hay cerca." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {zones.slice(0, 8).map((z) => (
            <Link key={z.slug} href={`/tenerife/${z.slug}`} className="group flex items-center gap-4 rounded-3xl bg-white p-3 shadow-card ring-1 ring-black/5 transition hover:shadow-lift">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                <Image src={z.image} alt={z.name} fill sizes="80px" className="object-cover" />
              </span>
              <span>
                <span className="block font-display font-bold leading-tight group-hover:text-brand-600">{z.name}</span>
                <span className="text-xs text-black/50">Tenerife {z.area}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* GIFT + B2B */}
      <section className="container-x grid gap-6 py-4 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sun-500 to-magenta-500 p-10 text-white">
          <Gift className="size-10" />
          <h2 className="mt-5 text-3xl font-extrabold">Regala experiencias en Tenerife</h2>
          <p className="mt-3 max-w-md text-white/85">Una cena, un spa o un barco con delfines. El bono llega al instante y la otra persona elige la fecha.</p>
          <Link href="/regalos-tenerife" className="btn mt-6 bg-white text-ink hover:bg-white/90">Ver ideas de regalo <ArrowRight className="size-4" /></Link>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white">
          <div className="bg-grain absolute inset-0 opacity-60" />
          <div className="relative">
            <Store className="size-10 text-sun-400" />
            <h2 className="mt-5 text-3xl font-extrabold">¿Tienes un negocio en Tenerife?</h2>
            <p className="mt-3 max-w-md text-white/75">Publica tu oferta gratis y llega a turistas y residentes. Solo pagas cuando vendes. Promo de lanzamiento: 0 % de comisión.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/registro-de-vendedor" className="btn-primary">Registra tu negocio gratis</Link>
              <Link href="/para-negocios" className="btn bg-white/10 text-white hover:bg-white/20">Cómo funciona</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="container-x py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Guías locales" title="Ideas para tu viaje" />
          <Link href="/blog" className="btn-ghost mb-8">Todas las guías <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-magenta-500">{p.category}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-brand-600">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x max-w-3xl pb-8">
        <SectionTitle eyebrow="Dudas" title="Preguntas frecuentes" center />
        <Faq items={faq} />
      </section>
    </>
  );
}
