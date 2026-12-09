import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ShieldAlert } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { lp } from "@/lib/i18n/paths";
import { contractTemplate } from "@/lib/partners/contract";
import { findApplicationByToken } from "@/lib/partners/store";
import { CONTRACT_LINK_TTL_DAYS, linkExpired } from "@/lib/partners/lifecycle";
import { SignForm } from "./sign-form";

export const dynamic = "force-dynamic";

const T = {
  es: { title: "Finalizar registro", restricted: "Acceso restringido", restrictedP: "Este formulario solo puede abrirse desde el enlace enviado a tu correo electrónico. Si el enlace ya se usó, tu cuenta ya está activa: entra con tu email.", login: "Acceder", contact: "Contactar con soporte", expired: "El enlace ha caducado", expiredP: `Por seguridad, el enlace para firmar el contrato solo es válido durante ${CONTRACT_LINK_TTL_DAYS} días. Pídenos uno nuevo y te lo enviamos al momento.`, ask: "Pedir un enlace nuevo", mailSubject: "Nuevo enlace para firmar el contrato" },
  en: { title: "Complete registration", restricted: "Restricted access", restrictedP: "This form can only be opened from the link sent to your email. If the link was already used, your account is active: log in with your email.", login: "Log in", contact: "Contact support", expired: "This link has expired", expiredP: `For security, the link to sign the agreement is only valid for ${CONTRACT_LINK_TTL_DAYS} days. Ask us for a new one and we will send it right away.`, ask: "Ask for a new link", mailSubject: "New link to sign the agreement" },
  fr: { title: "Finaliser l'inscription", restricted: "Accès restreint", restrictedP: "Ce formulaire ne peut être ouvert que depuis le lien envoyé à votre adresse e-mail. Si le lien a déjà été utilisé, votre compte est actif : connectez-vous avec votre e-mail.", login: "Se connecter", contact: "Contacter l'assistance", expired: "Ce lien a expiré", expiredP: `Pour des raisons de sécurité, le lien de signature du contrat n'est valable que ${CONTRACT_LINK_TTL_DAYS} jours. Demandez-nous-en un nouveau et nous vous l'enverrons aussitôt.`, ask: "Demander un nouveau lien", mailSubject: "Nouveau lien pour signer le contrat" },
  de: { title: "Registrierung abschließen", restricted: "Zugriff eingeschränkt", restrictedP: "Dieses Formular lässt sich nur über den Link öffnen, den wir Ihnen per E-Mail geschickt haben. Wurde der Link bereits verwendet, ist Ihr Konto aktiv: Melden Sie sich mit Ihrer E-Mail-Adresse an.", login: "Anmelden", contact: "Support kontaktieren", expired: "Dieser Link ist abgelaufen", expiredP: `Aus Sicherheitsgründen ist der Link zur Vertragsunterzeichnung nur ${CONTRACT_LINK_TTL_DAYS} Tage gültig. Fordern Sie einfach einen neuen an, wir senden ihn Ihnen sofort zu.`, ask: "Neuen Link anfordern", mailSubject: "Neuer Link zur Vertragsunterzeichnung" },
  it: { title: "Completa la registrazione", restricted: "Accesso riservato", restrictedP: "Questo modulo si può aprire solo dal link inviato alla tua email. Se il link è già stato usato, il tuo account è attivo: accedi con la tua email.", login: "Accedi", contact: "Contatta l'assistenza", expired: "Il link è scaduto", expiredP: `Per sicurezza, il link per firmare il contratto è valido solo per ${CONTRACT_LINK_TTL_DAYS} giorni. Chiedicene uno nuovo e te lo inviamo subito.`, ask: "Chiedi un nuovo link", mailSubject: "Nuovo link per firmare il contratto" },
  ru: { title: "Завершение регистрации", restricted: "Доступ ограничен", restrictedP: "Эту форму можно открыть только по ссылке из письма, отправленного на вашу почту. Если ссылка уже использована, ваш аккаунт активен: войдите со своим адресом электронной почты.", login: "Войти", contact: "Связаться с поддержкой", expired: "Срок действия ссылки истёк", expiredP: `В целях безопасности ссылка для подписания договора действует только ${CONTRACT_LINK_TTL_DAYS} дней. Запросите новую, и мы сразу её пришлём.`, ask: "Запросить новую ссылку", mailSubject: "Новая ссылка для подписания договора" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/finalizar-registro">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return privateMeta("completeRegistration", lang, { referrer: "no-referrer" });
}

export default async function CompleteRegistration({ params, searchParams }: PageProps<"/[lang]/finalizar-registro">) {
  const lang = (await params).lang as Lang;
  const { t: token } = (await searchParams) as { t?: string };
  const t = T[lang];
  const app = token ? await findApplicationByToken(token) : undefined;
  if (app && linkExpired(app))
    return (
      <section className="container-x max-w-lg py-20 text-center">
        <Clock className="mx-auto size-14 text-amber-500" />
        <h1 className="mt-4 font-display text-3xl font-extrabold">{t.expired}</h1>
        <p className="mt-3 text-black/60">{t.expiredP}</p>
        <div className="mt-6 flex justify-center gap-3">
          <a href={`mailto:info@vengapass.com?subject=${encodeURIComponent(`${t.mailSubject} · ${app.company}`)}`} className="btn-primary">{t.ask}</a>
        </div>
        <p className="mt-4 text-sm text-black/50">info@vengapass.com</p>
      </section>
    );
  if (!app || app.status !== "aprobada")
    return (
      <section className="container-x max-w-lg py-20 text-center">
        <ShieldAlert className="mx-auto size-14 text-amber-500" />
        <h1 className="mt-4 font-display text-3xl font-extrabold">{t.restricted}</h1>
        <p className="mt-3 text-black/60">{t.restrictedP}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href={lp(lang, "/acceder")} className="btn-primary">{t.login}</Link>
          <Link href={lp(lang, "/contacto")} className="btn-ghost">{t.contact}</Link>
        </div>
      </section>
    );
  return (
    <SignForm
      token={token!}
      template={await contractTemplate(undefined, app.commission)}
      initial={{ legalName: app.company, fiscalAddress: [app.address, app.zip, app.city].filter(Boolean).join(", "), signerName: `${app.firstName} ${app.lastName}`.trim() }}
      company={app.company}
      email={app.email}
    />
  );
}
