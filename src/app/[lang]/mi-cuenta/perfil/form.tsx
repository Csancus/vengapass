"use client";

import { useActionState, useEffect, useTransition } from "react";
import { requestAccountDeletion, saveProfile, type ProfileState } from "@/app/actions/account";
import { useLang } from "@/components/lang";
import { toast } from "@/components/toast";

const T = {
  es: {
    name: "Nombre", email: "Email", phName: "Ej.: Lucía García", phEmail: "tu@email.com", phCity: "Ej.: Adeje", emailHint: "Para cambiar el email escríbenos a info@vengapass.com.", city: "Municipio",
    offers: "Quiero recibir ofertas por email", save: "Guardar cambios", saving: "Guardando…", del: "Eliminar mi cuenta",
    updated: "Perfil actualizado", deleted: "Solicitud de borrado enviada. Te escribiremos en un plazo máximo de un mes.",
    errName: "Escribe tu nombre (mínimo 2 letras).", errAuth: "Tu sesión ha caducado. Vuelve a entrar.", errFailed: "No se pudo guardar. Inténtalo de nuevo.",
  },
  en: {
    name: "Name", email: "Email", phName: "E.g. Emma Smith", phEmail: "you@email.com", phCity: "E.g. Adeje", emailHint: "To change your email, write to info@vengapass.com.", city: "Town",
    offers: "I want to receive deals by email", save: "Save changes", saving: "Saving…", del: "Delete my account",
    updated: "Profile updated", deleted: "Deletion request sent. We will reply within one month.",
    errName: "Please enter your name (at least 2 letters).", errAuth: "Your session has expired. Please log in again.", errFailed: "Could not save. Please try again.",
  },
};

export function ProfileForm({ name, email, city, marketing }: { name: string; email: string; city: string; marketing: boolean }) {
  const { lang } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<ProfileState, FormData>(saveProfile, { status: "idle" });
  const [deleting, startDelete] = useTransition();
  useEffect(() => {
    if (state.status === "ok") toast(t.updated);
  }, [state, t]);
  const err = state.status === "error" ? (state.code === "name" ? t.errName : state.code === "auth" ? t.errAuth : t.errFailed) : null;
  return (
    <form action={action} className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
      <div><label className="label" htmlFor="pf-name">{t.name}</label><input id="pf-name" name="name" required maxLength={80} className="input" defaultValue={name} placeholder={t.phName} /></div>
      <div>
        <label className="label" htmlFor="pf-email">{t.email}</label>
        <input id="pf-email" className="input bg-mist" type="email" defaultValue={email} readOnly placeholder={t.phEmail} />
        <p className="mt-1 text-xs text-black/40">{t.emailHint}</p>
      </div>
      <div><label className="label" htmlFor="pf-city">{t.city}</label><input id="pf-city" name="city" maxLength={80} className="input" defaultValue={city} placeholder={t.phCity} /></div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" name="marketing" defaultChecked={marketing} className="accent-brand-600" /> {t.offers}</label>
      {err && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 sm:col-span-2">{err}</p>}
      <div className="flex gap-3 sm:col-span-2">
        <button disabled={pending} className="btn-primary">{pending ? t.saving : t.save}</button>
        <button
          type="button"
          disabled={deleting}
          onClick={() => startDelete(async () => {
            const r = await requestAccountDeletion();
            toast(r.status === "ok" ? t.deleted : t.errAuth, r.status === "ok" ? "ok" : "info");
          })}
          className="btn-ghost text-red-600"
        >
          {t.del}
        </button>
      </div>
    </form>
  );
}
