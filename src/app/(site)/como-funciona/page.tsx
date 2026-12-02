import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, CreditCard, Gift, Layers, Mail, QrCode, Search, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cómo funciona Vengapass: compra, recibe y disfruta",
  description: "Elige una oferta, paga seguro con Stripe y recibe tu bono con código único y QR al instante. Así funciona Vengapass.",
  alternates: { canonical: "/como-funciona" },
};

const faq = [
  { q: "¿Cómo recibo mi cupón?", a: "Una vez completada la compra, recibirás tu código único en el email que nos indicaste al instante. También aparece en tu cuenta, en «Mis bonos»." },
  { q: "¿Dónde y cómo uso mi cupón?", a: "Presenta tu código en el comercio al momento de pagar o al reservar. El personal lo valida en su panel y aplica tu descuento." },
  { q: "¿Cuánto tiempo es válido mi cupón?", a: "La validez de cada cupón se especifica en la oferta. En general, son válidos por 90 días desde la fecha de compra." },
  { q: "¿Puedo regalar un cupón?", a: "¡Claro! Al pagar marca «Es un regalo» y escribe el nombre de la persona. Te enviamos un bono sin precio, listo para entregar." },
  { q: "¿Qué pasa si el negocio cierra?", a: "Si el negocio cesa su actividad o no presta el servicio, te devolvemos el importe como saldo en Vengapass, válido 12 meses." },
  { q: "¿Tengo que reservar?", a: "Si la oferta lo indica, sí. Al reservar da tu número de pedido; el código del bono solo se enseña el día del servicio." },
];

export default function HowItWorks() {
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <section className="bg-grain">
        <div className="container-x py-16 text-center lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">Cómo funciona</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-extrabold leading-tight sm:text-6xl">Fácil, rápido y sin complicaciones</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-black/65">Tres pasos entre tú y un plan más barato en Tenerife.</p>
        </div>
      </section>

      <section className="container-x -mt-6 grid gap-6 md:grid-cols-3">
        {[
          { icon: Search, t: "Explora y descubre", d: "Navega por las ofertas y filtra por categoría, zona o tipo de experiencia." },
          { icon: CreditCard, t: "Compra segura", d: "Pago 100 % seguro procesado por Stripe. Recibes tu código y la factura al instante." },
          { icon: QrCode, t: "Disfruta y ahorra", d: "Presenta tu código en el comercio y disfruta de tu experiencia con descuento." },
        ].map((s, i) => (
          <div key={s.t} className="card relative p-8">
            <span className="font-display text-6xl font-extrabold text-brand-100">{i + 1}</span>
            <span className="absolute right-8 top-8 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><s.icon className="size-6" /></span>
            <h2 className="mt-2 text-2xl font-bold">{s.t}</h2>
            <p className="mt-2 text-black/60">{s.d}</p>
          </div>
        ))}
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow="Ventajas" title="Beneficios para ti" center />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Sparkles, t: "Ahorra más", d: "Descuentos exclusivos en experiencias y restaurantes locales." },
            { icon: Layers, t: "Gran variedad", d: "Gastronomía, actividades, bienestar, ocio y mucho más." },
            { icon: Zap, t: "Fácil y rápido", d: "Compra online en segundos y recibe tu código al instante." },
            { icon: CalendarCheck, t: "Sin complicaciones", d: "Códigos únicos, válidos y fáciles de usar." },
            { icon: Gift, t: "Perfecto para regalar", d: "Bono de regalo sin precio, listo para imprimir o reenviar." },
            { icon: ShieldCheck, t: "Seguro y confiable", d: "Pagos 100 % seguros con Stripe y negocios verificados." },
          ].map((b) => (
            <div key={b.t} className="flex gap-4 rounded-3xl bg-mist p-6">
              <b.icon className="size-6 shrink-0 text-brand-600" />
              <div>
                <h3 className="font-bold">{b.t}</h3>
                <p className="mt-1 text-sm text-black/60">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow="Dudas" title="Preguntas frecuentes" center />
        <Faq items={faq} />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/tienda" className="btn-primary px-7 py-3.5">Ver ofertas</Link>
          <a href="mailto:info@vengapass.com" className="btn-ghost px-7 py-3.5"><Mail className="size-4" /> Escríbenos</a>
        </div>
      </section>
    </>
  );
}
