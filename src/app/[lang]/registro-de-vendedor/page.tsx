import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { COMMON } from "@/lib/i18n/common";
import { lp } from "@/lib/i18n/paths";
import { landingLinks } from "@/lib/links";
import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import { Check } from "lucide-react";
import { VendorSignupForm } from "./form";
import type { Lang } from "@/lib/i18n/config";
import { allCategories } from "@/lib/queries";

const T = {
  es: {
    title: "Registra tu negocio gratis en Vengapass",
    description: "Solicita el alta de tu negocio en Vengapass. Es gratis, rápido y sin compromiso. Revisamos tu solicitud en 24–48 horas.",
    eyebrow: "Para negocios",
    h1: "Registra tu negocio en Vengapass gratis",
    lead: "Completa el formulario. Nuestro equipo revisará la solicitud y te activará la cuenta.",
    points: [
      ["Sin costes fijos", "Registro y presencia en la web 100 % gratis."],
      ["Control total", "Tú decides qué ofertas publicar y cuándo."],
      ["Más clientes", "Atrae turistas y locales en tus horas bajas."],
      ["Promoción internacional", "Te mostramos en varios idiomas a clientes de toda Europa."],
    ],
  },
  en: {
    title: "List your business for free on Vengapass",
    description: "Apply to list your business on Vengapass. It is free, quick and without commitment. We review your application within 24–48 hours.",
    eyebrow: "For businesses",
    h1: "Register your business for free",
    lead: "Fill in the form. Our team will review your application and activate your account.",
    points: [
      ["No fixed costs", "Registration and listing on the site are 100% free."],
      ["Full control", "You decide which deals to publish and when."],
      ["More customers", "Attract tourists and locals during your quiet hours."],
      ["International reach", "We show your business in several languages to customers across Europe."],
    ],
  },
  fr: {
    title: "Inscrivez gratuitement votre établissement",
    description: "Demandez l’inscription de votre établissement sur Vengapass. C’est gratuit, rapide et sans engagement. Nous examinons votre demande sous 24 à 48 heures.",
    eyebrow: "Pour les professionnels",
    h1: "Inscrivez votre établissement gratuitement",
    lead: "Remplissez le formulaire : notre équipe étudie votre demande et active votre compte.",
    points: [
      ["Aucun coût fixe", "Inscription et présence sur le site 100 % gratuites."],
      ["Contrôle total", "Vous décidez quelles offres publier et quand."],
      ["Plus de clients", "Attirez touristes et habitants pendant vos heures creuses."],
      ["Visibilité internationale", "Nous présentons votre établissement en plusieurs langues à des clients de toute l’Europe."],
    ],
  },
  de: {
    title: "Tragen Sie Ihren Betrieb kostenlos bei Vengapass ein",
    description: "Bewerben Sie sich mit Ihrem Betrieb bei Vengapass. Kostenlos, schnell und unverbindlich. Wir prüfen Ihre Anfrage innerhalb von 24–48 Stunden.",
    eyebrow: "Für Unternehmen",
    h1: "Registrieren Sie Ihren Betrieb kostenlos",
    lead: "Füllen Sie das Formular aus. Unser Team prüft Ihre Anfrage und schaltet Ihr Konto frei.",
    points: [
      ["Keine Fixkosten", "Registrierung und Präsenz auf der Plattform sind 100 % kostenlos."],
      ["Volle Kontrolle", "Sie entscheiden, welche Angebote Sie wann veröffentlichen."],
      ["Mehr Kunden", "Gewinnen Sie Urlauber und Einheimische für Ihre ruhigeren Zeiten."],
      ["Internationale Reichweite", "Wir präsentieren Ihren Betrieb in mehreren Sprachen – für Gäste aus ganz Europa."],
    ],
  },
  it: {
    title: "Registra gratis la tua attività su Vengapass",
    description: "Richiedi l'iscrizione della tua attività su Vengapass. È gratis, veloce e senza impegno. Esaminiamo la tua richiesta entro 24–48 ore.",
    eyebrow: "Per le attività",
    h1: "Registra gratis la tua attività",
    lead: "Compila il modulo: il nostro team valuta la richiesta e attiva il tuo account.",
    points: [
      ["Nessun costo fisso", "Registrazione e presenza sul sito gratuite al 100%."],
      ["Controllo totale", "Decidi tu quali offerte pubblicare e quando."],
      ["Più clienti", "Attira turisti e residenti nelle fasce orarie più tranquille."],
      ["Visibilità internazionale", "Mostriamo la tua attività in più lingue a clienti di tutta Europa."],
    ],
  },
  ru: {
    title: "Разместите своё заведение в Vengapass бесплатно",
    description: "Подайте заявку на размещение заведения в Vengapass. Бесплатно, быстро и без обязательств. Мы рассмотрим заявку в течение 24–48 часов.",
    eyebrow: "Для бизнеса",
    h1: "Бесплатная регистрация заведения в Vengapass",
    lead: "Заполните форму — мы рассмотрим заявку и активируем ваш аккаунт.",
    points: [
      ["Без фиксированных платежей", "Регистрация и размещение на сайте — 100 % бесплатно."],
      ["Полный контроль", "Вы сами решаете, какие предложения публиковать и когда."],
      ["Больше клиентов", "Привлекайте туристов и местных жителей в спокойные часы."],
      ["Международная аудитория", "Мы показываем ваше заведение на нескольких языках клиентам со всей Европы."],
    ],
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/registro-de-vendedor">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/registro-de-vendedor", title: T[lang].title, description: clip(T[lang].description) });
}

const CRUMB: Record<Lang, string> = { es: "Alta de negocio", en: "Become a partner", fr: "Devenir partenaire", de: "Partner werden", it: "Diventa partner", ru: "Стать партнёром" };
const CRUMB_PARENT: Record<Lang, string> = { es: "Para negocios", en: "For businesses", fr: "Professionnels", de: "Für Unternehmen", it: "Per le aziende", ru: "Для бизнеса" };

export default async function VendorSignup({ params }: PageProps<"/[lang]/registro-de-vendedor">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const bizLinks = [
    { href: lp(lang, "/para-negocios"), label: COMMON[lang].forBusinesses },
    ...landingLinks(lang, ["captar-turistas-para-tu-negocio-tenerife", "marketing-restaurantes-tenerife", "alternativa-groupon-tenerife"], 3),
  ];
  const cats = allCategories(lang).map((c) => ({ slug: c.slug, name: c.name }));
  return (
    <>
      <div className="container-x pt-4"><Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: COMMON[lang].crumbHome }, { href: lp(lang, "/para-negocios"), label: CRUMB_PARENT[lang] }, { label: CRUMB[lang] }]} /></div>
      <section className="bg-grain">
      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{t.h1}</h1>
          <p className="mt-4 text-lg text-black/65">{t.lead}</p>
          <ul className="mt-8 space-y-4">
            {t.points.map(([h, d]) => (
              <li key={h} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-4" /></span>
                <span><b>{h}.</b> <span className="text-black/60">{d}</span></span>
              </li>
            ))}
          </ul>
          {/* B2B cross-links: the B2B hub and the business landings. */}
          <p className="mt-8 text-xs font-bold uppercase tracking-wider text-black/45">{COMMON[lang].moreForBiz}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {bizLinks.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="chip bg-white py-2 text-sm text-ink ring-1 ring-black/10 hover:ring-brand-300">{x.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <VendorSignupForm categories={cats} />
      </div>
    </section>
    </>
  );
}
