import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, CreditCard, Gift, Layers, Mail, QrCode, Search, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";

const T = {
  es: {
    title: "Cómo funciona Vengapass: compra, recibe y disfruta",
    description: "Elige una oferta, paga seguro con Stripe y recibe tu bono con código único y QR al instante. Así funciona Vengapass.",
    eyebrow: "Cómo funciona",
    h1: "Fácil, rápido y sin complicaciones",
    lead: "Tres pasos entre tú y un plan más barato en Tenerife.",
    steps: [
      { t: "Explora y descubre", d: "Navega por las ofertas y filtra por categoría, zona o tipo de experiencia." },
      { t: "Compra segura", d: "Pago 100 % seguro procesado por Stripe. Recibes tu código y la factura al instante." },
      { t: "Disfruta y ahorra", d: "Presenta tu código en el comercio y disfruta de tu experiencia con descuento." },
    ],
    advantages: "Ventajas",
    benefits: "Beneficios para ti",
    perks: [
      { t: "Ahorra más", d: "Descuentos exclusivos en experiencias y restaurantes locales." },
      { t: "Gran variedad", d: "Gastronomía, actividades, bienestar, ocio y mucho más." },
      { t: "Fácil y rápido", d: "Compra online en segundos y recibe tu código al instante." },
      { t: "Sin complicaciones", d: "Códigos únicos, válidos y fáciles de usar." },
      { t: "Perfecto para regalar", d: "Bono de regalo sin precio, listo para imprimir o reenviar." },
      { t: "Seguro y confiable", d: "Pagos 100 % seguros con Stripe y negocios verificados." },
    ],
    doubts: "Dudas",
    faqTitle: "Preguntas frecuentes",
    seeDeals: "Ver ofertas",
    writeUs: "Escríbenos",
    faq: [
      { q: "¿Cómo recibo mi cupón?", a: "Una vez completada la compra, recibirás tu código único en el email que nos indicaste al instante. También aparece en tu cuenta, en «Mis bonos»." },
      { q: "¿Dónde y cómo uso mi cupón?", a: "Presenta tu código en el comercio al momento de pagar o al reservar. El personal lo valida en su panel y aplica tu descuento." },
      { q: "¿Cuánto tiempo es válido mi cupón?", a: "La validez de cada cupón se especifica en la oferta. En general, son válidos por 90 días desde la fecha de compra." },
      { q: "¿Puedo regalar un cupón?", a: "¡Claro! Al pagar marca «Es un regalo» y escribe el nombre de la persona. Te enviamos un bono sin precio, listo para entregar." },
      { q: "¿Qué pasa si el negocio cierra?", a: "Si el negocio cesa su actividad o no presta el servicio, te devolvemos el importe como saldo en Vengapass, válido 12 meses." },
      { q: "¿Tengo que reservar?", a: "Si la oferta lo indica, sí. Al reservar da tu número de pedido; el código del bono solo se enseña el día del servicio." },
    ],
  },
  en: {
    title: "How Vengapass works: buy, receive and enjoy",
    description: "Pick a deal, pay securely with Stripe and get your voucher with a unique code and QR instantly. This is how Vengapass works.",
    eyebrow: "How it works",
    h1: "Easy, quick and hassle-free",
    lead: "Three steps between you and a cheaper plan in Tenerife.",
    steps: [
      { t: "Browse and discover", d: "Look through the deals and filter by category, area or type of experience." },
      { t: "Secure checkout", d: "100% secure payment processed by Stripe. You get your code and invoice instantly." },
      { t: "Enjoy and save", d: "Show your code at the business and enjoy your experience at a discount." },
    ],
    advantages: "Benefits",
    benefits: "What you get",
    perks: [
      { t: "Save more", d: "Exclusive discounts on local experiences and restaurants." },
      { t: "Plenty of choice", d: "Food, activities, wellness, nightlife and more." },
      { t: "Quick and easy", d: "Buy online in seconds and get your code instantly." },
      { t: "No hassle", d: "Unique codes that are valid and simple to use." },
      { t: "Great for gifts", d: "A gift voucher without a price, ready to print or forward." },
      { t: "Safe and reliable", d: "100% secure payments with Stripe and verified businesses." },
    ],
    doubts: "Questions",
    faqTitle: "Frequently asked questions",
    seeDeals: "See deals",
    writeUs: "Email us",
    faq: [
      { q: "How do I get my voucher?", a: "Once your purchase is complete, your unique code is emailed to the address you gave us, instantly. It also appears in your account under “My vouchers”." },
      { q: "Where and how do I use my voucher?", a: "Show your code at the business when you pay or book. Staff validate it in their dashboard and apply your discount." },
      { q: "How long is my voucher valid?", a: "Each voucher’s validity is stated on the deal. Usually it is 90 days from the purchase date." },
      { q: "Can I give a voucher as a gift?", a: "Of course. At checkout tick “This is a gift” and enter the person’s name. We send you a voucher without a price, ready to hand over." },
      { q: "What happens if the business closes?", a: "If the business stops trading or does not provide the service, we refund the amount as Vengapass credit, valid for 12 months." },
      { q: "Do I need to book?", a: "If the deal says so, yes. When booking, give your order number; the voucher code is only shown on the day of the service." },
    ],
  },
};

const STEP_ICONS = [Search, CreditCard, QrCode];
const PERK_ICONS = [Sparkles, Layers, Zap, CalendarCheck, Gift, ShieldCheck];

export async function generateMetadata({ params }: PageProps<"/[lang]/como-funciona">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return { title: t.title, description: t.description, alternates: alternates(lang, "/como-funciona"), openGraph: { locale: OG_LOCALE[lang] } };
}

export default async function HowItWorks({ params }: PageProps<"/[lang]/como-funciona">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return (
    <>
      <JsonLd data={faqJsonLd(t.faq)} />
      <section className="bg-grain">
        <div className="container-x py-16 text-center lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.eyebrow}</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-extrabold leading-tight sm:text-6xl">{t.h1}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-black/65">{t.lead}</p>
        </div>
      </section>

      <section className="container-x -mt-6 grid gap-6 md:grid-cols-3">
        {t.steps.map((s, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <div key={s.t} className="card relative p-8">
              <span className="font-display text-6xl font-extrabold text-brand-100">{i + 1}</span>
              <span className="absolute right-8 top-8 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><Icon className="size-6" /></span>
              <h2 className="mt-2 text-2xl font-bold">{s.t}</h2>
              <p className="mt-2 text-black/60">{s.d}</p>
            </div>
          );
        })}
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={t.advantages} title={t.benefits} center />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.perks.map((b, i) => {
            const Icon = PERK_ICONS[i];
            return (
              <div key={b.t} className="flex gap-4 rounded-3xl bg-mist p-6">
                <Icon className="size-6 shrink-0 text-brand-600" />
                <div>
                  <h3 className="font-bold">{b.t}</h3>
                  <p className="mt-1 text-sm text-black/60">{b.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={t.faq} />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={lp(lang, "/tienda")} className="btn-primary px-7 py-3.5">{t.seeDeals}</Link>
          <a href="mailto:info@vengapass.com" className="btn-ghost px-7 py-3.5"><Mail className="size-4" /> {t.writeUs}</a>
        </div>
      </section>
    </>
  );
}
