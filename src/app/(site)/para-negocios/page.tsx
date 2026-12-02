import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Check, Globe2, QrCode, ScanLine, Store, Users, Wallet } from "lucide-react";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import { landings } from "@/lib/data/landings";

export const metadata: Metadata = {
  title: "Vende en Vengapass: más clientes para tu negocio en Tenerife",
  description: "Publica tus ofertas gratis y llega a turistas y residentes en Tenerife. Sin cuota fija, solo comisión por venta. Promo de lanzamiento: 0 %.",
  alternates: { canonical: "/para-negocios" },
};

const faq = [
  { q: "¿Cuánto cuesta formar parte?", a: "El alta y la presencia en la web son gratis. Durante la promoción de lanzamiento no hay comisión por venta: ganas lo mismo y tú decides." },
  { q: "¿Puedo modificar mis ofertas?", a: "Sí. Puedes crear, pausar o eliminar ofertas cuando quieras desde tu panel." },
  { q: "¿Cómo recibo mis pagos?", a: "Te pagamos por transferencia los bonos canjeados en tu negocio, cada mes. En el panel ves lo pendiente y lo ya cobrado." },
  { q: "¿Cómo valido los bonos?", a: "Desde el móvil: escaneas el QR del cliente o escribes el código. El sistema te dice al momento si es válido, ya usado o caducado." },
  { q: "¿Necesito conocimientos técnicos?", a: "No. El panel es muy sencillo y te ayudamos a crear la primera oferta, fotos incluidas." },
  { q: "¿Pueden validar bonos mis empleados?", a: "Sí. Crea usuarios de empleado que solo pueden validar bonos, sin ver tus ventas ni tus pagos." },
];

export default function ForBusiness() {
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="bg-grain absolute inset-0" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="chip bg-white/10 text-sun-400">🚀 Promo de lanzamiento · 0 % de comisión</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">Promociona tu negocio sin coste</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Publica una oferta, llega a turistas y residentes de Tenerife y llena tus horas flojas. Solo pagas cuando vendes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/registro-de-vendedor" className="btn-primary px-7 py-3.5 text-base">Registra tu negocio gratis <ArrowRight className="size-4" /></Link>
              <Link href="/acceder" className="btn bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20">Ver el panel (demo)</Link>
            </div>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-2 text-sm text-white/75">
              {["Alta gratuita", "Sin permanencia", "Pagos mensuales", "En 3 idiomas"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-4 text-emerald-400" />{t}</li>
              ))}
            </ul>
          </div>
          {/* Dashboard preview */}
          <div className="rounded-[2rem] bg-white p-5 text-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="font-display font-bold">Tu panel · Noviembre</p>
              <span className="chip bg-emerald-100 text-emerald-700">● En directo</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[["Vendidos", "48"], ["Canjeados", "31"], ["A cobrar", "3.270 €"]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-mist p-3">
                  <p className="text-[11px] text-black/50">{k}</p>
                  <p className="font-display text-xl font-extrabold">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-28 items-end gap-1.5 rounded-2xl bg-mist p-3">
              {[30, 45, 38, 60, 52, 75, 68, 90, 72, 85, 95, 80].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-magenta-500" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-dashed border-brand-300 p-3">
              <ScanLine className="size-8 text-brand-600" />
              <div className="flex-1">
                <p className="text-xs text-black/50">Validar bono</p>
                <p className="font-mono text-sm font-semibold">VP-TEID-E189</p>
              </div>
              <span className="chip bg-emerald-500 text-white">Válido ✓</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow="En tres pasos" title="Empieza a vender esta semana" center />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "Regístrate gratis", d: "Rellena el formulario con los datos de tu negocio. Revisamos la solicitud y activamos tu cuenta en 24–48 h." },
            { t: "Crea tu oferta", d: "Define el precio, el descuento, los días y el número de bonos. Te ayudamos con fotos y textos." },
            { t: "Empieza a vender", d: "Activa la oferta y recibe clientes. Valida los bonos desde el móvil y cobra cada mes." },
          ].map((s, i) => (
            <div key={s.t} className="card p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-xl font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-black/60">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="rounded-[2.5rem] bg-mist p-8 sm:p-12">
          <SectionTitle eyebrow="Tu panel" title="Todo lo que necesitas, en el móvil" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Store, t: "Ofertas", d: "Crea, pausa y edita ofertas. Límite de bonos, días y horarios." },
              { icon: QrCode, t: "Validación con QR", d: "Escanea o teclea el código. Aviso inmediato si ya se usó." },
              { icon: BarChart3, t: "Estadísticas", d: "Visitas, ventas, canjes y de dónde vienen tus clientes." },
              { icon: Wallet, t: "Pagos", d: "Lo que vas a cobrar este mes y el historial de transferencias." },
              { icon: Users, t: "Equipo", d: "Usuarios para tus empleados que solo validan bonos." },
              { icon: Globe2, t: "Tres idiomas", d: "Tu oferta en español, inglés y alemán para llegar a más turistas." },
            ].map((f) => (
              <div key={f.t} className="rounded-3xl bg-white p-6 shadow-card">
                <f.icon className="size-6 text-brand-600" />
                <h3 className="mt-3 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-black/60">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow="Precio" title="Sin cuota. Sin sorpresas." center />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card p-8">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-black/45">Lanzamiento</p>
            <p className="mt-2 font-display text-5xl font-extrabold">0 %</p>
            <p className="mt-1 text-black/55">de comisión por venta, por tiempo limitado</p>
            <ul className="mt-6 space-y-2 text-sm">
              {["Alta y ficha de negocio gratis", "Ofertas ilimitadas", "Panel y validación con QR", "Pagos mensuales"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="size-4 text-emerald-600" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="card p-8 ring-2 ring-brand-500">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">Después</p>
            <p className="mt-2 font-display text-5xl font-extrabold">10–15 %</p>
            <p className="mt-1 text-black/55">solo sobre bonos vendidos. Los grandes portales cobran 20–30 %.</p>
            <ul className="mt-6 space-y-2 text-sm">
              {["Todo lo del lanzamiento", "Destacados en la portada (opcional)", "Campañas en Google y redes", "Soporte local en Tenerife"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="size-4 text-emerald-600" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-black/40">La comisión definitiva la fija Vengapass; estos importes son orientativos para la vista previa.</p>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow="Dudas" title="Preguntas frecuentes" center />
        <Faq items={faq} />
      </section>

      <section className="container-x py-16">
        <div className="rounded-[2rem] ring-1 ring-black/5 p-8">
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-black/45">Guías por sector</h2>
          <div className="flex flex-wrap gap-2">
            {landings.filter((l) => l.kind === "negocio").map((l) => (
              <Link key={l.slug} href={`/${l.slug}`} className="chip bg-mist py-2 text-sm hover:bg-brand-50 hover:text-brand-700">{l.h1}</Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href="/registro-de-vendedor" className="btn-primary px-8 py-4 text-base">Solicitar alta gratuita <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}
