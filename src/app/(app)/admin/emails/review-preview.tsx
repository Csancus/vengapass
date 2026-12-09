"use client";

import { useMemo, useState } from "react";
import { renderReviewEmail } from "@/lib/email/review-email";
import { LANGS, type Lang } from "@/lib/i18n/config";

const NAMES: Record<Lang, string> = { es: "Español", en: "English", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский" };

/** Live preview of the review-request email (the exact HTML the daily cron sends), per language. */
export function ReviewPreview({ siteUrl, offerTitle, vendorName, image }: { siteUrl: string; offerTitle: string; vendorName: string; image?: string }) {
  const [lang, setLang] = useState<Lang>("es");
  const mail = useMemo(
    () =>
      renderReviewEmail({
        lang,
        siteUrl,
        name: "Ana García",
        offerTitle,
        vendorName,
        image,
        url: `${siteUrl}/feedback?bono=VP-EJEM-PLO1&e=0&t=EJEMPLO`,
        unsubUrl: `${siteUrl}/baja?e=ana%40ejemplo.com&t=EJEMPLO`,
      }),
    [lang, siteUrl, offerTitle, vendorName, image],
  );
  return (
    <div data-testid="review-preview">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {LANGS.map((l) => (
          <button key={l} type="button" onClick={() => setLang(l)} className={`rounded-full px-3 py-1 text-xs font-semibold ${l === lang ? "bg-brand-600 text-white" : "bg-black/5 text-black/70 hover:bg-black/10"}`}>
            {NAMES[l]}
          </button>
        ))}
      </div>
      <p className="mb-2 text-sm"><span className="text-black/50">Asunto:</span> <b data-testid="review-preview-subject">{mail.subject}</b></p>
      <iframe title="Vista previa del email de opinión" srcDoc={mail.html} className="h-[720px] w-full rounded-2xl border border-black/10 bg-white" sandbox="" />
    </div>
  );
}
