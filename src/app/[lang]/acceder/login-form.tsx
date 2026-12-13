"use client";

import { useActionState, useState } from "react";
import { MailCheck } from "lucide-react";
import Link from "next/link";
import { passwordLogin, sendLoginLink, type LoginState, type PasswordLoginState } from "@/app/actions/auth";
import { useLang } from "@/components/lang";

const T = {
  es: {
    email: "Tu email",
    password: "Contraseña",
    loginBtn: "Entrar",
    loggingIn: "Entrando…",
    wrong: "Email o contraseña incorrectos.",
    forgot: "¿Olvidaste la contraseña o aún no tienes una?",
    useLink: "Recibir un enlace de acceso por email",
    usePassword: "Entrar con email y contraseña",
    pwHint: "Después de entrar con el enlace podrás elegir una contraseña nueva.",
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
    password: "Password",
    loginBtn: "Log in",
    loggingIn: "Logging in…",
    wrong: "Wrong email or password.",
    forgot: "Forgot your password or don't have one yet?",
    useLink: "Get a login link by email",
    usePassword: "Log in with email and password",
    pwHint: "After logging in with the link you can choose a new password.",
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
  fr: {
    email: "Votre e-mail",
    password: "Mot de passe",
    loginBtn: "Se connecter",
    loggingIn: "Connexion…",
    wrong: "E-mail ou mot de passe incorrect.",
    forgot: "Mot de passe oublié ou pas encore de mot de passe ?",
    useLink: "Recevoir un lien de connexion par e-mail",
    usePassword: "Se connecter avec e-mail et mot de passe",
    pwHint: "Après la connexion par lien, vous pourrez choisir un nouveau mot de passe.",
    emailPh: "marie@exemple.fr",
    send: "Recevoir mon lien de connexion",
    sending: "Envoi en cours…",
    hint: "Pas de mot de passe : nous vous envoyons un lien pour vous connecter. Si c’est votre première fois, votre compte est créé automatiquement.",
    sentH: "Vérifiez votre boîte de réception",
    sentP: (e: string) => `Nous avons envoyé un lien de connexion à ${e}. Ouvrez-le sur cet appareil ou un autre ; il expire dans 1 heure.`,
    other: "Utiliser un autre e-mail",
    invalid: "Saisissez une adresse e-mail valide.",
    rate: "Vous avez demandé plusieurs liens d’affilée. Patientez une minute et réessayez.",
    failed: "Nous n’avons pas pu envoyer le lien. Réessayez dans quelques minutes.",
    demoUnknown: "Dans l’aperçu, seuls les e-mails des comptes de démonstration fonctionnent (à droite). Une fois la base de données connectée, n’importe quelle adresse recevra son lien.",
    linkError: "Ce lien a expiré ou a déjà été utilisé. Demandez-en un nouveau.",
    business: "Vous avez un établissement ?",
    register: "Inscrivez-le gratuitement",
  },
  de: {
    email: "Deine E-Mail-Adresse",
    password: "Passwort",
    loginBtn: "Anmelden",
    loggingIn: "Anmeldung…",
    wrong: "E-Mail-Adresse oder Passwort ist falsch.",
    forgot: "Passwort vergessen oder noch keins?",
    useLink: "Anmeldelink per E-Mail erhalten",
    usePassword: "Mit E-Mail und Passwort anmelden",
    pwHint: "Nach der Anmeldung per Link kannst du ein neues Passwort wählen.",
    emailPh: "anna@beispiel.de",
    send: "Anmeldelink senden",
    sending: "Wird gesendet…",
    hint: "Kein Passwort nötig: Wir schicken dir einen Anmeldelink. Beim ersten Mal wird dein Konto automatisch angelegt.",
    sentH: "Schau in dein Postfach",
    sentP: (e: string) => `Wir haben einen Anmeldelink an ${e} geschickt. Öffne ihn auf diesem oder einem anderen Gerät; er ist 1 Stunde gültig.`,
    other: "Andere E-Mail-Adresse verwenden",
    invalid: "Bitte gib eine gültige E-Mail-Adresse ein.",
    rate: "Du hast mehrere Links kurz hintereinander angefordert. Warte eine Minute und versuch es dann noch einmal.",
    failed: "Der Link konnte nicht gesendet werden. Bitte versuch es in ein paar Minuten noch einmal.",
    demoUnknown: "In der Vorschau funktionieren nur die E-Mail-Adressen der Demo-Konten (rechts). Sobald die Datenbank verbunden ist, erhält jede E-Mail-Adresse ihren Link.",
    linkError: "Dieser Link ist abgelaufen oder wurde bereits verwendet. Fordere einfach einen neuen an.",
    business: "Du hast einen Betrieb?",
    register: "Kostenlos registrieren",
  },
  it: {
    email: "La tua email",
    password: "Password",
    loginBtn: "Entra",
    loggingIn: "Accesso in corso…",
    wrong: "Email o password non corretti.",
    forgot: "Hai dimenticato la password o non ne hai ancora una?",
    useLink: "Ricevi un link di accesso via email",
    usePassword: "Entra con email e password",
    pwHint: "Dopo l'accesso con il link potrai scegliere una nuova password.",
    emailPh: "giulia@esempio.it",
    send: "Inviami il link di accesso",
    sending: "Invio in corso…",
    hint: "Niente password: ti inviamo un link per entrare. Se è la prima volta, l'account viene creato automaticamente.",
    sentH: "Controlla la tua email",
    sentP: (e: string) => `Ti abbiamo inviato un link di accesso a ${e}. Aprilo su questo o su un altro dispositivo; scade tra 1 ora.`,
    other: "Usa un'altra email",
    invalid: "Inserisci un indirizzo email valido.",
    rate: "Hai richiesto troppi link in poco tempo. Aspetta un minuto e riprova.",
    failed: "Non siamo riusciti a inviare il link. Riprova tra qualche minuto.",
    demoUnknown: "Nell'anteprima funzionano solo le email degli account demo (a destra). Con il database collegato, qualsiasi email riceverà il suo link.",
    linkError: "Il link è scaduto o è già stato usato. Richiedine uno nuovo.",
    business: "Hai un'attività?",
    register: "Registrala gratis",
  },
  ru: {
    email: "Ваша эл. почта",
    password: "Пароль",
    loginBtn: "Войти",
    loggingIn: "Вход…",
    wrong: "Неверная эл. почта или пароль.",
    forgot: "Забыли пароль или ещё не задали его?",
    useLink: "Получить ссылку для входа по почте",
    usePassword: "Войти по почте и паролю",
    pwHint: "После входа по ссылке вы сможете задать новый пароль.",
    emailPh: "anna@primer.ru",
    send: "Получить ссылку для входа",
    sending: "Отправка…",
    hint: "Без пароля: мы пришлём вам ссылку для входа. Если вы здесь впервые, аккаунт будет создан автоматически.",
    sentH: "Проверьте почту",
    sentP: (e: string) => `Мы отправили ссылку для входа на ${e}. Откройте её на этом или любом другом устройстве; она действует 1 час.`,
    other: "Указать другой адрес",
    invalid: "Введите корректный адрес эл. почты.",
    rate: "Вы запросили несколько ссылок подряд. Подождите минуту и попробуйте снова.",
    failed: "Не удалось отправить ссылку. Попробуйте ещё раз через несколько минут.",
    demoUnknown: "В режиме предпросмотра работают только адреса демо-аккаунтов (справа). После подключения базы данных ссылку получит любой адрес.",
    linkError: "Срок действия ссылки истёк или она уже использована. Запросите новую.",
    business: "У вас есть заведение?",
    register: "Зарегистрируйте его бесплатно",
  },
};

/**
 * One form, two ways in: email + password ("Entrar"), or a one-time login link by email for a forgotten
 * password or an account without one. After a link login the password can be chosen in the dashboard.
 */
export function LoginForm({ next, linkError }: { next: string; linkError?: boolean }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [pw, pwAction, pwPending] = useActionState<PasswordLoginState, FormData>(passwordLogin, { status: "idle" });
  const [link, linkAction, linkPending] = useActionState<LoginState, FormData>(sendLoginLink, { status: "idle" });
  const [last, setLast] = useState<"pw" | "link" | null>(null);

  if (link.status === "sent")
    return (
      <div className="mt-6 rounded-3xl bg-emerald-50 p-6 text-emerald-900" role="status">
        <MailCheck className="size-8" />
        <p className="mt-3 font-display text-lg font-bold">{t.sentH}</p>
        <p className="mt-1 text-sm">{t.sentP(link.email ?? "")}</p>
        <button type="button" onClick={() => location.reload()} className="mt-4 text-sm font-semibold underline underline-offset-2">
          {t.other}
        </button>
      </div>
    );

  const linkErrors = { invalid: t.invalid, rate: t.rate, failed: t.failed, "demo-unknown": t.demoUnknown };
  const pwErrors = { invalid: t.invalid, wrong: t.wrong, rate: t.rate, failed: t.failed };
  const err =
    last === "pw" && pw.status === "error" ? pwErrors[pw.code ?? "failed"]
    : last === "link" && link.status === "error" ? linkErrors[link.code ?? "failed"]
    : !last && linkError ? t.linkError
    : null;
  const pending = pwPending || linkPending;
  return (
    <form action={pwAction} onSubmit={(e) => setLast((e.nativeEvent as SubmitEvent).submitter?.getAttribute("data-mode") === "link" ? "link" : "pw")} className="mt-6 space-y-4" data-testid="login-form">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="lang" value={lang} />
      <div>
        <label className="label" htmlFor="email">{t.email}</label>
        <input id="email" name="email" type="email" required className="input" autoComplete="username" placeholder={t.emailPh} defaultValue={(last === "link" ? link.email : pw.email) ?? link.email} />
      </div>
      <div>
        <label className="label" htmlFor="password">{t.password}</label>
        <input id="password" name="password" type="password" className="input" autoComplete="current-password" />
      </div>
      {err && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {err}
        </p>
      )}
      <button data-mode="password" disabled={pending} className="btn-primary w-full py-3">
        {pwPending ? t.loggingIn : t.loginBtn}
      </button>
      <div className="flex items-center gap-3 text-xs text-black/40"><span className="h-px flex-1 bg-black/10" />{t.forgot}<span className="h-px flex-1 bg-black/10" /></div>
      <button data-mode="link" formAction={linkAction} formNoValidate disabled={pending} className="btn-ghost w-full py-3">
        {linkPending ? t.sending : t.send}
      </button>
      <p className="text-xs text-black/55">{t.hint} {t.pwHint}</p>
      <p className="text-xs">
        {t.business}{" "}
        <Link href={href("/registro-de-vendedor")} className="font-semibold text-brand-600">
          {t.register}
        </Link>
      </p>
    </form>
  );
}
