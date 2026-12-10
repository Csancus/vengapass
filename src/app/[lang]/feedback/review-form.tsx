"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Star, TriangleAlert } from "lucide-react";
import { clsx } from "clsx";
import { submitVoucherReview } from "@/app/actions/reviews";
import type { FormState } from "@/app/actions/partners";
import { useLang } from "@/components/lang";
import { lp } from "@/lib/i18n/paths";
import type { Lang } from "@/lib/i18n/config";

type Copy = {
  rating: string; comment: string; commentPh: string; note: string; submit: string; sending: string; ok: string; okP: string;
  ratingErr: string; stars: (n: number) => string; back: string; general: string;
  states: Record<"invalid" | "expired" | "reviewed" | "unavailable", [string, string]>;
};

const T: Record<Lang, Copy> = {
  es: {
    rating: "Tu valoración", comment: "Cuéntanos más (opcional)", commentPh: "¿Qué te gustó? ¿Qué mejorarías?",
    note: "Publicamos tu valoración con tu nombre de pila. Tu email no se muestra nunca.", submit: "Enviar opinión", sending: "Enviando…",
    ok: "¡Gracias por tu opinión!", okP: "Ya cuenta en la valoración de la oferta y ayuda a otros viajeros a elegir.",
    ratingErr: "Elige de 1 a 5 estrellas.", stars: (n) => `${n} de 5 estrellas`, back: "Ver más planes en Tenerife", general: "Ir al formulario de opiniones",
    states: {
      invalid: ["Este enlace no es válido", "Comprueba que has abierto el enlace completo del email. Si sigue sin funcionar, responde a ese email y te ayudamos."],
      expired: ["Este enlace ha caducado", "Los enlaces para opinar sirven durante 60 días. Si aún quieres contarnos qué tal fue, puedes usar el formulario general de opiniones."],
      reviewed: ["Ya has dejado tu opinión", "Solo se puede opinar una vez por bono. ¡Gracias por contárnoslo!"],
      unavailable: ["Ahora no podemos guardar tu opinión", "Ha habido un problema por nuestra parte. Vuelve a intentarlo en un rato con el mismo enlace."],
    },
  },
  en: {
    rating: "Your rating", comment: "Tell us more (optional)", commentPh: "What did you like? What could be better?",
    note: "We publish your rating with your first name. Your email is never shown.", submit: "Send review", sending: "Sending…",
    ok: "Thanks for your review!", okP: "It already counts towards the offer’s rating and helps other travellers choose.",
    ratingErr: "Choose 1 to 5 stars.", stars: (n) => `${n} out of 5 stars`, back: "See more things to do in Tenerife", general: "Go to the review form",
    states: {
      invalid: ["This link isn’t valid", "Make sure you opened the full link from the email. If it still doesn’t work, reply to that email and we’ll help."],
      expired: ["This link has expired", "Review links work for 60 days. If you’d still like to tell us how it went, you can use our general review form."],
      reviewed: ["You’ve already left your review", "Each voucher can be reviewed once. Thanks for sharing!"],
      unavailable: ["We can’t save your review right now", "Something went wrong on our side. Please try again later with the same link."],
    },
  },
  fr: {
    rating: "Votre note", comment: "Dites-nous en plus (facultatif)", commentPh: "Qu’avez-vous aimé ? Que pourrait-on améliorer ?",
    note: "Nous publions votre note avec votre prénom. Votre e-mail n’est jamais affiché.", submit: "Envoyer mon avis", sending: "Envoi…",
    ok: "Merci pour votre avis !", okP: "Il compte déjà dans la note de l’offre et aide d’autres voyageurs à choisir.",
    ratingErr: "Attribuez entre 1 et 5 étoiles.", stars: (n) => `${n} étoile${n > 1 ? "s" : ""} sur 5`, back: "Voir d’autres activités à Tenerife", general: "Accéder au formulaire d’avis",
    states: {
      invalid: ["Ce lien n’est pas valide", "Vérifiez que vous avez ouvert le lien complet de l’e-mail. Si cela ne fonctionne toujours pas, répondez à cet e-mail et nous vous aiderons."],
      expired: ["Ce lien a expiré", "Les liens pour donner son avis sont valables 60 jours. Si vous souhaitez tout de même nous raconter votre expérience, utilisez notre formulaire d’avis."],
      reviewed: ["Vous avez déjà donné votre avis", "Chaque bon ne peut être noté qu’une fois. Merci pour votre retour !"],
      unavailable: ["Impossible d’enregistrer votre avis pour le moment", "Un problème est survenu de notre côté. Réessayez un peu plus tard avec le même lien."],
    },
  },
  de: {
    rating: "Deine Bewertung", comment: "Erzähl uns mehr (optional)", commentPh: "Was hat dir gefallen? Was könnte besser sein?",
    note: "Wir veröffentlichen deine Bewertung mit deinem Vornamen. Deine E-Mail-Adresse wird nie angezeigt.", submit: "Bewertung senden", sending: "Wird gesendet…",
    ok: "Vielen Dank für deine Bewertung!", okP: "Sie zählt schon für die Bewertung des Angebots und hilft anderen Reisenden bei der Wahl.",
    ratingErr: "Bitte vergib 1 bis 5 Sterne.", stars: (n) => `${n} von 5 Sternen`, back: "Weitere Erlebnisse auf Teneriffa", general: "Zum Bewertungsformular",
    states: {
      invalid: ["Dieser Link ist ungültig", "Prüf bitte, ob du den vollständigen Link aus der E-Mail geöffnet hast. Klappt es immer noch nicht, antworte einfach auf die E-Mail und wir helfen dir."],
      expired: ["Dieser Link ist abgelaufen", "Bewertungslinks gelten 60 Tage. Wenn du uns trotzdem erzählen möchtest, wie es war, nutz unser allgemeines Bewertungsformular."],
      reviewed: ["Du hast schon eine Bewertung abgegeben", "Jeder Gutschein kann nur einmal bewertet werden. Danke für dein Feedback!"],
      unavailable: ["Wir können deine Bewertung gerade nicht speichern", "Bei uns ist etwas schiefgelaufen. Versuch es bitte später mit demselben Link noch einmal."],
    },
  },
  it: {
    rating: "Il tuo voto", comment: "Raccontaci di più (facoltativo)", commentPh: "Cosa ti è piaciuto? Cosa miglioreresti?",
    note: "Pubblichiamo il tuo voto con il tuo nome. La tua email non viene mai mostrata.", submit: "Invia recensione", sending: "Invio in corso…",
    ok: "Grazie per la tua recensione!", okP: "Conta già nel voto dell'offerta e aiuta altri viaggiatori a scegliere.",
    ratingErr: "Dai un voto da 1 a 5 stelle.", stars: (n) => `${n} ${n === 1 ? "stella" : "stelle"} su 5`, back: "Scopri altre esperienze a Tenerife", general: "Vai al modulo delle recensioni",
    states: {
      invalid: ["Questo link non è valido", "Controlla di aver aperto il link completo dell'email. Se continua a non funzionare, rispondi a quell'email e ti aiutiamo noi."],
      expired: ["Questo link è scaduto", "I link per lasciare una recensione valgono 60 giorni. Se vuoi comunque raccontarci com'è andata, usa il modulo generale delle recensioni."],
      reviewed: ["Hai già lasciato la tua recensione", "Ogni buono si può recensire una sola volta. Grazie per il tuo parere!"],
      unavailable: ["Al momento non riusciamo a salvare la tua recensione", "C'è stato un problema da parte nostra. Riprova più tardi con lo stesso link."],
    },
  },
  ru: {
    rating: "Ваша оценка", comment: "Расскажите подробнее (необязательно)", commentPh: "Что вам понравилось? Что можно улучшить?",
    note: "Мы публикуем оценку с вашим именем. Адрес эл. почты никогда не показывается.", submit: "Отправить отзыв", sending: "Отправка…",
    ok: "Спасибо за отзыв!", okP: "Он уже учтён в рейтинге предложения и поможет другим путешественникам сделать выбор.",
    ratingErr: "Поставьте от 1 до 5 звёзд.", stars: (n) => `Оценка ${n} из 5`, back: "Другие впечатления на Тенерифе", general: "Перейти к форме отзывов",
    states: {
      invalid: ["Ссылка недействительна", "Проверьте, что вы открыли ссылку из письма полностью. Если она всё равно не работает, ответьте на это письмо — мы поможем."],
      expired: ["Срок действия ссылки истёк", "Ссылки для отзывов действуют 60 дней. Если вы всё же хотите рассказать о впечатлениях, воспользуйтесь общей формой отзывов."],
      reviewed: ["Вы уже оставили отзыв", "По каждому купону можно оставить только один отзыв. Спасибо, что поделились!"],
      unavailable: ["Сейчас не удаётся сохранить отзыв", "У нас возникла техническая проблема. Попробуйте позже по той же ссылке."],
    },
  },
};

export type LinkProblem = keyof Copy["states"];

/** Invalid / expired / already used review link. */
export function ReviewLinkProblem({ state }: { state: LinkProblem }) {
  const { lang } = useLang();
  const [h, p] = T[lang].states[state];
  return (
    <div className="card mt-8 p-10 text-center" data-review-state={state}>
      {state === "reviewed" ? <CheckCircle2 className="mx-auto size-14 text-emerald-500" /> : <TriangleAlert className="mx-auto size-14 text-amber-500" />}
      <h2 className="mt-4 text-2xl font-extrabold">{h}</h2>
      <p className="mt-2 text-black/60">{p}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {state === "expired" && <Link href={lp(lang, "/feedback")} className="btn-primary">{T[lang].general}</Link>}
        <Link href={lp(lang, "/tienda")} className="btn-ghost">{T[lang].back}</Link>
      </div>
    </div>
  );
}

/** Star rating + optional comment for one redeemed voucher (signed link from the review-request email). */
export function VoucherReviewForm({ code, exp, token, initial, linkState }: { code: string; exp: number; token: string; initial?: number; linkState: "ok" | LinkProblem }) {
  const { lang } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<FormState, FormData>(submitVoucherReview, { status: "idle" });
  const [rating, setRating] = useState(initial && initial >= 1 && initial <= 5 ? initial : Number(state.values?.rating) || 0);
  if (state.status === "ok")
    return (
      <div className="card mt-8 p-10 text-center" data-review-state="done">
        <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">{t.ok}</h2>
        <p className="mt-2 text-black/60">{t.okP}</p>
        <Link href={lp(lang, "/tienda")} className="btn-ghost mt-6">{t.back}</Link>
      </div>
    );
  if (linkState !== "ok") return <ReviewLinkProblem state={linkState} />;
  const msg = state.status === "error" ? state.message : undefined;
  if (msg === "invalid" || msg === "expired" || msg === "reviewed" || msg === "unavailable") return <ReviewLinkProblem state={msg} />;
  return (
    <form action={action} className="card mt-8 grid gap-5 p-6 sm:p-8" data-testid="voucher-review-form">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="bono" value={code} />
      <input type="hidden" name="e" value={exp} />
      <input type="hidden" name="t" value={token} />
      <input type="hidden" name="rating" value={rating || ""} />
      <div>
        <span className="label">{t.rating}</span>
        <div className="flex gap-1" role="radiogroup" aria-label={t.rating}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={t.stars(n)} onClick={() => setRating(n)} className="p-0.5">
              <Star className={clsx("size-9", n <= rating ? "fill-amber-400 text-amber-400" : "text-black/20")} />
            </button>
          ))}
        </div>
        {state.field === "rating" && <p role="alert" className="mt-1 text-xs font-semibold text-red-600">{t.ratingErr}</p>}
      </div>
      <div>
        <label className="label" htmlFor="rv-comment">{t.comment}</label>
        <textarea id="rv-comment" name="comment" rows={4} maxLength={2000} className="input" placeholder={t.commentPh} defaultValue={state.values?.comment} />
      </div>
      <p className="text-xs text-black/50">{t.note}</p>
      <button disabled={pending} className="btn-primary py-3.5 text-base">{pending ? t.sending : t.submit}</button>
    </form>
  );
}
