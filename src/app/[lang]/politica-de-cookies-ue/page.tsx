import type { Metadata } from "next";
import { LegalDoc, legalTitle } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";

export async function generateMetadata({ params }: PageProps<"/[lang]/politica-de-cookies-ue">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: legalTitle("politica-de-cookies-ue", lang), robots: { index: false, follow: true }, alternates: alternates(lang, "/politica-de-cookies-ue") };
}

export default async function Page({ params }: PageProps<"/[lang]/politica-de-cookies-ue">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="politica-de-cookies-ue" lang={lang} />;
}
