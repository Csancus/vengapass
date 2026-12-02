import type { Metadata } from "next";
import { LegalDoc, legalTitle } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";

export async function generateMetadata({ params }: PageProps<"/[lang]/aviso-legal">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: legalTitle("aviso-legal", lang), robots: { index: false, follow: true }, alternates: alternates(lang, "/aviso-legal") };
}

export default async function Page({ params }: PageProps<"/[lang]/aviso-legal">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="aviso-legal" lang={lang} />;
}
