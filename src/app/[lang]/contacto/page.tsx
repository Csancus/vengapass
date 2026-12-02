import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Store } from "lucide-react";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";
import { ContactForm } from "./form";

const T = {
  es: {
    title: "Contacto",
    desc: "Escríbenos si tienes dudas sobre un bono, un pedido o quieres sumar tu negocio a Vengapass en Tenerife.",
    h1: "Hablemos",
    intro: "¿Dudas con un bono o un pedido? ¿Quieres vender tu negocio en Vengapass? Escríbenos y te respondemos.",
    home: "Inicio",
    emailH: "Email",
    waH: "WhatsApp",
    waSoon: "Muy pronto también por WhatsApp.",
    waOpen: "Abrir WhatsApp",
    bizH: "¿Tienes un negocio?",
    bizP: "Si ya lo tienes claro, el registro tarda 3 minutos.",
    bizCta: "Registrar mi negocio",
  },
  en: {
    title: "Contact",
    desc: "Get in touch about a voucher or an order, or to add your business to Vengapass in Tenerife.",
    h1: "Get in touch",
    intro: "Questions about a voucher or an order? Want to sell your business on Vengapass? Write to us and we will reply.",
    home: "Home",
    emailH: "Email",
    waH: "WhatsApp",
    waSoon: "WhatsApp is coming soon.",
    waOpen: "Open WhatsApp",
    bizH: "Own a business?",
    bizP: "If you are ready, signing up takes 3 minutes.",
    bizCta: "List my business",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].desc, alternates: alternates(lang, "/contacto"), openGraph: { locale: OG_LOCALE[lang] } };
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
        <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.title }]} />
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
