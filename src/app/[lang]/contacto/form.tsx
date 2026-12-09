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
