import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { OG_LOCALE, type Lang } from "@/lib/i18n/config";
import { postsFor } from "@/lib/i18n/localize";
import { alternates, lp } from "@/lib/i18n/paths";
import { fmtDate } from "@/lib/queries";

const T = {
  es: {
    title: "Guías de Tenerife: qué hacer, dónde comer y consejos locales",
    description: "Guías escritas por locales: rutas, gastronomía, actividades y consejos para disfrutar Tenerife pagando menos.",
    home: "Inicio",
    crumb: "Guías",
    h1: "Guías de Tenerife",
    intro: "Consejos de gente de aquí para aprovechar la isla.",
  },
  en: {
    title: "Tenerife guides: things to do, where to eat and local tips",
    description: "Guides written by locals: routes, food, activities and tips to enjoy Tenerife and pay less.",
    home: "Home",
    crumb: "Guides",
    h1: "Tenerife guides",
    intro: "Tips from people who live here, to make the most of the island.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return { title: t.title, description: t.description, alternates: alternates(lang, "/blog"), openGraph: { locale: OG_LOCALE[lang] } };
}

export default async function Blog({ params }: PageProps<"/[lang]/blog">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const [first, ...rest] = postsFor(lang);
  return (
    <div className="container-x py-10">
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
      <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{t.h1}</h1>
      <p className="mt-3 max-w-2xl text-black/60">{t.intro}</p>

      <Link href={lp(lang, `/blog/${first.esSlug}`)} className="group mt-10 grid overflow-hidden rounded-[2rem] bg-mist md:grid-cols-2">
        <div className="relative aspect-[16/10] md:aspect-auto">
          <Image src={first.image} alt={first.title} fill priority sizes="50vw" className="object-cover" />
        </div>
        <div className="p-8 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{first.category}</p>
          <h2 className="mt-2 text-3xl font-extrabold group-hover:text-brand-600">{first.title}</h2>
          <p className="mt-3 text-black/60">{first.excerpt}</p>
          <p className="mt-6 text-xs text-black/45">{fmtDate(first.date, lang)} · {first.readingMinutes} min</p>
        </div>
      </Link>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.esSlug} href={lp(lang, `/blog/${p.esSlug}`)} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover transition group-hover:scale-105" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>
            <h2 className="mt-1 text-lg font-bold group-hover:text-brand-600">{p.title}</h2>
            <p className="mt-1 text-sm text-black/55">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
