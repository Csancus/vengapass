import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Mail, MessageCircle, Store } from "lucide-react";
import { SocialIcon } from "@/components/social";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";
import { ContactForm } from "./form";

const T = {
  es: {
    title: "Contacto y atención al cliente",
    crumb: "Contacto",
    desc: "Escríbenos si tienes dudas sobre un bono, un pedido o quieres sumar tu negocio a Vengapass en Tenerife.",
    h1: "Contacta con nosotros",
    intro: "¿Dudas con un bono o un pedido? ¿Quieres vender tu negocio en Vengapass? Escríbenos y te respondemos.",
    home: "Inicio",
    emailH: "Contacta por email",
    waH: "WhatsApp",
    waSoon: "Muy pronto también por WhatsApp.",
    waOpen: "Abrir WhatsApp",
    bizH: "¿Tienes un negocio?",
    bizP: "Si ya lo tienes claro, el registro tarda 3 minutos.",
    bizCta: "Registrar mi negocio",
  },
  en: {
    title: "Contact us and customer support",
    crumb: "Contact",
    desc: "Get in touch about a voucher or an order, or to add your business to Vengapass in Tenerife.",
    h1: "Contact us",
    intro: "Questions about a voucher or an order? Want to sell your business on Vengapass? Write to us and we will reply.",
    home: "Home",
    emailH: "Contact us by email",
    waH: "WhatsApp",
    waSoon: "WhatsApp is coming soon.",
    waOpen: "Open WhatsApp",
    bizH: "Own a business?",
    bizP: "If you are ready, signing up takes 3 minutes.",
    bizCta: "List my business",
  },
  fr: {
    title: "Nous contacter : service client",
    crumb: "Contact",
    desc: "Contactez-nous pour une question sur un bon ou une commande, ou pour ajouter votre établissement à Vengapass à Tenerife.",
    h1: "Contactez-nous",
    intro: "Une question sur un bon ou une commande ? Vous souhaitez proposer votre établissement sur Vengapass ? Écrivez-nous, nous vous répondrons avec plaisir.",
    home: "Accueil",
    emailH: "Contactez-nous par e-mail",
    waH: "WhatsApp",
    waSoon: "Bientôt disponible aussi sur WhatsApp.",
    waOpen: "Ouvrir WhatsApp",
    bizH: "Vous avez un établissement ?",
    bizP: "L’inscription ne vous prendra que 3 minutes.",
    bizCta: "Inscrire mon établissement",
  },
  de: {
    title: "Kontakt und Kundenservice",
    crumb: "Kontakt",
    desc: "Schreib uns bei Fragen zu einem Gutschein oder einer Bestellung – oder wenn du deinen Betrieb auf Teneriffa bei Vengapass anbieten möchtest.",
    h1: "Kontakt aufnehmen",
    intro: "Fragen zu einem Gutschein oder einer Bestellung? Du möchtest deinen Betrieb auf Vengapass anbieten? Schreib uns, wir helfen dir gern weiter.",
    home: "Startseite",
    emailH: "Kontakt per E-Mail",
    waH: "WhatsApp",
    waSoon: "Bald auch per WhatsApp erreichbar.",
    waOpen: "WhatsApp öffnen",
    bizH: "Du hast einen Betrieb?",
    bizP: "Wenn du so weit bist: Die Anmeldung dauert nur 3 Minuten.",
    bizCta: "Meinen Betrieb registrieren",
  },
  it: {
    title: "Contatti e assistenza clienti",
    crumb: "Contatti",
    desc: "Scrivici per domande su un buono o un ordine, o per aggiungere la tua attività a Vengapass a Tenerife.",
    h1: "Contattaci",
    intro: "Hai domande su un buono o un ordine? Vuoi proporre la tua attività su Vengapass? Scrivici: ti risponderemo volentieri.",
    home: "Home",
    emailH: "Contattaci via email",
    waH: "WhatsApp",
    waSoon: "Presto anche su WhatsApp.",
    waOpen: "Apri WhatsApp",
    bizH: "Hai un'attività?",
    bizP: "Per registrarti bastano 3 minuti.",
    bizCta: "Registra la mia attività",
  },
  ru: {
    title: "Контакты и поддержка клиентов",
    crumb: "Контакты",
    desc: "Напишите нам, если у вас вопрос по купону или заказу или вы хотите разместить своё заведение на Тенерифе в Vengapass.",
    h1: "Свяжитесь с нами",
    intro: "Вопрос по купону или заказу? Хотите продавать предложения своего заведения на Vengapass? Напишите нам — мы обязательно ответим.",
    home: "Главная",
    emailH: "Напишите нам на почту",
    waH: "WhatsApp",
    waSoon: "Скоро можно будет написать и в WhatsApp.",
    waOpen: "Открыть WhatsApp",
    bizH: "У вас есть заведение?",
    bizP: "Регистрация займёт всего 3 минуты.",
    bizCta: "Зарегистрировать заведение",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/contacto", title: T[lang].title, description: clip(T[lang].desc) });
}

export default async function Contact({ params, searchParams }: PageProps<"/[lang]/contacto">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const sp = await searchParams;
  const kind = typeof sp.tipo === "string" ? sp.tipo : undefined;
  return (
    <section className="bg-grain">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: t.title, url: `${SITE.url}${lp(lang, "/contacto")}`, inLanguage: lang }} />
      <div className="container-x py-12 lg:py-16">
        <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h1 className="text-4xl font-extrabold">{t.h1}</h1>
            <p className="mt-2 mb-6 text-black/60">{t.intro}</p>
            <ContactForm defaultKind={kind} />
          </div>
          <aside className="space-y-4">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <Mail className="size-6 text-brand-600" />
              <h2 className="mt-2 font-display font-bold">{t.emailH}</h2>
              <a href={`mailto:${SITE.email}`} className="text-brand-700 underline underline-offset-2">{SITE.email}</a>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <MessageCircle className="size-6 text-[#128c4b]" />
              <h2 className="mt-2 font-display font-bold">{t.waH}</h2>
              {SITE.whatsapp ? (
                <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="text-brand-700 underline underline-offset-2">
                  {t.waOpen}
                </a>
              ) : (
                <p className="text-sm text-black/55">{t.waSoon}</p>
              )}
            </div>
            {(SITE.instagram || SITE.facebook) && (
              <div className="flex flex-wrap gap-2 rounded-3xl bg-white p-6 ring-1 ring-black/5" data-testid="contact-social">
                {SITE.instagram && <a href={SITE.instagram} target="_blank" rel="noopener me" className="btn-ghost btn-sm"><SocialIcon kind="instagram" className="size-4" /> Instagram</a>}
                {SITE.facebook && <a href={SITE.facebook} target="_blank" rel="noopener me" className="btn-ghost btn-sm"><SocialIcon kind="facebook" className="size-4" /> Facebook</a>}
              </div>
            )}
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-magenta-500 p-6 text-white">
              <Store className="size-6" />
              <h2 className="mt-2 font-display font-bold">{t.bizH}</h2>
              <p className="text-sm text-white/85">{t.bizP}</p>
              <Link href={lp(lang, "/registro-de-vendedor")} className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700">
                {t.bizCta}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
