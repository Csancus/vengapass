import type { Metadata } from "next";
import { IslandHubPage } from "@/components/places/top10-pages";
import type { Lang } from "@/lib/i18n/config";
import { islandMeta } from "@/lib/places/meta";

// /tenerife (de: /de/teneriffa): island hub of the Places section (docs/places-spec.md).

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife">): Promise<Metadata> {
  const { lang } = await params;
  return islandMeta(lang as Lang);
}

export default async function IslandPage({ params }: PageProps<"/[lang]/tenerife">) {
  const { lang } = await params;
  return <IslandHubPage lang={lang as Lang} />;
}
