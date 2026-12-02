"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLang } from "@/components/lang";
import { categories as allCats } from "@/lib/data/catalog";

const T = {
  es: {
    sentTitle: "¡Solicitud enviada!",
    thanks: (n: string) => `Gracias, ${n}. Revisaremos los datos y te escribiremos en 24–48 horas para activar tu cuenta.`,
    demo: "Vista previa: la solicitud aparece en el panel de administración como ejemplo, pero no se guarda.",
    home: "Volver al inicio",
    title: "Solicitud de registro",
    firstName: "Nombre", lastName: "Apellidos", company: "Nombre de la empresa", email: "Correo electrónico", phone: "Teléfono de contacto",
    sector: "Sector de tu empresa", pick: "Selecciona un sector", address: "Dirección", city: "Municipio", zip: "Código postal",
    web: "Página web", instagram: "Instagram", igPh: "@tunegocio", description: "Descripción breve del negocio",
    accept1: "Acepto las ", terms: "condiciones generales", accept2: " y la ", privacy: "política de privacidad", accept3: ".",
    submit: "Solicitar alta",
  },
  en: {
    sentTitle: "Application sent!",
    thanks: (n: string) => `Thank you, ${n}. We will review your details and get back to you within 24–48 hours to activate your account.`,
    demo: "Preview: the application shows up in the admin panel as an example, but it is not saved.",
    home: "Back to home",
    title: "Registration request",
    firstName: "First name", lastName: "Last name", company: "Business name", email: "Email", phone: "Contact phone",
    sector: "Your business sector", pick: "Select a sector", address: "Address", city: "Town", zip: "Postcode",
    web: "Website", instagram: "Instagram", igPh: "@yourbusiness", description: "Short description of the business",
    accept1: "I accept the ", terms: "terms and conditions", accept2: " and the ", privacy: "privacy policy", accept3: ".",
    submit: "Apply to join",
  },
};

export function VendorSignupForm({ categories = allCats }: { categories?: { slug: string; name: string }[] }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [sent, setSent] = useState<string | null>(null);

  if (sent)
    return (
      <div className="card flex flex-col items-center justify-center p-10 text-center">
        <CheckCircle2 className="size-14 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">{t.sentTitle}</h2>
        <p className="mt-2 max-w-sm text-black/60">{t.thanks(sent)}</p>
        <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800">{t.demo}</p>
        <Link href={href("/")} className="btn-ghost mt-6">{t.home}</Link>
      </div>
    );

  return (
    <form
      className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setSent(String(fd.get("firstName") || ""));
      }}
    >
      <h2 className="text-xl font-bold sm:col-span-2">{t.title}</h2>
      <Field name="firstName" label={t.firstName} required />
      <Field name="lastName" label={t.lastName} required />
      <Field name="company" label={t.company} required className="sm:col-span-2" />
      <Field name="email" label={t.email} type="email" required />
      <Field name="phone" label={t.phone} type="tel" required />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="sector">{t.sector}</label>
        <select id="sector" name="sector" required className="input" defaultValue="">
          <option value="" disabled>{t.pick}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>
      <Field name="address" label={t.address} className="sm:col-span-2" />
      <Field name="city" label={t.city} required />
      <Field name="zip" label={t.zip} />
      <Field name="web" label={t.web} placeholder="https://" />
      <Field name="instagram" label={t.instagram} placeholder={t.igPh} />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="description">{t.description}</label>
        <textarea id="description" name="description" rows={3} className="input" />
      </div>
      <label className="flex items-start gap-2 text-xs text-black/60 sm:col-span-2">
        <input type="checkbox" required className="mt-0.5" /> {t.accept1}<Link href={href("/condiciones-generales")} className="underline">{t.terms}</Link>{t.accept2}<Link href={href("/politica-de-privacidad")} className="underline">{t.privacy}</Link>{t.accept3}
      </label>
      <button className="btn-primary py-3.5 text-base sm:col-span-2">{t.submit}</button>
    </form>
  );
}

function Field({ name, label, className, ...rest }: { name: string; label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="input" {...rest} />
    </div>
  );
}
