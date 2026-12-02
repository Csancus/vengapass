import type { Metadata } from "next";
import { Check } from "lucide-react";
import { VendorSignupForm } from "./form";

export const metadata: Metadata = {
  title: "Registra tu negocio gratis en Vengapass",
  description: "Solicita el alta de tu negocio en Vengapass. Es gratis, rápido y sin compromiso. Revisamos tu solicitud en 24–48 horas.",
  alternates: { canonical: "/registro-de-vendedor" },
};

export default function VendorSignup() {
  return (
    <section className="bg-grain">
      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">Para negocios</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">¡Promociona tu negocio sin coste!</h1>
          <p className="mt-4 text-lg text-black/65">Completa el formulario. Nuestro equipo revisará la solicitud y te activará la cuenta.</p>
          <ul className="mt-8 space-y-4">
            {[
              ["Sin costes fijos", "Registro y presencia en la web 100 % gratis."],
              ["Control total", "Tú decides qué ofertas publicar y cuándo."],
              ["Más clientes", "Atrae turistas y locales en tus horas bajas."],
              ["Promoción internacional", "Te mostramos en varios idiomas a clientes de toda Europa."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-4" /></span>
                <span><b>{t}.</b> <span className="text-black/60">{d}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <VendorSignupForm />
      </div>
    </section>
  );
}
