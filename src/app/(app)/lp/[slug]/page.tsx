import { clip } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lock } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { LangProvider } from "@/components/lang";
import { Logo } from "@/components/ui";
import { IMG } from "@/lib/data/catalog";
import { filterOffers } from "@/lib/queries";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { VendorSignupForm } from "@/app/[lang]/registro-de-vendedor/form";
import { adLandings, getAdLanding } from "./data";

const UI: Record<Lang, { secure: string; all: string; terms: string; privacy: string }> = {
  es: { secure: "Pago seguro", all: "Ver todas las ofertas", terms: "Condiciones", privacy: "Privacidad" },
  en: { secure: "Secure payment", all: "See all deals", terms: "Terms", privacy: "Privacy" },
  fr: { secure: "Paiement sécurisé", all: "Voir toutes les offres", terms: "Conditions", privacy: "Confidentialité" },
  de: { secure: "Sichere Zahlung", all: "Alle Angebote ansehen", terms: "AGB", privacy: "Datenschutz" },
  it: { secure: "Pagamento sicuro", all: "Vedi tutte le offerte", terms: "Condizioni", privacy: "Privacy" },
  ru: { secure: "Безопасная оплата", all: "Все предложения", terms: "Условия", privacy: "Конфиденциальность" },
};

export const dynamicParams = false;
export const generateStaticParams = () => adLandings.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<"/lp/[slug]">): Promise<Metadata> {
  const l = getAdLanding((await params).slug);
  if (!l) return {};
  return { title: l.h1, description: clip(l.sub), robots: { index: false, follow: false } };
}

export default async function AdLandingPage({ params }: PageProps<"/lp/[slug]">) {
  const l = getAdLanding((await params).slug);
  if (!l) notFound();
  const list = l.kind === "b2c" ? filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags }).slice(0, 8) : [];
  const t = UI[l.lang];
  return (
    <LangProvider lang={l.lang}>
    <div lang={l.lang} className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between">
        <Logo className="h-8" />
        {l.kind === "b2c" && <span className="hidden items-center gap-1.5 text-xs text-black/55 sm:flex"><Lock className="size-3.5" /> {t.secure}</span>}
      </header>

      <section className="bg-grain">
        <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="chip bg-white text-magenta-500 shadow-card">{l.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-6xl">{l.h1}</h1>
            <p className="mt-4 text-lg text-black/65">{l.sub}</p>
            <ul className="mt-6 space-y-2">
              {l.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 font-medium"><Check className="size-5 text-emerald-600" />{b}</li>
              ))}
            </ul>
            <a href={l.kind === "b2c" ? "#ofertas" : "#alta"} className="btn-primary mt-8 px-8 py-4 text-base">{l.cta}</a>
          </div>
          {l.kind === "b2b" ? (
            <div id="alta"><VendorSignupForm /></div>
          ) : (
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-lift lg:block">
              <Image src={list[0]?.images[0] ?? IMG.teide} alt="" fill priority sizes="50vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {l.kind === "b2c" && (
        <section id="ofertas" className="container-x py-12">
          <OfferGrid offers={list} priorityFirst lang={l.lang} />
          <div className="mt-10 text-center">
            <Link href={lp(l.lang, "/tienda")} className="btn-ghost">{t.all}</Link>
          </div>
        </section>
      )}

      <footer className="border-t border-black/5 py-6 text-center text-xs text-black/45">
        © Vengapass · <Link href={lp(l.lang, "/condiciones-generales")} className="underline">{t.terms}</Link> · <Link href={lp(l.lang, "/politica-de-privacidad")} className="underline">{t.privacy}</Link>
      </footer>
    </div>
    </LangProvider>
  );
}
