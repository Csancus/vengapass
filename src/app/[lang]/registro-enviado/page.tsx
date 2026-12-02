import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileSignature, MailCheck, SearchCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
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
};
const ICONS = [SearchCheck, MailCheck, FileSignature];

export async function generateMetadata({ params }: PageProps<"/[lang]/registro-enviado">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, robots: { index: false } };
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
