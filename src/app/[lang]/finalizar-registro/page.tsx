import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { contractTemplate } from "@/lib/partners/contract";
import { findApplicationByToken } from "@/lib/partners/store";
import { SignForm } from "./sign-form";

export const dynamic = "force-dynamic";

const T = {
  es: { title: "Finalizar registro", restricted: "Acceso restringido", restrictedP: "Este formulario solo puede abrirse desde el enlace enviado a tu correo electrónico. Si el enlace ya se usó, tu cuenta ya está activa: entra con tu email.", login: "Acceder", contact: "Contactar con soporte" },
  en: { title: "Complete registration", restricted: "Restricted access", restrictedP: "This form can only be opened from the link sent to your email. If the link was already used, your account is active: log in with your email.", login: "Log in", contact: "Contact support" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/finalizar-registro">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, robots: { index: false, follow: false }, referrer: "no-referrer" };
}

export default async function CompleteRegistration({ params, searchParams }: PageProps<"/[lang]/finalizar-registro">) {
  const lang = (await params).lang as Lang;
  const { t: token } = (await searchParams) as { t?: string };
  const t = T[lang];
  const app = token ? await findApplicationByToken(token) : undefined;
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
