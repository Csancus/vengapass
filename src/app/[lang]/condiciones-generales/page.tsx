import type { Metadata } from "next";
import { LegalDoc, legalMeta } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/condiciones-generales">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return legalMeta("condiciones-generales", lang);
}

export default async function Page({ params }: PageProps<"/[lang]/condiciones-generales">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="condiciones-generales" lang={lang} />;
}
