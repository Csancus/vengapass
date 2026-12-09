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
  fr: {
    name: "Nom", email: "E-mail", phName: "Ex. : Marie Dupont", phEmail: "vous@email.com", phCity: "Ex. : Adeje", emailHint: "Pour modifier votre e-mail, écrivez-nous à info@vengapass.com.", city: "Commune",
    offers: "Je souhaite recevoir des offres par e-mail", save: "Enregistrer", saving: "Enregistrement…", del: "Supprimer mon compte",
    updated: "Profil mis à jour", deleted: "Demande de suppression envoyée. Nous vous répondrons dans un délai maximum d'un mois.",
    errName: "Indiquez votre nom (au moins 2 lettres).", errAuth: "Votre session a expiré. Veuillez vous reconnecter.", errFailed: "Impossible d'enregistrer. Veuillez réessayer.",
  },
  de: {
    name: "Name", email: "E-Mail", phName: "z. B. Anna Müller", phEmail: "sie@email.de", phCity: "z. B. Adeje", emailHint: "Um Ihre E-Mail-Adresse zu ändern, schreiben Sie uns an info@vengapass.com.", city: "Gemeinde",
    offers: "Ich möchte Angebote per E-Mail erhalten", save: "Änderungen speichern", saving: "Wird gespeichert…", del: "Mein Konto löschen",
    updated: "Profil aktualisiert", deleted: "Löschanfrage gesendet. Wir melden uns innerhalb von höchstens einem Monat.",
    errName: "Bitte geben Sie Ihren Namen ein (mindestens 2 Buchstaben).", errAuth: "Ihre Sitzung ist abgelaufen. Bitte melden Sie sich erneut an.", errFailed: "Speichern fehlgeschlagen. Bitte versuchen Sie es erneut.",
  },
  it: {
    name: "Nome", email: "Email", phName: "Es.: Giulia Rossi", phEmail: "tu@email.com", phCity: "Es.: Adeje", emailHint: "Per cambiare email scrivici a info@vengapass.com.", city: "Comune",
    offers: "Voglio ricevere offerte via email", save: "Salva modifiche", saving: "Salvataggio…", del: "Elimina il mio account",
    updated: "Profilo aggiornato", deleted: "Richiesta di cancellazione inviata. Ti risponderemo entro un mese al massimo.",
    errName: "Scrivi il tuo nome (almeno 2 lettere).", errAuth: "La sessione è scaduta. Accedi di nuovo.", errFailed: "Impossibile salvare. Riprova.",
  },
  ru: {
    name: "Имя", email: "Электронная почта", phName: "Например: Анна Иванова", phEmail: "vy@email.com", phCity: "Например: Адехе", emailHint: "Чтобы изменить адрес электронной почты, напишите нам на info@vengapass.com.", city: "Муниципалитет",
    offers: "Хочу получать предложения по электронной почте", save: "Сохранить изменения", saving: "Сохраняем…", del: "Удалить мой аккаунт",
    updated: "Профиль обновлён", deleted: "Запрос на удаление отправлен. Мы ответим вам не позднее чем через месяц.",
    errName: "Введите имя (не менее 2 букв).", errAuth: "Сессия истекла. Войдите снова.", errFailed: "Не удалось сохранить. Попробуйте ещё раз.",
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
