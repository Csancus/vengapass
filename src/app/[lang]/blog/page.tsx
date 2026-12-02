import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { Cover } from "@/components/cover";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { livePosts } from "@/lib/blog/store";
import { postPath, readingMinutes } from "@/lib/blog/types";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { SITE, fmtDate } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

const T = {
  es: {
    title: "Guías de Tenerife: qué hacer, dónde comer y consejos locales",
    description: "Guías escritas por locales: zonas, rutas, gastronomía, actividades y consejos para disfrutar Tenerife pagando menos.",
    home: "Inicio",
    crumb: "Guías",
    h1: "Guías de Tenerife",
    intro: "Consejos de gente de aquí para aprovechar la isla: qué hacer en cada zona, dónde comer y cómo organizar las excursiones.",
    read: (n: number) => `${n} min`,
    empty: "Pronto publicaremos las primeras guías.",
  },
  en: {
    title: "Tenerife guides: things to do, where to eat and local tips",
    description: "Guides written by locals: areas, routes, food, activities and tips to enjoy Tenerife and pay less.",
    home: "Home",
    crumb: "Guides",
    h1: "Tenerife guides",
    intro: "Tips from people who live here: what to do in each area, where to eat and how to plan your day trips.",
    read: (n: number) => `${n} min`,
    empty: "The first guides are coming soon.",
  },
};

// Posts change from the admin; revalidatePath() refreshes this page right away, the timer is a fallback.
export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/blog", title: T[lang].title, description: T[lang].description });
}

export default async function Blog({ params }: PageProps<"/[lang]/blog">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const posts = await livePosts(lang);
  const [first, ...rest] = posts;
  return (
    <div className="container-x py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: t.h1,
          url: `${SITE.url}${lp(lang, "/blog")}`,
          inLanguage: lang,
          blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}${postPath(p)}`, datePublished: p.publishedAt })),
        }}
      />
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{t.h1}</h1>
          <p className="mt-3 max-w-2xl text-black/60">{t.intro}</p>
        </div>
        <a href={`${lp(lang, "/blog")}/rss.xml`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/50 hover:text-brand-600"><Rss className="size-3.5" /> RSS</a>
      </div>

      {!first && <p className="mt-10 text-black/55">{t.empty}</p>}
      {first && (
        <Link href={postPath(first)} className="group mt-10 grid overflow-hidden rounded-[2rem] bg-mist md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto">
            <Cover src={first.coverUrl} alt={first.coverAlt} priority sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div className="p-8 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{first.category}</p>
            <h2 className="mt-2 text-3xl font-extrabold group-hover:text-brand-600">{first.title}</h2>
            <p className="mt-3 text-black/60">{first.excerpt}</p>
            <p className="mt-6 text-xs text-black/45">{fmtDate(first.publishedAt, lang)} · {t.read(readingMinutes(first.html))}</p>
          </div>
        </Link>
      )}

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.id} href={postPath(p)} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Cover src={p.coverUrl} alt={p.coverAlt} sizes="(max-width:768px) 100vw, 33vw" className="transition group-hover:scale-105" />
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
