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
  fr: {
    sentTitle: "Demande envoyée !",
    thanks: (n: string) => `Merci, ${n}. Nous allons vérifier vos informations et vous écrirons sous 24 à 48 heures pour activer votre compte.`,
    demo: "Aperçu : la demande apparaît dans le panneau d'administration à titre d'exemple, mais elle n'est pas enregistrée.",
    home: "Retour à l'accueil",
    title: "Demande d'inscription",
    firstName: "Prénom", lastName: "Nom", company: "Nom de l'établissement", email: "E-mail", phone: "Téléphone de contact",
    sector: "Secteur d'activité", pick: "Choisissez un secteur", address: "Adresse", city: "Commune", state: "Province", zip: "Code postal", facebook: "Facebook", fbPh: "URL de votre page Facebook",
    invalid: "Vérifiez les champs obligatoires : nom, établissement, e-mail, téléphone, secteur, commune et une description d'au moins 10 caractères.", rate: "Trop de tentatives. Veuillez réessayer un peu plus tard.", sending: "Envoi…",
    web: "Site web", instagram: "Instagram", igPh: "@votreetablissement", description: "Brève description de l'établissement",
    firstNamePh: "Marie", lastNamePh: "Dupont", companyPh: "Restaurante El Guanche", emailPh: "info@votreetablissement.fr", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "Ce que vous proposez, où vous êtes et ce qui vous rend unique…",
    accept1: "J'accepte les ", terms: "conditions générales", accept2: " et la ", privacy: "politique de confidentialité", accept3: ".",
    submit: "Demander l'inscription",
  },
  de: {
    sentTitle: "Anfrage gesendet!",
    thanks: (n: string) => `Vielen Dank, ${n}. Wir prüfen Ihre Angaben und melden uns innerhalb von 24–48 Stunden, um Ihr Konto freizuschalten.`,
    demo: "Vorschau: Die Anfrage erscheint als Beispiel im Admin-Bereich, wird aber nicht gespeichert.",
    home: "Zur Startseite",
    title: "Registrierungsanfrage",
    firstName: "Vorname", lastName: "Nachname", company: "Name des Betriebs", email: "E-Mail", phone: "Telefon",
    sector: "Branche Ihres Betriebs", pick: "Branche auswählen", address: "Adresse", city: "Gemeinde", state: "Provinz", zip: "Postleitzahl", facebook: "Facebook", fbPh: "URL Ihrer Facebook-Seite",
    invalid: "Bitte prüfen Sie die Pflichtfelder: Name, Betrieb, E-Mail, Telefon, Branche, Gemeinde und eine Beschreibung mit mindestens 10 Zeichen.", rate: "Zu viele Versuche. Bitte versuchen Sie es später erneut.", sending: "Wird gesendet…",
    web: "Website", instagram: "Instagram", igPh: "@ihrbetrieb", description: "Kurze Beschreibung des Betriebs",
    firstNamePh: "Anna", lastNamePh: "Müller", companyPh: "Restaurante El Guanche", emailPh: "info@ihrbetrieb.de", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "Was Sie anbieten, wo Sie sind und was Sie besonders macht…",
    accept1: "Ich akzeptiere die ", terms: "Allgemeinen Geschäftsbedingungen", accept2: " und die ", privacy: "Datenschutzerklärung", accept3: ".",
    submit: "Registrierung anfragen",
  },
  it: {
    sentTitle: "Richiesta inviata!",
    thanks: (n: string) => `Grazie, ${n}. Controlleremo i tuoi dati e ti scriveremo entro 24–48 ore per attivare il tuo account.`,
    demo: "Anteprima: la richiesta compare nel pannello di amministrazione come esempio, ma non viene salvata.",
    home: "Torna alla home",
    title: "Richiesta di registrazione",
    firstName: "Nome", lastName: "Cognome", company: "Nome dell'attività", email: "Email", phone: "Telefono di contatto",
    sector: "Settore della tua attività", pick: "Seleziona un settore", address: "Indirizzo", city: "Comune", state: "Provincia", zip: "CAP", facebook: "Facebook", fbPh: "URL della tua pagina Facebook",
    invalid: "Controlla i campi obbligatori: nome, attività, email, telefono, settore, comune e una descrizione di almeno 10 caratteri.", rate: "Troppi tentativi. Riprova tra un po'.", sending: "Invio in corso…",
    web: "Sito web", instagram: "Instagram", igPh: "@latuaattivita", description: "Breve descrizione dell'attività",
    firstNamePh: "Giulia", lastNamePh: "Rossi", companyPh: "Restaurante El Guanche", emailPh: "info@latuaattivita.it", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "Cosa offri, dove ti trovi e cosa ti rende speciale…",
    accept1: "Accetto le ", terms: "condizioni generali", accept2: " e l'", privacy: "informativa sulla privacy", accept3: ".",
    submit: "Richiedi l'iscrizione",
  },
  ru: {
    sentTitle: "Заявка отправлена!",
    thanks: (n: string) => `Спасибо, ${n}! Мы проверим данные и напишем вам в течение 24–48 часов, чтобы активировать аккаунт.`,
    demo: "Предпросмотр: заявка появляется в панели администратора как пример, но не сохраняется.",
    home: "На главную",
    title: "Заявка на регистрацию",
    firstName: "Имя", lastName: "Фамилия", company: "Название заведения", email: "Электронная почта", phone: "Контактный телефон",
    sector: "Сфера деятельности", pick: "Выберите сферу", address: "Адрес", city: "Муниципалитет", state: "Провинция", zip: "Почтовый индекс", facebook: "Facebook", fbPh: "Ссылка на вашу страницу в Facebook",
    invalid: "Проверьте обязательные поля: имя, заведение, e-mail, телефон, сфера, муниципалитет и описание не короче 10 символов.", rate: "Слишком много попыток. Попробуйте ещё раз чуть позже.", sending: "Отправка…",
    web: "Сайт", instagram: "Instagram", igPh: "@vashe_zavedenie", description: "Краткое описание заведения",
    firstNamePh: "Анна", lastNamePh: "Иванова", companyPh: "Restaurante El Guanche", emailPh: "info@vashe-zavedenie.com", phonePh: "+34 600 123 456",
    addressPh: "Calle La Marina, 12", cityPh: "Puerto de la Cruz", statePh: "Santa Cruz de Tenerife", zipPh: "38400",
    descriptionPh: "Что вы предлагаете, где находитесь и чем вы выделяетесь…",
    accept1: "Я принимаю ", terms: "общие условия", accept2: " и ", privacy: "политику конфиденциальности", accept3: ".",
    submit: "Подать заявку",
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
