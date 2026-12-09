import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs, DemoBadge, Stars } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { allVendors, getCategory, getZone, live } from "@/lib/queries";

const T = {
  es: {
    title: "Negocios colaboradores en Tenerife",
    description: "Restaurantes, spas, bares y empresas de actividades de Tenerife que ofrecen bonos con descuento en Vengapass.",
    home: "Inicio",
    crumb: "Negocios",
    h1: "Negocios colaboradores en Tenerife",
    listH2: "Restaurantes, spas y actividades: todos los negocios colaboradores",
    intro: "Empresas locales de Tenerife que publican sus ofertas en Vengapass.",
    offers: (n: number) => `${n} ofertas`,
  },
  en: {
    title: "Partner businesses in Tenerife",
    description: "Restaurants, spas, bars and activity companies in Tenerife that offer discount vouchers on Vengapass.",
    home: "Home",
    crumb: "Businesses",
    h1: "Partner businesses in Tenerife",
    listH2: "Restaurants, spas and activities: all our partner businesses",
    intro: "Local businesses in Tenerife that list their deals on Vengapass.",
    offers: (n: number) => (n === 1 ? "1 deal" : `${n} deals`),
  },
  fr: {
    title: "Établissements partenaires à Tenerife",
    description: "Restaurants, spas, bars et prestataires d’activités à Tenerife qui proposent des bons de réduction sur Vengapass.",
    home: "Accueil",
    crumb: "Établissements",
    h1: "Établissements partenaires à Tenerife",
    listH2: "Restaurants, spas et activités : tous nos établissements partenaires",
    intro: "Des adresses locales, partout à Tenerife, qui publient leurs offres sur Vengapass.",
    offers: (n: number) => (n <= 1 ? `${n} offre` : `${n} offres`),
  },
  de: {
    title: "Partnerbetriebe auf Teneriffa",
    description: "Restaurants, Spas, Bars und Aktivitätsanbieter auf Teneriffa, die bei Vengapass Rabattgutscheine anbieten.",
    home: "Startseite",
    crumb: "Anbieter",
    h1: "Partnerbetriebe auf Teneriffa",
    listH2: "Restaurants, Spas und Aktivitäten: alle unsere Partnerbetriebe",
    intro: "Lokale Betriebe auf Teneriffa, die ihre Angebote bei Vengapass veröffentlichen.",
    offers: (n: number) => (n === 1 ? "1 Angebot" : `${n} Angebote`),
  },
  it: {
    title: "Attività partner a Tenerife",
    description: "Ristoranti, spa, bar e organizzatori di esperienze a Tenerife che offrono buoni sconto su Vengapass.",
    home: "Home",
    crumb: "Attività",
    h1: "Attività partner a Tenerife",
    listH2: "Ristoranti, spa ed esperienze: tutte le nostre attività partner",
    intro: "Locali e attività di tutta Tenerife che pubblicano le loro offerte su Vengapass.",
    offers: (n: number) => (n === 1 ? "1 offerta" : `${n} offerte`),
  },
  ru: {
    title: "Заведения-партнёры на Тенерифе",
    description: "Рестораны, спа, бары и организаторы развлечений на Тенерифе, которые предлагают купоны со скидкой на Vengapass.",
    home: "Главная",
    crumb: "Заведения",
    h1: "Заведения-партнёры на Тенерифе",
    listH2: "Рестораны, спа и развлечения: все наши заведения-партнёры",
    intro: "Местные заведения Тенерифе, которые публикуют свои предложения на Vengapass.",
    offers: (n: number) =>
      `${n} ${n % 10 === 1 && n % 100 !== 11 ? "предложение" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "предложения" : "предложений"}`,
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/negocios">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return pageMeta({ lang, esPath: "/negocios", title: t.title, description: clip(t.description) });
}

export default async function VendorsIndex({ params }: PageProps<"/[lang]/negocios">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const active = allVendors(lang).filter((v) => v.status === "activo");
  const offers = live(lang);
  return (
    <div className="container-x py-10">
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
      <h1 className="mt-4 text-4xl font-extrabold">{t.h1}</h1>
      <p className="mt-3 max-w-2xl text-black/60">{t.intro}</p>
      <h2 className="mt-10 text-2xl font-extrabold">{t.listH2}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {active.map((v) => {
          const n = offers.filter((o) => o.vendor === v.slug).length;
          return (
            <Link key={v.slug} href={lp(lang, `/vendors/${v.slug}`)} className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-lg font-extrabold text-white">
                {v.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-display font-bold">{v.name} {v.demo && <DemoBadge />}</span>
                <span className="block text-xs text-black/50">{getCategory(v.category, lang)?.name} · {getZone(v.zone, lang)?.name}</span>
                <span className="mt-1 flex items-center gap-3 text-xs"><Stars value={v.rating} reviews={v.reviews} lang={lang} /> <span className="text-black/50">{t.offers(n)}</span></span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
