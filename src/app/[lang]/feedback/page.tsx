import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { allVendors } from "@/lib/queries";
import { FeedbackForm } from "./form";

export const dynamic = "force-dynamic";

const T = {
  es: { title: "Opina sobre tu experiencia", desc: "Cuéntanos qué tal fue tu experiencia con un bono de Vengapass.", h1: "¿Qué tal fue?", p: "Tu opinión ayuda a otros viajeros y a los negocios a mejorar. La revisamos antes de publicarla." },
  en: { title: "Rate your experience", desc: "Tell us how your Vengapass voucher experience went.", h1: "How was it?", p: "Your review helps other travellers and helps businesses improve. We check it before publishing." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/feedback">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].desc, alternates: alternates(lang, "/feedback"), robots: { index: false } };
}

export default async function FeedbackPage({ params, searchParams }: PageProps<"/[lang]/feedback">) {
  const lang = (await params).lang as Lang;
  const sp = (await searchParams) as { negocio?: string; pedido?: string };
  const t = T[lang];
  const vendors = allVendors(lang).filter((v) => v.status === "activo").map((v) => ({ slug: v.slug, name: v.name })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section className="container-x max-w-2xl py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t.h1}</h1>
      <p className="mt-2 text-black/60">{t.p}</p>
      <FeedbackForm vendors={vendors} vendor={sp.negocio} orderId={sp.pedido} />
    </section>
  );
}
