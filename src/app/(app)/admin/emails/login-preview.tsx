"use client";

import { useMemo, useState } from "react";
import { renderLoginEmail } from "@/lib/email/login-email";
import { LANGS, type Lang } from "@/lib/i18n/config";

const NAMES: Record<Lang, string> = { es: "Español", en: "English", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский" };

/** Live preview of the sign-in email (the exact HTML sent through Resend), per language. */
export function LoginPreview({ siteUrl }: { siteUrl: string }) {
  const [lang, setLang] = useState<Lang>("es");
  const [isNew, setIsNew] = useState(false);
  const mail = useMemo(() => renderLoginEmail({ lang, isNew, siteUrl, url: `${siteUrl}/auth/confirm?token_hash=EJEMPLO&type=magiclink` }), [lang, isNew, siteUrl]);
  return (
    <div data-testid="login-preview">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {LANGS.map((l) => (
          <button key={l} type="button" onClick={() => setLang(l)} className={`rounded-full px-3 py-1 text-xs font-semibold ${l === lang ? "bg-brand-600 text-white" : "bg-black/5 text-black/70 hover:bg-black/10"}`}>
            {NAMES[l]}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-xs text-black/60">
          <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} /> Cuenta nueva (bienvenida)
        </label>
      </div>
      <p className="mb-2 text-sm"><span className="text-black/50">Asunto:</span> <b>{mail.subject}</b></p>
      <iframe title="Vista previa del email de acceso" srcDoc={mail.html} className="h-[640px] w-full rounded-2xl border border-black/10 bg-white" sandbox="" />
    </div>
  );
}
