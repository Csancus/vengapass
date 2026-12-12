import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { Cover } from "@/components/cover";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { RelatedLinks } from "@/components/listing";
import { exploreGroups } from "@/lib/links";
import { blogLangs, livePosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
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
    listH2: "Últimas guías de Tenerife",
    intro: "Consejos de gente de aquí para aprovechar la isla: qué hacer en cada zona, dónde comer y cómo organizar las excursiones.",
    read: (n: number) => `${n} min`,
    empty: "Pronto publicaremos las primeras guías.",
    fallbackNote: "Todavía no hay guías en este idioma. Mientras tanto, estas son nuestras guías en inglés.",
  },
  en: {
    title: "Tenerife guides: things to do, where to eat and local tips",
    description: "Guides written by locals: areas, routes, food, activities and tips to enjoy Tenerife and pay less.",
    home: "Home",
    crumb: "Guides",
    h1: "Tenerife guides",
    listH2: "Latest Tenerife guides",
    intro: "Tips from people who live here: what to do in each area, where to eat and how to plan your day trips.",
    read: (n: number) => `${n} min`,
    empty: "The first guides are coming soon.",
    fallbackNote: "There are no guides in this language yet. In the meantime, here are our guides in English.",
  },
  fr: {
    title: "Guides de Tenerife : que faire, où manger et conseils locaux",
    description: "Des guides écrits par des locaux : zones, itinéraires, gastronomie, activités et astuces pour profiter de Tenerife en dépensant moins.",
    home: "Accueil",
    crumb: "Guides",
    h1: "Guides de Tenerife",
    listH2: "Derniers guides de Tenerife",
    intro: "Les conseils de ceux qui vivent ici pour profiter pleinement de l’île : que faire dans chaque zone, où manger et comment organiser vos excursions.",
    read: (n: number) => `${n} min`,
    empty: "Les premiers guides arrivent bientôt.",
    fallbackNote: "Nos guides en français arrivent bientôt. En attendant, voici nos guides en anglais.",
  },
  de: {
    title: "Teneriffa-Reiseführer: Ausflüge, Restaurants, Insidertipps",
    description: "Von Einheimischen geschrieben: Regionen, Routen, Essen, Aktivitäten und Tipps, um Teneriffa zu genießen und dabei zu sparen.",
    home: "Startseite",
    crumb: "Reiseführer",
    h1: "Teneriffa-Reiseführer",
    listH2: "Neueste Teneriffa-Reiseführer",
    intro: "Tipps von Leuten, die hier leben: was du in jeder Region unternehmen kannst, wo du gut isst und wie du deine Ausflüge planst.",
    read: (n: number) => `${n} Min.`,
    empty: "Die ersten Reiseführer erscheinen in Kürze.",
    fallbackNote: "Auf Deutsch gibt es noch keine Reiseführer. Bis dahin findest du hier unsere Reiseführer auf Englisch.",
  },
  it: {
    title: "Guide di Tenerife: cosa fare, dove mangiare, consigli",
    description: "Guide scritte da chi vive qui: zone, itinerari, cucina, attività e consigli per goderti Tenerife spendendo meno.",
    home: "Home",
    crumb: "Guide",
    h1: "Guide di Tenerife",
    listH2: "Le ultime guide di Tenerife",
    intro: "I consigli di chi vive sull'isola per godersela al meglio: cosa fare in ogni zona, dove mangiare e come organizzare le escursioni.",
    read: (n: number) => `${n} min`,
    empty: "Presto pubblicheremo le prime guide.",
    fallbackNote: "Non ci sono ancora guide in italiano. Nel frattempo, ecco le nostre guide in inglese.",
  },
  ru: {
    title: "Путеводители по Тенерифе: досуг, еда и советы местных",
    description: "Путеводители от местных жителей: районы, маршруты, кухня, развлечения и советы, как отдохнуть на Тенерифе и сэкономить.",
    home: "Главная",
    crumb: "Путеводители",
    h1: "Путеводители по Тенерифе",
    listH2: "Новые путеводители по Тенерифе",
    intro: "Советы от тех, кто здесь живёт: чем заняться в каждом районе, где поесть и как спланировать поездки по острову.",
    read: (n: number) => `${n} мин`,
    empty: "Скоро мы опубликуем первые путеводители.",
    fallbackNote: "Путеводителей на русском пока нет. Тем временем предлагаем наши путеводители на английском.",
  },
};

// Posts change from the admin; revalidatePath() refreshes this page right away, the timer is a fallback.
export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  // Languages without posts show the English list: noindex there, and hreflang lists only languages with posts.
  return pageMeta({ lang, esPath: "/blog", langs: await blogLangs(), title: T[lang].title, description: T[lang].description });
}

export default async function Blog({ params }: PageProps<"/[lang]/blog">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const own = await livePosts(lang);
  // No posts in this language yet: show the English guides (links go to /en/blog/…) with a short note.
  const fallback = !own.length && lang !== "en" && lang !== "es";
  const posts = fallback ? await livePosts("en") : own;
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

      {fallback && first && <p className="mt-8 rounded-2xl bg-brand-50 px-5 py-4 text-sm text-brand-700">{t.fallbackNote}</p>}
      {first && <h2 className="mt-10 font-display text-sm font-bold uppercase tracking-wider text-black/45">{t.listH2}</h2>}
      {!first && <p className="mt-10 text-black/55">{t.empty}</p>}
      {first && (
        <Link href={postPath(first)} className="group mt-4 grid overflow-hidden rounded-[2rem] bg-mist md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto">
            <Cover src={first.coverUrl} alt={first.coverAlt} priority sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div className="p-8 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{first.category}</p>
            <h3 className="mt-2 text-3xl font-extrabold group-hover:text-brand-600">{first.title}</h3>
            <p className="mt-3 text-black/60">{first.excerpt}</p>
            <p className="mt-6 text-xs text-black/45">{fmtDate(first.publishedAt, lang)} · {t.read(first.minutes)}</p>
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
            <h3 className="mt-1 text-lg font-bold group-hover:text-brand-600">{p.title}</h3>
            <p className="mt-1 text-sm text-black/55">{p.excerpt}</p>
            <p className="mt-2 text-xs text-black/45">{t.read(p.minutes)}</p>
          </Link>
        ))}
      </div>
      <RelatedLinks groups={exploreGroups(lang)} className="mt-14" />
    </div>
  );
}
