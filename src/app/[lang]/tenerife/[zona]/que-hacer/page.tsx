import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TodoPage } from "@/components/places/place-pages";
import type { Lang } from "@/lib/i18n/config";
import { placesWithText, todoText } from "@/lib/places/data";
import { todoMeta } from "@/lib/places/meta";

// /tenerife/<place>/que-hacer (en things-to-do, fr que-faire, de unternehmungen, it cosa-fare, ru chem-zanyatsya:
// next.config rewrites the localized segment). A static segment, so it wins over /tenerife/[zona]/[categoria].

export const dynamicParams = false;
// Related blog guides come from the blog store; refresh hourly without a redeploy.
export const revalidate = 3600;
export const generateStaticParams = () => placesWithText().filter((p) => todoText(p.slug, "es")).map((p) => ({ zona: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/tenerife/[zona]/que-hacer">): Promise<Metadata> {
  const { lang, zona } = await params;
  return todoMeta(lang as Lang, zona);
}

export default async function ThingsToDo({ params }: PageProps<"/[lang]/tenerife/[zona]/que-hacer">) {
  const { lang, zona } = await params;
  if (!todoText(zona, lang as Lang)) notFound();
  return <TodoPage lang={lang as Lang} slug={zona} />;
}
