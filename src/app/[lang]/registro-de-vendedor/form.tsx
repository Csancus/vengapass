"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { submitApplication, type FormState } from "@/app/actions/partners";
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
    sector: "Sector de tu empresa", pick: "Selecciona un sector", address: "Dirección", city: "Municipio", state: "Provincia", zip: "Código postal", facebook: "Facebook", fbPh: "URL de tu página de Facebook",
    invalid: "Revisa los campos obligatorios: nombre, empresa, email, teléfono, sector, municipio y una descripción de al menos 10 caracteres.", rate: "Demasiados intentos. Prueba de nuevo en un rato.", sending: "Enviando…",
    web: "Página web", instagram: "Instagram", igPh: "@tunegocio", description: "Descripción breve del negocio",
    firstNamePh: "Ana", lastNamePh: "García Pérez", companyPh: "Restaurante El Guanche", emailPh: "info@tunegocio.es", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "Qué ofreces, dónde estás y qué te hace especial…",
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
    sector: "Your business sector", pick: "Select a sector", address: "Address", city: "Town", state: "Province", zip: "Postcode", facebook: "Facebook", fbPh: "Your Facebook page URL",
    invalid: "Check the required fields: name, business, email, phone, sector, town and a description of at least 10 characters.", rate: "Too many attempts. Please try again later.", sending: "Sending…",
    web: "Website", instagram: "Instagram", igPh: "@yourbusiness", description: "Short description of the business",
    firstNamePh: "Jane", lastNamePh: "Smith", companyPh: "El Guanche Restaurant", emailPh: "info@yourbusiness.com", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "What you offer, where you are and what makes you special…",
    accept1: "I accept the ", terms: "terms and conditions", accept2: " and the ", privacy: "privacy policy", accept3: ".",
    submit: "Apply to join",
  },
};

export function VendorSignupForm({ categories = allCats }: { categories?: { slug: string; name: string }[] }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const router = useRouter();
  const [state, action, pending] = useActionState<FormState, FormData>(submitApplication, { status: "idle" });
  useEffect(() => {
    if (state.status === "ok") router.push(href("/registro-enviado"));
  }, [state.status, router, href]);
  const v = state.values ?? {};

  return (
    <form action={action} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <h2 className="text-xl font-bold sm:col-span-2">{t.title}</h2>
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="country" value="España" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field name="firstName" label={t.firstName} placeholder={t.firstNamePh} required defaultValue={v.firstName} />
      <Field name="lastName" label={t.lastName} placeholder={t.lastNamePh} required defaultValue={v.lastName} />
      <Field name="company" label={t.company} placeholder={t.companyPh} required className="sm:col-span-2" defaultValue={v.company} />
      <Field name="email" label={t.email} type="email" placeholder={t.emailPh} required defaultValue={v.email} />
      <Field name="phone" label={t.phone} type="tel" placeholder={t.phonePh} required defaultValue={v.phone} />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="sector">{t.sector}</label>
        <select id="sector" name="sector" required className="input" defaultValue={v.sector ?? ""}>
          <option value="" disabled>{t.pick}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>
      <Field name="address" label={t.address} placeholder={t.addressPh} className="sm:col-span-2" defaultValue={v.address} />
      <Field name="city" label={t.city} placeholder={t.cityPh} required defaultValue={v.city} />
      <Field name="state" label={t.state} placeholder={t.statePh} defaultValue={v.state ?? "Santa Cruz de Tenerife"} />
      <Field name="zip" label={t.zip} placeholder={t.zipPh} defaultValue={v.zip} />
      <Field name="web" label={t.web} placeholder="https://" defaultValue={v.web} />
      <Field name="instagram" label={t.instagram} placeholder={t.igPh} defaultValue={v.instagram} />
      <Field name="facebook" label={t.facebook} placeholder={t.fbPh} defaultValue={v.facebook} />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="description">{t.description}</label>
        <textarea id="description" name="description" rows={3} required minLength={10} className="input" placeholder={t.descriptionPh} defaultValue={v.description} />
      </div>
      <label className="flex items-start gap-2 text-xs text-black/60 sm:col-span-2">
        <input type="checkbox" required className="mt-0.5" /> {t.accept1}<Link href={href("/condiciones-generales")} className="underline">{t.terms}</Link>{t.accept2}<Link href={href("/politica-de-privacidad")} className="underline">{t.privacy}</Link>{t.accept3}
      </label>
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 sm:col-span-2">{state.message === "rate" ? t.rate : t.invalid}</p>}
      <button disabled={pending} className="btn-primary py-3.5 text-base sm:col-span-2">{pending ? t.sending : t.submit}</button>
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
