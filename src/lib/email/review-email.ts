// Review request sent the day after a voucher is redeemed (daily cron), in the order's language.
// Pure function (no server imports) so Admin › Emails can preview it in every language.
// Each star is a link to the review form with that rating preselected; the button opens it without one.

import type { Lang } from "../i18n/config";

type T = {
  subject: (vendor: string) => string;
  pre: string;
  hi: (name: string) => string;
  p: (title: string, vendor: string) => string;
  ask: string;
  cta: string;
  valid: string;
  once: string;
  unsub: string;
  team: string;
  star: (n: number) => string;
};

const TX: Record<Lang, T> = {
  es: {
    subject: (v) => `¿Qué tal en ${v}?`,
    pre: "Tu opinión ayuda a otros viajeros a elegir. Solo te lleva un minuto.",
    hi: (n) => (n ? `Hola, ${n}:` : "Hola:"),
    p: (t, v) => `Hace poco canjeaste tu bono de «${t}» en ${v}. ¿Qué tal fue?`,
    ask: "Pulsa aquí mismo las estrellas y, si te apetece, cuéntanos algo más. Solo te lleva un minuto.",
    cta: "Dejar mi opinión",
    valid: "El enlace es personal y sirve para una sola opinión durante 60 días.",
    once: "Solo te lo preguntamos una vez por cada bono canjeado.",
    unsub: "No quiero recibir más emails de Vengapass",
    team: "El equipo de Vengapass",
    star: (n) => `${n} de 5 estrellas`,
  },
  en: {
    subject: (v) => `How was ${v}?`,
    pre: "Your review helps other travellers choose. It only takes a minute.",
    hi: (n) => (n ? `Hi ${n},` : "Hi there,"),
    p: (t, v) => `You recently used your voucher for “${t}” at ${v}. How did it go?`,
    ask: "Tap a star right here and, if you like, add a few words. It only takes a minute.",
    cta: "Leave a review",
    valid: "This link is just for you and works for one review within 60 days.",
    once: "We only ask once for each voucher you use.",
    unsub: "Stop emails from Vengapass",
    team: "The Vengapass team",
    star: (n) => `${n} out of 5 stars`,
  },
  fr: {
    subject: (v) => `Alors, c’était comment chez ${v} ?`,
    pre: "Votre avis aide d’autres voyageurs à choisir. Cela ne prend qu’une minute.",
    hi: (n) => (n ? `Bonjour ${n},` : "Bonjour,"),
    p: (t, v) => `Vous avez récemment utilisé votre bon « ${t} » chez ${v}. Comment cela s’est-il passé ?`,
    ask: "Cliquez directement sur une étoile et, si vous le souhaitez, ajoutez quelques mots. Cela ne prend qu’une minute.",
    cta: "Donner mon avis",
    valid: "Ce lien vous est personnel et permet de laisser un seul avis pendant 60 jours.",
    once: "Nous ne vous le demandons qu’une fois par bon utilisé.",
    unsub: "Ne plus recevoir d’e-mails de Vengapass",
    team: "L’équipe Vengapass",
    star: (n) => `${n} étoile${n > 1 ? "s" : ""} sur 5`,
  },
  de: {
    subject: (v) => `Wie war es bei ${v}?`,
    pre: "Deine Bewertung hilft anderen Reisenden bei der Wahl. Das dauert nur eine Minute.",
    hi: (n) => (n ? `Hallo ${n},` : "Hallo,"),
    p: (t, v) => `Du hast vor Kurzem deinen Gutschein „${t}“ bei ${v} eingelöst. Wie hat es dir gefallen?`,
    ask: "Tippe einfach hier auf einen Stern und schreib, wenn du magst, ein paar Worte dazu. Das dauert nur eine Minute.",
    cta: "Bewertung abgeben",
    valid: "Der Link gilt nur für dich und für eine Bewertung innerhalb von 60 Tagen.",
    once: "Wir fragen nur einmal pro eingelöstem Gutschein.",
    unsub: "Keine E-Mails mehr von Vengapass",
    team: "Das Vengapass-Team",
    star: (n) => `${n} von 5 Sternen`,
  },
  it: {
    subject: (v) => `Com'è andata da ${v}?`,
    pre: "La tua opinione aiuta altri viaggiatori a scegliere. Ti basta un minuto.",
    hi: (n) => (n ? `Ciao ${n},` : "Ciao,"),
    p: (t, v) => `Di recente hai usato il tuo buono «${t}» presso ${v}. Com'è andata?`,
    ask: "Scegli le stelle direttamente qui e, se ti va, aggiungi due parole. Ti basta un minuto.",
    cta: "Lascia una recensione",
    valid: "Il link è personale e vale per una sola recensione entro 60 giorni.",
    once: "Te lo chiediamo una sola volta per ogni buono usato.",
    unsub: "Non voglio più ricevere e-mail da Vengapass",
    team: "Il team di Vengapass",
    star: (n) => `${n} ${n === 1 ? "stella" : "stelle"} su 5`,
  },
  ru: {
    subject: (v) => `Как вам заведение «${v}»?`,
    pre: "Ваш отзыв поможет другим путешественникам сделать выбор. Это займёт всего минуту.",
    hi: (n) => (n ? `Здравствуйте, ${n}!` : "Здравствуйте!"),
    p: (t, v) => `Недавно вы воспользовались купоном «${t}» в заведении «${v}». Как всё прошло?`,
    ask: "Выберите количество звёзд прямо здесь и, если хотите, добавьте пару слов. Это займёт всего минуту.",
    cta: "Оставить отзыв",
    valid: "Ссылка персональная: по ней можно оставить один отзыв в течение 60 дней.",
    once: "Мы спрашиваем только один раз по каждому использованному купону.",
    unsub: "Отписаться от писем Vengapass",
    team: "Команда Vengapass",
    star: (n) => `Оценка ${n} из 5`,
  },
};

const BRAND = "#6d4ae0";
const PINK = "#e0338a";
const INK = "#1d1530";
const AMBER = "#f5a623";
const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface ReviewEmailInput {
  lang: Lang;
  /** Review form link (signed, without the rating). */
  url: string;
  siteUrl: string;
  /** Buyer's first name (empty: neutral greeting). */
  name?: string;
  offerTitle: string;
  vendorName: string;
  image?: string;
  unsubUrl?: string;
}

export function reviewEmailSubject(lang: Lang, vendorName: string) {
  return (TX[lang] ?? TX.es).subject(vendorName);
}

export function renderReviewEmail(x: ReviewEmailInput): { subject: string; html: string; text: string } {
  const t = TX[x.lang] ?? TX.es;
  const lang = TX[x.lang] ? x.lang : "es";
  const subject = t.subject(x.vendorName);
  const first = (x.name ?? "").trim().split(/\s+/)[0] ?? "";
  const withR = (n: number) => `${x.url}${x.url.includes("?") ? "&" : "?"}r=${n}`;
  const href = esc(x.url);
  const site = esc(x.siteUrl);
  const host = esc(x.siteUrl.replace(/^https?:\/\//, ""));
  const img = x.image && /^https?:\/\//.test(x.image) ? esc(x.image) : "";
  const stars = [1, 2, 3, 4, 5]
    .map((n) => `<td style="padding:0 3px;"><a href="${esc(withR(n))}" title="${esc(t.star(n))}" aria-label="${esc(t.star(n))}" style="display:block;${FONT}font-size:40px;line-height:44px;color:${AMBER};text-decoration:none;">&#9733;</a></td>`)
    .join("");

  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4f1fe;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(t.pre)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1fe;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
<tr><td style="background:linear-gradient(135deg,${BRAND},${PINK});background-color:${BRAND};border-radius:24px 24px 0 0;padding:28px 32px 26px;" align="center">
<img src="${site}/logo.png" width="150" alt="Vengapass" style="display:block;border:0;width:150px;height:auto;filter:brightness(0) invert(1);">
</td></tr>
${img ? `<tr><td style="background:#ffffff;"><img src="${img}" width="560" alt="" style="display:block;width:100%;height:auto;max-height:240px;object-fit:cover;border:0;"></td></tr>` : ""}
<tr><td style="background:#ffffff;border-radius:0 0 24px 24px;padding:34px 32px 30px;" align="center">
<p style="margin:0 0 10px;${FONT}font-size:16px;color:#3b3450;text-align:left;">${esc(t.hi(first))}</p>
<h1 style="margin:0 0 14px;${FONT}font-size:22px;line-height:1.3;color:${INK};text-align:left;">${esc(t.p(x.offerTitle, x.vendorName))}</h1>
<p style="margin:0 0 22px;${FONT}font-size:16px;line-height:1.6;color:#3b3450;text-align:left;">${esc(t.ask)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 22px;"><tr>${stars}</tr></table>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;"><tr><td style="border-radius:999px;background:${PINK};background-image:linear-gradient(90deg,${PINK},${BRAND});">
<a href="${href}" style="display:inline-block;padding:15px 32px;${FONT}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(t.cta)}</a>
</td></tr></table>
<p style="margin:18px 0 0;${FONT}font-size:13px;line-height:1.55;color:#8a8499;">${esc(t.valid)}</p>
<p style="margin:22px 0 0;${FONT}font-size:14px;font-weight:600;color:${INK};">${esc(t.team)}</p>
</td></tr>
<tr><td><p style="margin:22px 0 0;${FONT}font-size:12px;line-height:1.6;color:#8a8499;text-align:center;">Vengapass · Tenerife · <a href="${site}" style="color:#8a8499;">${host}</a><br>${esc(t.once)}${x.unsubUrl ? ` · <a href="${esc(x.unsubUrl)}" style="color:#8a8499;text-decoration:underline;">${esc(t.unsub)}</a>` : ""}</p></td></tr>
</table></td></tr></table></body></html>`;

  const text = [t.hi(first), t.p(x.offerTitle, x.vendorName), t.ask, `${t.cta}: ${x.url}`, t.valid, "—", t.team, `Vengapass · ${x.siteUrl}`, t.once, x.unsubUrl ? `${t.unsub}: ${x.unsubUrl}` : ""]
    .filter(Boolean)
    .join("\n\n");
  return { subject, html, text };
}
