"use client";

import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { useLang } from "@/components/lang";

const T = {
  es: {
    kind: "¿Quién eres?",
    kinds: { cliente: "Cliente o comprador", negocio: "Negocio interesado", otro: "Otro" },
    name: "Nombre",
    namePh: "Ana García",
    email: "Email",
    emailPh: "ana@ejemplo.com",
    phone: "Teléfono (opcional)",
    phonePh: "+34 600 123 456",
    message: "Mensaje",
    messagePh: "Cuéntanos en qué te podemos ayudar. Si es sobre un pedido, añade el número.",
    privacy: "Usaremos tus datos solo para responderte. Más información en la",
    privacyLink: "política de privacidad",
    send: "Enviar mensaje",
    sending: "Enviando…",
    okH: "Mensaje enviado",
    okP: "Gracias. Te respondemos por email lo antes posible, normalmente en un día laborable.",
    demo: "Vista previa: el mensaje no se guarda hasta conectar la base de datos.",
    invalid: "Revisa los campos: nombre, un email válido y un mensaje de al menos 10 caracteres.",
    failed: "No hemos podido enviar el mensaje. Inténtalo más tarde o escríbenos por email.",
  },
  en: {
    kind: "Who are you?",
    kinds: { cliente: "Customer or buyer", negocio: "Interested business", otro: "Other" },
    name: "Name",
    namePh: "Jane Smith",
    email: "Email",
    emailPh: "jane@example.com",
    phone: "Phone (optional)",
    phonePh: "+44 7700 900123",
    message: "Message",
    messagePh: "Tell us how we can help. If it is about an order, add the order number.",
    privacy: "We only use your details to reply to you. More in our",
    privacyLink: "privacy policy",
    send: "Send message",
    sending: "Sending…",
    okH: "Message sent",
    okP: "Thanks. We will reply by email as soon as possible, usually within one working day.",
    demo: "Preview: the message is not stored until the database is connected.",
    invalid: "Check the fields: name, a valid email and a message of at least 10 characters.",
    failed: "We could not send your message. Try again later or email us.",
  },
  fr: {
    kind: "Vous êtes…",
    kinds: { cliente: "Client ou acheteur", negocio: "Établissement intéressé", otro: "Autre" },
    name: "Nom",
    namePh: "Marie Dupont",
    email: "E-mail",
    emailPh: "marie@exemple.fr",
    phone: "Téléphone (facultatif)",
    phonePh: "+33 6 12 34 56 78",
    message: "Message",
    messagePh: "Dites-nous comment nous pouvons vous aider. S’il s’agit d’une commande, indiquez le numéro de commande.",
    privacy: "Nous utilisons vos données uniquement pour vous répondre. Plus d’informations dans notre",
    privacyLink: "politique de confidentialité",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    okH: "Message envoyé",
    okP: "Merci. Nous vous répondrons par e-mail dès que possible, généralement sous un jour ouvré.",
    demo: "Aperçu : le message n’est pas enregistré tant que la base de données n’est pas connectée.",
    invalid: "Vérifiez les champs : nom, adresse e-mail valide et message d’au moins 10 caractères.",
    failed: "Nous n’avons pas pu envoyer votre message. Réessayez plus tard ou écrivez-nous par e-mail.",
  },
  de: {
    kind: "Wer sind Sie?",
    kinds: { cliente: "Kunde oder Käufer", negocio: "Interessierter Betrieb", otro: "Sonstiges" },
    name: "Name",
    namePh: "Anna Schmidt",
    email: "E-Mail",
    emailPh: "anna@beispiel.de",
    phone: "Telefon (optional)",
    phonePh: "+49 151 23456789",
    message: "Nachricht",
    messagePh: "Wie können wir Ihnen helfen? Geht es um eine Bestellung, geben Sie bitte die Bestellnummer an.",
    privacy: "Wir verwenden Ihre Daten nur, um Ihnen zu antworten. Mehr dazu in unserer",
    privacyLink: "Datenschutzerklärung",
    send: "Nachricht senden",
    sending: "Wird gesendet…",
    okH: "Nachricht gesendet",
    okP: "Vielen Dank. Wir antworten Ihnen so bald wie möglich per E-Mail, in der Regel innerhalb eines Werktags.",
    demo: "Vorschau: Die Nachricht wird erst gespeichert, wenn die Datenbank verbunden ist.",
    invalid: "Bitte prüfen Sie die Felder: Name, eine gültige E-Mail-Adresse und eine Nachricht mit mindestens 10 Zeichen.",
    failed: "Ihre Nachricht konnte nicht gesendet werden. Versuchen Sie es später erneut oder schreiben Sie uns eine E-Mail.",
  },
  it: {
    kind: "Chi sei?",
    kinds: { cliente: "Cliente o acquirente", negocio: "Attività interessata", otro: "Altro" },
    name: "Nome",
    namePh: "Giulia Rossi",
    email: "Email",
    emailPh: "giulia@esempio.it",
    phone: "Telefono (facoltativo)",
    phonePh: "+39 312 345 6789",
    message: "Messaggio",
    messagePh: "Raccontaci come possiamo aiutarti. Se riguarda un ordine, indica il numero d'ordine.",
    privacy: "Useremo i tuoi dati solo per risponderti. Maggiori informazioni nella",
    privacyLink: "informativa sulla privacy",
    send: "Invia messaggio",
    sending: "Invio in corso…",
    okH: "Messaggio inviato",
    okP: "Grazie. Ti risponderemo via email il prima possibile, di solito entro un giorno lavorativo.",
    demo: "Anteprima: il messaggio non viene salvato finché il database non è collegato.",
    invalid: "Controlla i campi: nome, un'email valida e un messaggio di almeno 10 caratteri.",
    failed: "Non siamo riusciti a inviare il messaggio. Riprova più tardi o scrivici via email.",
  },
  ru: {
    kind: "Кто вы?",
    kinds: { cliente: "Клиент или покупатель", negocio: "Заведение", otro: "Другое" },
    name: "Имя",
    namePh: "Анна Иванова",
    email: "Эл. почта",
    emailPh: "anna@primer.ru",
    phone: "Телефон (необязательно)",
    phonePh: "+7 912 345-67-89",
    message: "Сообщение",
    messagePh: "Расскажите, чем мы можем помочь. Если вопрос касается заказа, укажите номер заказа.",
    privacy: "Мы используем ваши данные только для ответа. Подробнее — в",
    privacyLink: "политике конфиденциальности",
    send: "Отправить сообщение",
    sending: "Отправка…",
    okH: "Сообщение отправлено",
    okP: "Спасибо! Мы ответим по электронной почте как можно скорее, обычно в течение одного рабочего дня.",
    demo: "Предпросмотр: сообщение не сохраняется, пока не подключена база данных.",
    invalid: "Проверьте поля: имя, корректный адрес эл. почты и сообщение не короче 10 символов.",
    failed: "Не удалось отправить сообщение. Попробуйте позже или напишите нам на эл. почту.",
  },
};

export function ContactForm({ defaultKind }: { defaultKind?: string }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const v = state.values ?? {};

  if (state.status === "ok")
    return (
      <div className="rounded-3xl bg-emerald-50 p-8 text-emerald-900" role="status">
        <CheckCircle2 className="size-8" />
        <p className="mt-3 font-display text-xl font-bold">{t.okH}</p>
        <p className="mt-1">{t.okP}</p>
        {state.demo && <p className="mt-3 text-sm opacity-75">{t.demo}</p>}
      </div>
    );

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="lang" value={lang} />
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <fieldset>
        <legend className="label">{t.kind}</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(t.kinds) as (keyof typeof t.kinds)[]).map((k) => (
            <label key={k} className="chip cursor-pointer bg-white py-2 text-sm ring-1 ring-black/10 has-[:checked]:bg-brand-600 has-[:checked]:text-white has-[:checked]:ring-brand-600">
              <input type="radio" name="kind" value={k} defaultChecked={(v.kind ?? defaultKind ?? "cliente") === k} className="sr-only" />
              {t.kinds[k]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="c-name">{t.name}</label>
          <input id="c-name" name="name" required minLength={2} className="input" autoComplete="name" placeholder={t.namePh} defaultValue={v.name} />
        </div>
        <div>
          <label className="label" htmlFor="c-email">{t.email}</label>
          <input id="c-email" name="email" type="email" required className="input" autoComplete="email" placeholder={t.emailPh} defaultValue={v.email} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="c-phone">{t.phone}</label>
        <input id="c-phone" name="phone" type="tel" className="input" autoComplete="tel" placeholder={t.phonePh} defaultValue={v.phone} />
      </div>
      <div>
        <label className="label" htmlFor="c-msg">{t.message}</label>
        <textarea id="c-msg" name="message" required minLength={10} rows={6} className="input" placeholder={t.messagePh} defaultValue={v.message} />
      </div>
      {state.status === "error" && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {state.code === "invalid" ? t.invalid : t.failed}
        </p>
      )}
      <p className="text-xs text-black/55">
        {t.privacy}{" "}
        <Link href={href("/politica-de-privacidad")} className="font-semibold text-brand-600 underline underline-offset-2">
          {t.privacyLink}
        </Link>
        .
      </p>
      <button disabled={pending} className="btn-primary w-full py-3 sm:w-auto sm:px-8">
        {pending ? t.sending : t.send}
      </button>
    </form>
  );
}
