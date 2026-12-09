import type { Metadata } from "next";
import { Top10IndexPage } from "@/components/places/top10-pages";
import type { Lang } from "@/lib/i18n/config";
import { top10IndexMeta } from "@/lib/places/meta";

// /tenerife/top-10: index of the top-10 pages. A static segment, so it wins over /tenerife/[zona].

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/top-10">): Promise<Metadata> {
  const { lang } = await params;
  return top10IndexMeta(lang as Lang);
}

export default async function Top10Index({ params }: PageProps<"/[lang]/tenerife/top-10">) {
  const { lang } = await params;
  return <Top10IndexPage lang={lang as Lang} />;
}
