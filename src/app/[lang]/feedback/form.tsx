"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { clsx } from "clsx";
import { submitFeedback, type FormState } from "@/app/actions/partners";
import { useLang } from "@/components/lang";

const T = {
  es: {
    vendor: "Negocio", pick: "Elige el negocio", rating: "Tu valoración", comment: "Tu opinión", commentPh: "¿Qué te gustó? ¿Qué mejorarías?",
    order: "Número de pedido (opcional)", name: "Tu nombre", email: "Tu email (no se publica)",
    orderPh: "VP48213", namePh: "Ana García", emailPh: "ana@ejemplo.com", submit: "Enviar opinión", sending: "Enviando…",
    ok: "¡Gracias por tu opinión!", okP: "La revisamos y la publicamos en la ficha del negocio en unos días.",
    err: { vendor: "Elige el negocio.", rating: "Elige de 1 a 5 estrellas.", comment: "Escribe al menos 10 caracteres.", email: "Revisa tu nombre y tu email.", rate: "Demasiados envíos. Prueba más tarde." } as Record<string, string>,
    stars: (n: number) => `${n} de 5 estrellas`,
  },
  en: {
    vendor: "Business", pick: "Choose the business", rating: "Your rating", comment: "Your review", commentPh: "What did you like? What could be better?",
    order: "Order number (optional)", name: "Your name", email: "Your email (not published)",
    orderPh: "VP48213", namePh: "Jane Smith", emailPh: "jane@example.com", submit: "Send review", sending: "Sending…",
    ok: "Thanks for your review!", okP: "We check it and publish it on the business page within a few days.",
    err: { vendor: "Choose the business.", rating: "Choose 1 to 5 stars.", comment: "Write at least 10 characters.", email: "Check your name and email.", rate: "Too many reviews. Please try later." } as Record<string, string>,
    stars: (n: number) => `${n} out of 5 stars`,
  },
};

export function FeedbackForm({ vendors, vendor, orderId }: { vendors: { slug: string; name: string }[]; vendor?: string; orderId?: string }) {
  const { lang } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<FormState, FormData>(submitFeedback, { status: "idle" });
  const v = state.values ?? {};
  const [rating, setRating] = useState(Number(v.rating) || 0);
  if (state.status === "ok")
    return (
      <div className="card mt-8 p-10 text-center">
        <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">{t.ok}</h2>
        <p className="mt-2 text-black/60">{t.okP}</p>
      </div>
    );
  const err = state.status === "error" ? (state.field ?? state.message ?? "") : "";
  return (
    <form action={action} className="card mt-8 grid gap-4 p-6 sm:p-8">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="rating" value={rating || ""} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label className="label" htmlFor="fb-vendor">{t.vendor}</label>
        <select id="fb-vendor" name="vendor" className="input" required defaultValue={v.vendorSlug ?? vendor ?? ""}>
          <option value="" disabled>{t.pick}</option>
          {vendors.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
        </select>
        {err === "vendor" && <p className="mt-1 text-xs font-semibold text-red-600">{t.err.vendor}</p>}
      </div>
      <div>
        <span className="label">{t.rating}</span>
        <div className="flex gap-1" role="radiogroup" aria-label={t.rating}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={t.stars(n)} onClick={() => setRating(n)} className="p-0.5">
              <Star className={clsx("size-8", n <= rating ? "fill-amber-400 text-amber-400" : "text-black/20")} />
            </button>
          ))}
        </div>
        {err === "rating" && <p className="mt-1 text-xs font-semibold text-red-600">{t.err.rating}</p>}
      </div>
      <div>
        <label className="label" htmlFor="fb-comment">{t.comment}</label>
        <textarea id="fb-comment" name="comment" rows={4} required minLength={10} className="input" placeholder={t.commentPh} defaultValue={v.comment} />
        {err === "comment" && <p className="mt-1 text-xs font-semibold text-red-600">{t.err.comment}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="label" htmlFor="fb-order">{t.order}</label><input id="fb-order" name="orderId" className="input" placeholder={t.orderPh} defaultValue={v.orderId ?? orderId} /></div>
        <div><label className="label" htmlFor="fb-name">{t.name}</label><input id="fb-name" name="name" required className="input" placeholder={t.namePh} defaultValue={v.name} /></div>
        <div><label className="label" htmlFor="fb-email">{t.email}</label><input id="fb-email" name="email" type="email" required className="input" placeholder={t.emailPh} defaultValue={v.email} /></div>
      </div>
      {(err === "email" || err === "rate") && <p role="alert" className="text-sm font-semibold text-red-600">{t.err[err]}</p>}
      <button disabled={pending} className="btn-primary py-3.5 text-base">{pending ? t.sending : t.submit}</button>
    </form>
  );
}
