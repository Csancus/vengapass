import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileSignature, MailCheck, SearchCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { lp } from "@/lib/i18n/paths";

const T = {
  es: {
    title: "Solicitud enviada",
    h1: "Tu solicitud se ha enviado",
    p: "En un plazo máximo de 24–48 horas revisaremos los datos de tu negocio. Si todo está correcto, te enviaremos un email con los siguientes pasos para activar tu cuenta.",
    steps: [
      ["Revisamos tu negocio", "Comprobamos los datos en 24–48 horas."],
      ["Te enviamos un email", "Con un enlace personal para finalizar el registro."],
      ["Firmas el contrato online", "Completas los datos de facturación y firmas desde el móvil u ordenador."],
    ],
    thanks: "¡Gracias por confiar en nosotros! VENGA!PASS: hecho por locales, pensado para turistas.",
    home: "Volver al inicio",
  },
  en: {
    title: "Application sent",
    h1: "Your application has been sent",
    p: "Within 24–48 hours we will review your business details. If everything is in order, we will email you the next steps to activate your account.",
    steps: [
      ["We review your business", "We check your details within 24–48 hours."],
      ["We email you", "With a personal link to complete your registration."],
      ["You sign the agreement online", "Add your billing details and sign from your phone or computer."],
    ],
    thanks: "Thank you for trusting us! VENGA!PASS: made by locals, for visitors.",
    home: "Back to home",
  },
  fr: {
    title: "Demande envoyée",
    h1: "Votre demande a bien été envoyée",
    p: "Sous 24 à 48 heures maximum, nous examinerons les informations de votre établissement. Si tout est en ordre, nous vous enverrons un e-mail avec les prochaines étapes pour activer votre compte.",
    steps: [
      ["Nous examinons votre établissement", "Nous vérifions vos informations sous 24 à 48 heures."],
      ["Nous vous envoyons un e-mail", "Avec un lien personnel pour finaliser votre inscription."],
      ["Vous signez le contrat en ligne", "Vous complétez vos données de facturation et signez depuis votre mobile ou votre ordinateur."],
    ],
    thanks: "Merci de votre confiance ! VENGA!PASS : créé par des locaux, pensé pour les visiteurs.",
    home: "Retour à l'accueil",
  },
  de: {
    title: "Anfrage gesendet",
    h1: "Ihre Anfrage wurde gesendet",
    p: "Innerhalb von höchstens 24–48 Stunden prüfen wir die Angaben zu Ihrem Betrieb. Wenn alles passt, senden wir Ihnen per E-Mail die nächsten Schritte zur Freischaltung Ihres Kontos.",
    steps: [
      ["Wir prüfen Ihren Betrieb", "Wir kontrollieren Ihre Angaben innerhalb von 24–48 Stunden."],
      ["Sie erhalten eine E-Mail", "Mit einem persönlichen Link, um die Registrierung abzuschließen."],
      ["Sie unterzeichnen den Vertrag online", "Sie ergänzen Ihre Rechnungsdaten und unterschreiben am Handy oder Computer."],
    ],
    thanks: "Vielen Dank für Ihr Vertrauen! VENGA!PASS: von Einheimischen gemacht, für Urlauber gedacht.",
    home: "Zur Startseite",
  },
  it: {
    title: "Richiesta inviata",
    h1: "La tua richiesta è stata inviata",
    p: "Entro 24–48 ore al massimo esamineremo i dati della tua attività. Se è tutto in ordine, ti invieremo un'email con i prossimi passi per attivare il tuo account.",
    steps: [
      ["Esaminiamo la tua attività", "Controlliamo i dati entro 24–48 ore."],
      ["Ti inviamo un'email", "Con un link personale per completare la registrazione."],
      ["Firmi il contratto online", "Completi i dati di fatturazione e firmi da smartphone o computer."],
    ],
    thanks: "Grazie per la fiducia! VENGA!PASS: fatto da gente del posto, pensato per chi viene in visita.",
    home: "Torna alla home",
  },
  ru: {
    title: "Заявка отправлена",
    h1: "Ваша заявка отправлена",
    p: "В течение 24–48 часов мы проверим данные вашего заведения. Если всё в порядке, мы пришлём вам письмо с дальнейшими шагами для активации аккаунта.",
    steps: [
      ["Проверяем ваше заведение", "Проверяем данные в течение 24–48 часов."],
      ["Отправляем вам письмо", "С персональной ссылкой для завершения регистрации."],
      ["Вы подписываете договор онлайн", "Заполняете платёжные реквизиты и подписываете с телефона или компьютера."],
    ],
    thanks: "Спасибо за доверие! VENGA!PASS: создано местными жителями для гостей острова.",
    home: "На главную",
  },
};
const ICONS = [SearchCheck, MailCheck, FileSignature];

export async function generateMetadata({ params }: PageProps<"/[lang]/registro-enviado">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return privateMeta("applicationSent", lang, { robots: { index: false } });
}

export default async function Sent({ params }: PageProps<"/[lang]/registro-enviado">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return (
    <section className="container-x max-w-2xl py-16 text-center">
      <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
      <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{t.h1}</h1>
      <p className="mx-auto mt-3 max-w-xl text-black/60">{t.p}</p>
      <ol className="mt-10 grid gap-3 text-left sm:grid-cols-3">
        {t.steps.map(([h, d], i) => {
          const I = ICONS[i];
          return (
            <li key={h} className="card p-5">
              <I className="size-6 text-brand-600" />
              <p className="mt-3 font-bold">{i + 1}. {h}</p>
              <p className="mt-1 text-sm text-black/55">{d}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 text-sm text-black/55">{t.thanks}</p>
      <Link href={lp(lang, "/")} className="btn-ghost mt-6">{t.home}</Link>
    </section>
  );
}
