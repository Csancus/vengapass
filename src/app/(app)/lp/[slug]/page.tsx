import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lock, Star } from "lucide-react";
import { OfferGrid } from "@/components/offer-card";
import { LangProvider } from "@/components/lang";
import { Logo } from "@/components/ui";
import { IMG } from "@/lib/data/catalog";
import { filterOffers } from "@/lib/queries";
import { VendorSignupForm } from "@/app/[lang]/registro-de-vendedor/form";
import { adLandings, getAdLanding } from "./data";

export const dynamicParams = false;
export const generateStaticParams = () => adLandings.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<"/lp/[slug]">): Promise<Metadata> {
  const l = getAdLanding((await params).slug);
  if (!l) return {};
  return { title: l.h1, description: l.sub, robots: { index: false, follow: false } };
}

export default async function AdLandingPage({ params }: PageProps<"/lp/[slug]">) {
  const l = getAdLanding((await params).slug);
  if (!l) notFound();
  const list = l.kind === "b2c" ? filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags }).slice(0, 8) : [];
  const en = l.lang === "en";
  return (
    <div lang={l.lang} className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between">
        <Logo className="h-8" />
        <span className="hidden items-center gap-1.5 text-xs text-black/55 sm:flex"><Lock className="size-3.5" /> {en ? "Secure payment" : "Pago seguro"}</span>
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
            {l.kind === "b2c" && <a href="#ofertas" className="btn-primary mt-8 px-8 py-4 text-base">{l.cta}</a>}
            <p className="mt-6 flex items-center gap-1 text-sm text-black/55">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-amber-400 text-amber-400" />)}
              <span className="ml-1">{en ? "4.8/5 from buyers" : "4,8/5 según compradores"}</span>
            </p>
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
          <LangProvider lang={en ? "en" : "es"}><OfferGrid offers={list} priorityFirst lang={en ? "en" : "es"} /></LangProvider>
          <div className="mt-10 text-center">
            <Link href="/tienda" className="btn-ghost">{en ? "See all deals" : "Ver todas las ofertas"}</Link>
          </div>
        </section>
      )}

      <footer className="border-t border-black/5 py-6 text-center text-xs text-black/45">
        © Vengapass · <Link href="/condiciones-generales" className="underline">{en ? "Terms" : "Condiciones"}</Link> · <Link href="/aviso-legal" className="underline">{en ? "Privacy" : "Privacidad"}</Link>
      </footer>
    </div>
  );
}
