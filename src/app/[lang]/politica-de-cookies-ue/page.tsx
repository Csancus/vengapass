import type { Metadata } from "next";
import { LegalDoc, legalMeta } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/politica-de-cookies-ue">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return legalMeta("politica-de-cookies-ue", lang);
}

export default async function Page({ params }: PageProps<"/[lang]/politica-de-cookies-ue">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="politica-de-cookies-ue" lang={lang} />;
}
