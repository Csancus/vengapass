"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { categories } from "@/lib/data/catalog";

export function VendorSignupForm() {
  const [sent, setSent] = useState<string | null>(null);

  if (sent)
    return (
      <div className="card flex flex-col items-center justify-center p-10 text-center">
        <CheckCircle2 className="size-14 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">¡Solicitud enviada!</h2>
        <p className="mt-2 max-w-sm text-black/60">
          Gracias, {sent}. Revisaremos los datos y te escribiremos en 24–48 horas para activar tu cuenta.
        </p>
        <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800">Vista previa: la solicitud aparece en el panel de administración como ejemplo, pero no se guarda.</p>
        <Link href="/" className="btn-ghost mt-6">Volver al inicio</Link>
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
      <h2 className="text-xl font-bold sm:col-span-2">Solicitud de registro</h2>
      <Field name="firstName" label="Nombre" required />
      <Field name="lastName" label="Apellidos" required />
      <Field name="company" label="Nombre de la empresa" required className="sm:col-span-2" />
      <Field name="email" label="Correo electrónico" type="email" required />
      <Field name="phone" label="Teléfono de contacto" type="tel" required />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="sector">Sector de tu empresa</label>
        <select id="sector" name="sector" required className="input" defaultValue="">
          <option value="" disabled>Selecciona un sector</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>
      <Field name="address" label="Dirección" className="sm:col-span-2" />
      <Field name="city" label="Municipio" required />
      <Field name="zip" label="Código postal" />
      <Field name="web" label="Página web" placeholder="https://" />
      <Field name="instagram" label="Instagram" placeholder="@tunegocio" />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="description">Descripción breve del negocio</label>
        <textarea id="description" name="description" rows={3} className="input" />
      </div>
      <label className="flex items-start gap-2 text-xs text-black/60 sm:col-span-2">
        <input type="checkbox" required className="mt-0.5" /> Acepto las <Link href="/condiciones-generales" className="underline">condiciones generales</Link> y la <Link href="/aviso-legal" className="underline">política de privacidad</Link>.
      </label>
      <button className="btn-primary py-3.5 text-base sm:col-span-2">Solicitar alta</button>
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
