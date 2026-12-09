import type { Metadata } from "next";
import { LegalDoc, legalMeta } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/politica-de-privacidad">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return legalMeta("politica-de-privacidad", lang);
}

export default async function Page({ params }: PageProps<"/[lang]/politica-de-privacidad">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="politica-de-privacidad" lang={lang} />;
}
