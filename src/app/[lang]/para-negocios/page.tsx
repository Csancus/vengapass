import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, BarChart3, Check, Globe2, QrCode, ScanLine, Store, Users, Wallet } from "lucide-react";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { landingsFor } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";

const T = {
  es: {
    title: "Vende en Vengapass: más clientes para tu negocio en Tenerife",
    description: "Publica tus ofertas gratis y llega a turistas y residentes en Tenerife. Sin cuota fija, solo comisión por venta. Promo de lanzamiento: 0 %.",
    faq: [
      { q: "¿Cuánto cuesta formar parte?", a: "El alta y la presencia en la web son gratis. Durante la promoción de lanzamiento no hay comisión por venta: ganas lo mismo y tú decides." },
      { q: "¿Puedo modificar mis ofertas?", a: "Sí. Puedes crear, pausar o eliminar ofertas cuando quieras desde tu panel." },
      { q: "¿Cómo recibo mis pagos?", a: "Te pagamos por transferencia los bonos canjeados en tu negocio, cada mes. En el panel ves lo pendiente y lo ya cobrado." },
      { q: "¿Cómo valido los bonos?", a: "Desde el móvil: escaneas el QR del cliente o escribes el código. El sistema te dice al momento si es válido, ya usado o caducado." },
      { q: "¿Necesito conocimientos técnicos?", a: "No. El panel es muy sencillo y te ayudamos a crear la primera oferta, fotos incluidas." },
      { q: "¿Pueden validar bonos mis empleados?", a: "Sí. Crea usuarios de empleado que solo pueden validar bonos, sin ver tus ventas ni tus pagos." },
    ],
    chip: "🚀 Promo de lanzamiento · 0 % de comisión",
    h1: "Promociona tu negocio sin coste",
    lead: "Publica una oferta, llega a turistas y residentes de Tenerife y llena tus horas flojas. Solo pagas cuando vendes.",
    register: "Registra tu negocio gratis",
    demo: "Ver el panel (demo)",
    bullets: ["Alta gratuita", "Sin permanencia", "Pagos mensuales", "En 3 idiomas"],
    panel: "Tu panel · Noviembre",
    live: "● En directo",
    stats: [["Vendidos", "48"], ["Canjeados", "31"], ["A cobrar", "3.270 €"]],
    validate: "Validar bono",
    valid: "Válido ✓",
    stepsEyebrow: "En tres pasos",
    stepsTitle: "Empieza a vender esta semana",
    steps: [
      { t: "Regístrate gratis", d: "Rellena el formulario con los datos de tu negocio. Revisamos la solicitud y activamos tu cuenta en 24–48 h." },
      { t: "Crea tu oferta", d: "Define el precio, el descuento, los días y el número de bonos. Te ayudamos con fotos y textos." },
      { t: "Empieza a vender", d: "Activa la oferta y recibe clientes. Valida los bonos desde el móvil y cobra cada mes." },
    ],
    panelEyebrow: "Tu panel",
    panelTitle: "Todo lo que necesitas, en el móvil",
    features: [
      { t: "Ofertas", d: "Crea, pausa y edita ofertas. Límite de bonos, días y horarios." },
      { t: "Validación con QR", d: "Escanea o teclea el código. Aviso inmediato si ya se usó." },
      { t: "Estadísticas", d: "Visitas, ventas, canjes y de dónde vienen tus clientes." },
      { t: "Pagos", d: "Lo que vas a cobrar este mes y el historial de transferencias." },
      { t: "Equipo", d: "Usuarios para tus empleados que solo validan bonos." },
      { t: "Tres idiomas", d: "Tu oferta en español, inglés y alemán para llegar a más turistas." },
    ],
    priceEyebrow: "Precio",
    priceTitle: "Sin cuota. Sin sorpresas.",
    launch: "Lanzamiento",
    launchSub: "de comisión por venta, por tiempo limitado",
    launchList: ["Alta y ficha de negocio gratis", "Ofertas ilimitadas", "Panel y validación con QR", "Pagos mensuales"],
    after: "Después",
    afterSub: "solo sobre bonos vendidos. Los grandes portales cobran 20–30 %.",
    afterList: ["Todo lo del lanzamiento", "Destacados en la portada (opcional)", "Campañas en Google y redes", "Soporte local en Tenerife"],
    note: "La comisión definitiva la fija Vengapass; estos importes son orientativos para la vista previa.",
    doubts: "Dudas",
    faqTitle: "Preguntas frecuentes",
    guides: "Guías por sector",
    apply: "Solicitar alta gratuita",
  },
  en: {
    title: "Sell on Vengapass: more customers for your business in Tenerife",
    description: "List your deals for free and reach tourists and residents in Tenerife. No fixed fee, only a commission per sale. Launch promo: 0%.",
    faq: [
      { q: "How much does it cost to join?", a: "Signing up and being listed on the site are free. During the launch promotion there is no commission per sale: you keep what you earn and you decide." },
      { q: "Can I change my deals?", a: "Yes. You can create, pause or delete deals whenever you like from your dashboard." },
      { q: "How do I get paid?", a: "We pay you by bank transfer for the vouchers redeemed at your business, every month. In the dashboard you see what is pending and what you have already received." },
      { q: "How do I validate vouchers?", a: "From your phone: scan the customer's QR or type in the code. The system tells you straight away if it is valid, already used or expired." },
      { q: "Do I need technical skills?", a: "No. The dashboard is very simple and we help you create your first deal, photos included." },
      { q: "Can my staff validate vouchers?", a: "Yes. Create staff users who can only validate vouchers, without seeing your sales or payments." },
    ],
    chip: "🚀 Launch promo · 0% commission",
    h1: "Promote your business at no cost",
    lead: "Publish a deal, reach tourists and residents of Tenerife and fill your quiet hours. You only pay when you sell.",
    register: "List your business for free",
    demo: "See the dashboard (demo)",
    bullets: ["Free sign-up", "No lock-in", "Monthly payments", "In 3 languages"],
    panel: "Your dashboard · November",
    live: "● Live",
    stats: [["Sold", "48"], ["Redeemed", "31"], ["To be paid", "€3,270"]],
    validate: "Validate voucher",
    valid: "Valid ✓",
    stepsEyebrow: "In three steps",
    stepsTitle: "Start selling this week",
    steps: [
      { t: "Sign up for free", d: "Fill in the form with your business details. We review the application and activate your account within 24–48 h." },
      { t: "Create your deal", d: "Set the price, the discount, the days and the number of vouchers. We help with photos and text." },
      { t: "Start selling", d: "Activate the deal and get customers. Validate vouchers from your phone and get paid every month." },
    ],
    panelEyebrow: "Your dashboard",
    panelTitle: "Everything you need, on your phone",
    features: [
      { t: "Deals", d: "Create, pause and edit deals. Voucher limits, days and times." },
      { t: "QR validation", d: "Scan or type the code. Instant warning if it was already used." },
      { t: "Statistics", d: "Visits, sales, redemptions and where your customers come from." },
      { t: "Payments", d: "What you will be paid this month and your transfer history." },
      { t: "Team", d: "Users for your staff who can only validate vouchers." },
      { t: "Three languages", d: "Your deal in Spanish, English and German to reach more tourists." },
    ],
    priceEyebrow: "Pricing",
    priceTitle: "No fees. No surprises.",
    launch: "Launch",
    launchSub: "commission per sale, for a limited time",
    launchList: ["Free sign-up and business page", "Unlimited deals", "Dashboard and QR validation", "Monthly payments"],
    after: "Afterwards",
    afterSub: "only on vouchers sold. The big portals charge 20–30%.",
    afterList: ["Everything in the launch plan", "Featured on the home page (optional)", "Google and social campaigns", "Local support in Tenerife"],
    note: "Vengapass sets the final commission; these figures are indicative for the preview.",
    doubts: "Questions",
    faqTitle: "Frequently asked questions",
    guides: "Guides by sector",
    apply: "Apply for free",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/para-negocios">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/para-negocios", title: T[lang].title, description: clip(T[lang].description) });
}

const ICONS = [Store, QrCode, BarChart3, Wallet, Users, Globe2];

export default async function ForBusiness({ params }: PageProps<"/[lang]/para-negocios">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const faq = t.faq;
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="bg-grain absolute inset-0" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="chip bg-white/10 text-sun-400">{t.chip}</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">{t.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              {t.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary px-7 py-3.5 text-base">{t.register} <ArrowRight className="size-4" /></Link>
              <Link href={lp(lang, "/acceder")} className="btn bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20">{t.demo}</Link>
            </div>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-2 text-sm text-white/75">
              {t.bullets.map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-4 text-emerald-400" />{t}</li>
              ))}
            </ul>
          </div>
          {/* Dashboard preview */}
          <div className="rounded-[2rem] bg-white p-5 text-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="font-display font-bold">{t.panel}</p>
              <span className="chip bg-emerald-100 text-emerald-700">{t.live}</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {t.stats.map(([k, v]) => (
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
                <p className="text-xs text-black/50">{t.validate}</p>
                <p className="font-mono text-sm font-semibold">VP-TEID-E189</p>
              </div>
              <span className="chip bg-emerald-500 text-white">{t.valid}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={t.stepsEyebrow} title={t.stepsTitle} center />
        <div className="grid gap-6 md:grid-cols-3">
          {t.steps.map((s, i) => (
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
          <SectionTitle eyebrow={t.panelEyebrow} title={t.panelTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.map((f, i) => {
              const Icon = ICONS[i];
              return (
              <div key={f.t} className="rounded-3xl bg-white p-6 shadow-card">
                <Icon className="size-6 text-brand-600" />
                <h3 className="mt-3 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-black/60">{f.d}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={t.priceEyebrow} title={t.priceTitle} center />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card p-8">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-black/45">{t.launch}</p>
            <p className="mt-2 font-display text-5xl font-extrabold">0 %</p>
            <p className="mt-1 text-black/55">{t.launchSub}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {t.launchList.map((t) => (
                <li key={t} className="flex gap-2"><Check className="size-4 text-emerald-600" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="card p-8 ring-2 ring-brand-500">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">{t.after}</p>
            <p className="mt-2 font-display text-5xl font-extrabold">10–15 %</p>
            <p className="mt-1 text-black/55">{t.afterSub}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {t.afterList.map((t) => (
                <li key={t} className="flex gap-2"><Check className="size-4 text-emerald-600" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-black/40">{t.note}</p>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={faq} />
      </section>

      <section className="container-x py-16">
        <div className="rounded-[2rem] ring-1 ring-black/5 p-8">
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-black/45">{t.guides}</h2>
          <div className="flex flex-wrap gap-2">
            {landingsFor(lang).filter((l) => l.kind === "negocio").map((l) => (
              <Link key={l.slug} href={lp(lang, `/${l.esSlug}`)} className="chip bg-mist py-2 text-sm hover:bg-brand-50 hover:text-brand-700">{l.h1}</Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary px-8 py-4 text-base">{t.apply} <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}
