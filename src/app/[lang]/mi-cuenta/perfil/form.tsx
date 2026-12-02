"use client";

import { useLang } from "@/components/lang";
import { toast } from "@/components/toast";

const T = {
  es: {
    name: "Nombre", email: "Email", city: "Municipio", language: "Idioma",
    offers: "Quiero recibir ofertas por email", save: "Guardar cambios", del: "Eliminar mi cuenta",
    updated: "Perfil actualizado", deleted: "Solicitud de borrado enviada",
    demo: "Modo demo: el cambio no se guarda en la base de datos.",
  },
  en: {
    name: "Name", email: "Email", city: "Town", language: "Language",
    offers: "I want to receive deals by email", save: "Save changes", del: "Delete my account",
    updated: "Profile updated", deleted: "Deletion request sent",
    demo: "Demo mode: the change is not saved to the database.",
  },
};

export function ProfileForm({ name, email, city }: { name: string; email: string; city: string }) {
  const { lang } = useLang();
  const t = T[lang];
  const demo = (what: string) => toast(`${what} · ${t.demo}`, "info");
  return (
    <form
      className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        demo(t.updated);
      }}
    >
      <div><label className="label">{t.name}</label><input className="input" defaultValue={name} /></div>
      <div><label className="label">{t.email}</label><input className="input" type="email" defaultValue={email} /></div>
      <div><label className="label">{t.city}</label><input className="input" defaultValue={city} /></div>
      <div>
        <label className="label">{t.language}</label>
        <select className="input" defaultValue={lang}><option value="es">Español</option><option value="en">English</option><option value="de">Deutsch</option></select>
      </div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" defaultChecked className="accent-brand-600" /> {t.offers}</label>
      <div className="flex gap-3 sm:col-span-2">
        <button className="btn-primary">{t.save}</button>
        <button type="button" onClick={() => demo(t.deleted)} className="btn-ghost text-red-600">{t.del}</button>
      </div>
    </form>
  );
}
