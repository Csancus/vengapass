"use client";

import { useActionState } from "react";
import { MailCheck } from "lucide-react";
import Link from "next/link";
import { sendLoginLink, type LoginState } from "@/app/actions/auth";
import { useLang } from "@/components/lang";

const T = {
  es: {
    email: "Tu email",
    emailPh: "ana@ejemplo.com",
    send: "Enviarme el enlace",
    sending: "Enviando…",
    hint: "Sin contraseña: te enviamos un enlace para entrar. Si es tu primera vez, la cuenta se crea sola.",
    sentH: "Revisa tu correo",
    sentP: (e: string) => `Te hemos enviado un enlace de acceso a ${e}. Ábrelo en este u otro dispositivo; caduca en 1 hora.`,
    other: "Usar otro email",
    invalid: "Escribe un email válido.",
    rate: "Has pedido varios enlaces seguidos. Espera un minuto y vuelve a intentarlo.",
    failed: "No hemos podido enviar el enlace. Inténtalo de nuevo en unos minutos.",
    demoUnknown: "En la vista previa solo funcionan los emails de las cuentas demo (a la derecha). Con la base de datos conectada, cualquier email recibirá su enlace.",
    linkError: "El enlace ha caducado o ya se usó. Pide uno nuevo.",
    business: "¿Tienes un negocio?",
    register: "Regístralo gratis",
  },
  en: {
    email: "Your email",
    emailPh: "jane@example.com",
    send: "Email me a login link",
    sending: "Sending…",
    hint: "No password: we email you a link to log in. If it is your first time, your account is created automatically.",
    sentH: "Check your inbox",
    sentP: (e: string) => `We have sent a login link to ${e}. Open it on this or any other device; it expires in 1 hour.`,
    other: "Use another email",
    invalid: "Enter a valid email address.",
    rate: "You have requested several links in a row. Wait a minute and try again.",
    failed: "We could not send the link. Please try again in a few minutes.",
    demoUnknown: "In the preview only the demo account emails work (on the right). Once the database is connected, any email will get its link.",
    linkError: "That link has expired or was already used. Request a new one.",
    business: "Own a business?",
    register: "List it for free",
  },
};

export function LoginForm({ next, linkError }: { next: string; linkError?: boolean }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<LoginState, FormData>(sendLoginLink, { status: "idle" });

  if (state.status === "sent")
    return (
      <div className="mt-6 rounded-3xl bg-emerald-50 p-6 text-emerald-900" role="status">
        <MailCheck className="size-8" />
        <p className="mt-3 font-display text-lg font-bold">{t.sentH}</p>
        <p className="mt-1 text-sm">{t.sentP(state.email ?? "")}</p>
        <button type="button" onClick={() => location.reload()} className="mt-4 text-sm font-semibold underline underline-offset-2">
          {t.other}
        </button>
      </div>
    );

  const errors = { invalid: t.invalid, rate: t.rate, failed: t.failed, "demo-unknown": t.demoUnknown };
  const err = state.status === "error" ? errors[state.code ?? "failed"] : linkError ? t.linkError : null;
  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="lang" value={lang} />
      <div>
        <label className="label" htmlFor="email">{t.email}</label>
        <input id="email" name="email" type="email" required className="input" autoComplete="email" placeholder={t.emailPh} defaultValue={state.email} />
      </div>
      {err && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {err}
        </p>
      )}
      <button disabled={pending} className="btn-primary w-full py-3">
        {pending ? t.sending : t.send}
      </button>
      <p className="text-xs text-black/55">{t.hint}</p>
      <p className="text-xs">
        {t.business}{" "}
        <Link href={href("/registro-de-vendedor")} className="font-semibold text-brand-600">
          {t.register}
        </Link>
      </p>
    </form>
  );
}
