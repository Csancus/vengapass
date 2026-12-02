import type { Metadata } from "next";
import { Check } from "lucide-react";
import { VendorSignupForm } from "./form";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { allCategories } from "@/lib/queries";

const T = {
  es: {
    title: "Registra tu negocio gratis en Vengapass",
    description: "Solicita el alta de tu negocio en Vengapass. Es gratis, rápido y sin compromiso. Revisamos tu solicitud en 24–48 horas.",
    eyebrow: "Para negocios",
    h1: "¡Promociona tu negocio sin coste!",
    lead: "Completa el formulario. Nuestro equipo revisará la solicitud y te activará la cuenta.",
    points: [
      ["Sin costes fijos", "Registro y presencia en la web 100 % gratis."],
      ["Control total", "Tú decides qué ofertas publicar y cuándo."],
      ["Más clientes", "Atrae turistas y locales en tus horas bajas."],
      ["Promoción internacional", "Te mostramos en varios idiomas a clientes de toda Europa."],
    ],
  },
  en: {
    title: "List your business for free on Vengapass",
    description: "Apply to list your business on Vengapass. It is free, quick and without commitment. We review your application within 24–48 hours.",
    eyebrow: "For businesses",
    h1: "Promote your business at no cost",
    lead: "Fill in the form. Our team will review your application and activate your account.",
    points: [
      ["No fixed costs", "Registration and listing on the site are 100% free."],
      ["Full control", "You decide which deals to publish and when."],
      ["More customers", "Attract tourists and locals during your quiet hours."],
      ["International reach", "We show your business in several languages to customers across Europe."],
    ],
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/registro-de-vendedor">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].description, alternates: alternates(lang, "/registro-de-vendedor") };
}

export default async function VendorSignup({ params }: PageProps<"/[lang]/registro-de-vendedor">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const cats = allCategories(lang).map((c) => ({ slug: c.slug, name: c.name }));
  return (
    <section className="bg-grain">
      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{t.h1}</h1>
          <p className="mt-4 text-lg text-black/65">{t.lead}</p>
          <ul className="mt-8 space-y-4">
            {t.points.map(([h, d]) => (
              <li key={h} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-4" /></span>
                <span><b>{h}.</b> <span className="text-black/60">{d}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <VendorSignupForm categories={cats} />
      </div>
    </section>
  );
}
