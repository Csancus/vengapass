// Sign-in link email (magic link), our own design, sent through Resend instead of Supabase's mailer.
// Pure function (no server imports) so Admin › Emails can preview it in every language.

import type { Lang } from "../i18n/config";

type T = { subject: string; subjectNew: string; pre: string; h: string; hNew: string; p: string; pNew: string; cta: string; ctaNew: string; valid: string; alt: string; ignore: string; team: string };

const TX: Record<Lang, T> = {
  es: {
    subject: "Tu enlace para entrar en Vengapass",
    subjectNew: "Confirma tu email y entra en Vengapass",
    pre: "Pulsa el botón para entrar. Sin contraseña.",
    h: "Entra en tu cuenta",
    hNew: "Te damos la bienvenida a Vengapass",
    p: "Has pedido entrar en Vengapass con este email. Pulsa el botón y entrarás directamente, sin contraseña.",
    pNew: "Tu cuenta está casi lista. Pulsa el botón para confirmar tu email y entrar: verás tus bonos, pedidos y favoritos.",
    cta: "Entrar en Vengapass",
    ctaNew: "Confirmar y entrar",
    valid: "El enlace funciona una sola vez y caduca en 1 hora.",
    alt: "¿El botón no funciona? Copia este enlace en el navegador:",
    ignore: "Si no lo has pedido tú, ignora este email: nadie puede entrar en tu cuenta sin este enlace.",
    team: "El equipo de Vengapass",
  },
  en: {
    subject: "Your Vengapass sign-in link",
    subjectNew: "Confirm your email and sign in to Vengapass",
    pre: "Tap the button to sign in. No password needed.",
    h: "Sign in to your account",
    hNew: "Welcome to Vengapass",
    p: "You asked to sign in to Vengapass with this email. Tap the button and you're in, no password needed.",
    pNew: "Your account is almost ready. Tap the button to confirm your email and sign in: you'll see your vouchers, orders and favourites.",
    cta: "Sign in to Vengapass",
    ctaNew: "Confirm and sign in",
    valid: "The link works once and expires in 1 hour.",
    alt: "Button not working? Copy this link into your browser:",
    ignore: "If you didn't ask for this, ignore this email: nobody can get into your account without this link.",
    team: "The Vengapass team",
  },
  fr: {
    subject: "Votre lien de connexion Vengapass",
    subjectNew: "Confirmez votre e-mail et connectez-vous à Vengapass",
    pre: "Un clic sur le bouton et vous êtes connecté, sans mot de passe.",
    h: "Connectez-vous à votre compte",
    hNew: "Bienvenue sur Vengapass",
    p: "Vous avez demandé à vous connecter à Vengapass avec cette adresse e-mail. Un clic sur le bouton suffit, pas besoin de mot de passe.",
    pNew: "Votre compte est presque prêt. Cliquez sur le bouton pour confirmer votre adresse e-mail et vous connecter : vous y retrouverez vos bons, vos commandes et vos favoris.",
    cta: "Se connecter à Vengapass",
    ctaNew: "Confirmer et se connecter",
    valid: "Ce lien n’est valable qu’une seule fois et expire dans 1 heure.",
    alt: "Le bouton ne fonctionne pas ? Copiez ce lien dans votre navigateur :",
    ignore: "Si vous n’êtes pas à l’origine de cette demande, ignorez simplement cet e-mail : sans ce lien, personne ne peut accéder à votre compte.",
    team: "L’équipe Vengapass",
  },
  de: {
    subject: "Dein Anmeldelink für Vengapass",
    subjectNew: "Bestätige deine E-Mail und melde dich bei Vengapass an",
    pre: "Tippe auf den Button, um dich anzumelden. Ohne Passwort.",
    h: "Melde dich in deinem Konto an",
    hNew: "Willkommen bei Vengapass",
    p: "Du möchtest dich mit dieser E-Mail-Adresse bei Vengapass anmelden. Tippe auf den Button und du bist drin – ganz ohne Passwort.",
    pNew: "Dein Konto ist fast fertig. Tippe auf den Button, um deine E-Mail zu bestätigen und dich anzumelden: Dort findest du deine Gutscheine, Bestellungen und Favoriten.",
    cta: "Bei Vengapass anmelden",
    ctaNew: "Bestätigen und anmelden",
    valid: "Der Link funktioniert einmal und läuft nach 1 Stunde ab.",
    alt: "Der Button funktioniert nicht? Kopiere diesen Link in deinen Browser:",
    ignore: "Wenn du das nicht angefordert hast, ignoriere diese E-Mail: Ohne diesen Link kommt niemand in dein Konto.",
    team: "Dein Vengapass-Team",
  },
  it: {
    subject: "Il tuo link di accesso a Vengapass",
    subjectNew: "Conferma la tua e-mail ed entra in Vengapass",
    pre: "Ti basta toccare il pulsante, senza password.",
    h: "Accedi al tuo account",
    hNew: "Ti diamo il benvenuto su Vengapass",
    p: "Hai chiesto di accedere a Vengapass con questa e-mail. Tocca il pulsante ed entri subito, senza password.",
    pNew: "Il tuo account è quasi pronto. Tocca il pulsante per confermare la tua e-mail ed entrare: lì troverai i tuoi buoni, gli ordini e i preferiti.",
    cta: "Entra in Vengapass",
    ctaNew: "Conferma ed entra",
    valid: "Il link funziona una sola volta e scade tra 1 ora.",
    alt: "Il pulsante non funziona? Copia questo link nel browser:",
    ignore: "Se non hai fatto tu la richiesta, ignora pure questa e-mail: senza questo link nessuno può entrare nel tuo account.",
    team: "Il team di Vengapass",
  },
  ru: {
    subject: "Ваша ссылка для входа в Vengapass",
    subjectNew: "Подтвердите e-mail и войдите в Vengapass",
    pre: "Нажмите кнопку, чтобы войти. Без пароля.",
    h: "Вход в ваш аккаунт",
    hNew: "Добро пожаловать в Vengapass",
    p: "Вы запросили вход в Vengapass с этим e-mail. Нажмите кнопку — и вы в аккаунте, без пароля.",
    pNew: "Ваш аккаунт почти готов. Нажмите кнопку, чтобы подтвердить e-mail и войти: там ваши купоны, заказы и избранное.",
    cta: "Войти в Vengapass",
    ctaNew: "Подтвердить и войти",
    valid: "Ссылка одноразовая и действует 1 час.",
    alt: "Кнопка не работает? Скопируйте эту ссылку в адресную строку браузера:",
    ignore: "Если вы не запрашивали вход, просто проигнорируйте это письмо: без этой ссылки никто не попадёт в ваш аккаунт.",
    team: "Команда Vengapass",
  },
};

const BRAND = "#6d4ae0";
const PINK = "#e0338a";
const INK = "#1d1530";
const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface LoginEmailInput {
  lang: Lang;
  url: string;
  siteUrl: string;
  /** First sign-in (account just created): welcome wording. */
  isNew?: boolean;
}

export function renderLoginEmail({ lang, url, siteUrl, isNew }: LoginEmailInput): { subject: string; html: string; text: string } {
  const t = TX[lang] ?? TX.es;
  const subject = isNew ? t.subjectNew : t.subject;
  const h = isNew ? t.hNew : t.h;
  const p = isNew ? t.pNew : t.p;
  const cta = isNew ? t.ctaNew : t.cta;
  const href = esc(url);
  const site = esc(siteUrl);
  const host = esc(siteUrl.replace(/^https?:\/\//, ""));

  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4f1fe;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(t.pre)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1fe;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
<tr><td style="background:linear-gradient(135deg,${BRAND},${PINK});background-color:${BRAND};border-radius:24px 24px 0 0;padding:28px 32px 26px;" align="center">
<img src="${site}/logo.png" width="150" alt="Vengapass" style="display:block;border:0;width:150px;height:auto;filter:brightness(0) invert(1);">
</td></tr>
<tr><td style="background:#ffffff;border-radius:0 0 24px 24px;padding:36px 32px 30px;" align="center">
<div style="width:56px;height:56px;line-height:56px;border-radius:999px;background:#f1ecff;font-size:26px;margin:0 auto 18px;">&#128273;</div>
<h1 style="margin:0 0 12px;${FONT}font-size:24px;line-height:1.25;color:${INK};">${esc(h)}</h1>
<p style="margin:0 0 26px;${FONT}font-size:16px;line-height:1.6;color:#3b3450;">${esc(p)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;"><tr><td style="border-radius:999px;background:${PINK};background-image:linear-gradient(90deg,${PINK},${BRAND});">
<a href="${href}" style="display:inline-block;padding:16px 34px;${FONT}font-size:17px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(cta)}</a>
</td></tr></table>
<p style="margin:18px 0 0;${FONT}font-size:13px;color:#8a8499;">${esc(t.valid)}</p>
<div style="margin:26px 0 0;padding:16px;border-radius:14px;background:#f7f6fa;text-align:left;">
<p style="margin:0 0 6px;${FONT}font-size:12px;color:#6b6480;">${esc(t.alt)}</p>
<p style="margin:0;font-family:Menlo,Consolas,monospace;font-size:11px;line-height:1.5;color:${BRAND};word-break:break-all;"><a href="${href}" style="color:${BRAND};text-decoration:none;">${href}</a></p>
</div>
<p style="margin:22px 0 0;${FONT}font-size:13px;line-height:1.55;color:#6b6480;">${esc(t.ignore)}</p>
<p style="margin:18px 0 0;${FONT}font-size:14px;font-weight:600;color:${INK};">${esc(t.team)}</p>
</td></tr>
<tr><td><p style="margin:22px 0 0;${FONT}font-size:12px;line-height:1.6;color:#8a8499;text-align:center;">Vengapass · Tenerife · <a href="${site}" style="color:#8a8499;">${host}</a></p></td></tr>
</table></td></tr></table></body></html>`;

  const text = [h, p, `${cta}: ${url}`, t.valid, t.ignore, "—", t.team, `Vengapass · ${siteUrl}`].join("\n\n");
  return { subject, html, text };
}
