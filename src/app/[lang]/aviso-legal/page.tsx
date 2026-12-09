import type { Metadata } from "next";
import { LegalDoc, legalMeta } from "@/components/legal-doc";
import type { Lang } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/aviso-legal">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return legalMeta("aviso-legal", lang);
}

export default async function Page({ params }: PageProps<"/[lang]/aviso-legal">) {
  const lang = (await params).lang as Lang;
  return <LegalDoc file="aviso-legal" lang={lang} />;
}
