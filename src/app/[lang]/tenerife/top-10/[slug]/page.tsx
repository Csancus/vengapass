import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Top10Page } from "@/components/places/top10-pages";
import type { Lang } from "@/lib/i18n/config";
import { topicBySlug, topicSlug, topicsWithText } from "@/lib/places/data";
import { topMeta } from "@/lib/places/meta";

// /tenerife/top-10/<slug>: the slug is translated per language (content/top10/topics.json), so each
// language generates its own slugs. Languages without their own file show the fallback text, noindex.

export const dynamicParams = false;
// Related blog guides come from the blog store; refresh hourly without a redeploy.
export const revalidate = 3600;
export const generateStaticParams = async ({ params }: { params: Promise<{ lang: string }> | { lang: string } }) => {
  const { lang } = await params;
  return topicsWithText().map((t) => ({ slug: topicSlug(t, lang as Lang) }));
};

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/top-10/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = topicBySlug(lang as Lang, slug);
  return t ? topMeta(lang as Lang, t.key) : {};
}

export default async function Top10({ params }: PageProps<"/[lang]/tenerife/top-10/[slug]">) {
  const { lang, slug } = await params;
  const t = topicBySlug(lang as Lang, slug);
  if (!t) notFound();
  return <Top10Page lang={lang as Lang} topicKey={t.key} />;
}
