import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ShieldAlert } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { contractTemplate } from "@/lib/partners/contract";
import { findApplicationByToken } from "@/lib/partners/store";
import { CONTRACT_LINK_TTL_DAYS, linkExpired } from "@/lib/partners/lifecycle";
import { SignForm } from "./sign-form";

export const dynamic = "force-dynamic";

const T = {
  es: { title: "Finalizar registro", restricted: "Acceso restringido", restrictedP: "Este formulario solo puede abrirse desde el enlace enviado a tu correo electrónico. Si el enlace ya se usó, tu cuenta ya está activa: entra con tu email.", login: "Acceder", contact: "Contactar con soporte", expired: "El enlace ha caducado", expiredP: `Por seguridad, el enlace para firmar el contrato solo es válido durante ${CONTRACT_LINK_TTL_DAYS} días. Pídenos uno nuevo y te lo enviamos al momento.`, ask: "Pedir un enlace nuevo", mailSubject: "Nuevo enlace para firmar el contrato" },
  en: { title: "Complete registration", restricted: "Restricted access", restrictedP: "This form can only be opened from the link sent to your email. If the link was already used, your account is active: log in with your email.", login: "Log in", contact: "Contact support", expired: "This link has expired", expiredP: `For security, the link to sign the agreement is only valid for ${CONTRACT_LINK_TTL_DAYS} days. Ask us for a new one and we will send it right away.`, ask: "Ask for a new link", mailSubject: "New link to sign the agreement" },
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
