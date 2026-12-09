import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { clsx } from "clsx";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, Empty } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { allCategories, allZones, filterOffers } from "@/lib/queries";

const T = {
  es: {
    title: "Todas las ofertas de Tenerife",
    description: "Explora todos los bonos de descuento de Vengapass en Tenerife. Filtra por categoría, zona y precio.",
    home: "Inicio",
    crumb: "Ofertas",
    results: (q: string) => `Resultados para «${q}»`,
    all: "Todas las ofertas de Tenerife",
    count: (n: number) => (n === 1 ? "1 oferta con descuento ahora mismo" : `${n} ofertas con descuento ahora mismo`),
    searchPh: "Buscar…",
    search: "Buscar",
    filters: "Filtros",
    allCats: "Todas",
    wholeIsland: "Toda la isla",
    none: "No hemos encontrado ofertas",
    tryOther: "Prueba con otra búsqueda o ",
    clear: "quita los filtros",
    sorts: [
      { v: "", l: "Recomendadas" },
      { v: "descuento", l: "Mayor descuento" },
      { v: "precio-asc", l: "Precio: menor" },
      { v: "precio-desc", l: "Precio: mayor" },
      { v: "nuevas", l: "Novedades" },
    ],
  },
  en: {
    title: "All deals in Tenerife",
    description: "Browse all Vengapass discount vouchers in Tenerife. Filter by category, area and price.",
    home: "Home",
    crumb: "Deals",
    results: (q: string) => `Results for “${q}”`,
    all: "All Tenerife deals",
    count: (n: number) => (n === 1 ? "1 discounted deal right now" : `${n} discounted deals right now`),
    searchPh: "Search…",
    search: "Search",
    filters: "Filters",
    allCats: "All",
    wholeIsland: "Whole island",
    none: "No deals found",
    tryOther: "Try another search or ",
    clear: "clear the filters",
    sorts: [
      { v: "", l: "Recommended" },
      { v: "descuento", l: "Biggest discount" },
      { v: "precio-asc", l: "Price: low to high" },
      { v: "precio-desc", l: "Price: high to low" },
      { v: "nuevas", l: "Newest" },
    ],
  },
  fr: {
    title: "Toutes les offres et réductions à Tenerife",
    description: "Tous les bons de réduction Vengapass à Tenerife : restaurants, spa, activités et sorties. Filtrez par catégorie, zone et prix.",
    home: "Accueil",
    crumb: "Offres",
    results: (q: string) => `Résultats pour « ${q} »`,
    all: "Toutes les offres à Tenerife",
    count: (n: number) => (n <= 1 ? `${n} offre à prix réduit en ce moment` : `${n} offres à prix réduit en ce moment`),
    searchPh: "Rechercher…",
    search: "Rechercher",
    filters: "Filtres",
    allCats: "Toutes",
    wholeIsland: "Toute l’île",
    none: "Aucune offre trouvée",
    tryOther: "Essayez une autre recherche ou ",
    clear: "supprimez les filtres",
    sorts: [
      { v: "", l: "Recommandées" },
      { v: "descuento", l: "Plus forte réduction" },
      { v: "precio-asc", l: "Prix croissant" },
      { v: "precio-desc", l: "Prix décroissant" },
      { v: "nuevas", l: "Nouveautés" },
    ],
  },
  de: {
    title: "Alle Angebote auf Teneriffa",
    description: "Alle Vengapass-Rabattgutscheine auf Teneriffa entdecken. Nach Kategorie, Gegend und Preis filtern.",
    home: "Startseite",
    crumb: "Angebote",
    results: (q: string) => `Ergebnisse für „${q}“`,
    all: "Alle Angebote auf Teneriffa",
    count: (n: number) => (n === 1 ? "Jetzt 1 Angebot mit Rabatt" : `Jetzt ${n} Angebote mit Rabatt`),
    searchPh: "Suchen…",
    search: "Suchen",
    filters: "Filter",
    allCats: "Alle",
    wholeIsland: "Ganze Insel",
    none: "Keine Angebote gefunden",
    tryOther: "Versuchen Sie eine andere Suche oder ",
    clear: "setzen Sie die Filter zurück",
    sorts: [
      { v: "", l: "Empfohlen" },
      { v: "descuento", l: "Höchster Rabatt" },
      { v: "precio-asc", l: "Preis aufsteigend" },
      { v: "precio-desc", l: "Preis absteigend" },
      { v: "nuevas", l: "Neueste" },
    ],
  },
  it: {
    title: "Tutte le offerte e gli sconti a Tenerife",
    description: "Tutti i buoni sconto Vengapass a Tenerife: ristoranti, spa, attività e vita notturna. Filtra per categoria, zona e prezzo.",
    home: "Home",
    crumb: "Offerte",
    results: (q: string) => `Risultati per «${q}»`,
    all: "Tutte le offerte a Tenerife",
    count: (n: number) => (n === 1 ? "1 offerta scontata disponibile ora" : `${n} offerte scontate disponibili ora`),
    searchPh: "Cerca…",
    search: "Cerca",
    filters: "Filtri",
    allCats: "Tutte",
    wholeIsland: "Tutta l'isola",
    none: "Nessuna offerta trovata",
    tryOther: "Prova con un'altra ricerca o ",
    clear: "rimuovi i filtri",
    sorts: [
      { v: "", l: "Consigliate" },
      { v: "descuento", l: "Sconto più alto" },
      { v: "precio-asc", l: "Prezzo crescente" },
      { v: "precio-desc", l: "Prezzo decrescente" },
      { v: "nuevas", l: "Novità" },
    ],
  },
  ru: {
    title: "Все предложения на Тенерифе",
    description: "Все скидочные купоны Vengapass на Тенерифе. Фильтр по категории, району и цене.",
    home: "Главная",
    crumb: "Предложения",
    results: (q: string) => `Результаты по запросу «${q}»`,
    all: "Все предложения на Тенерифе",
    count: (n: number) => `${n} ${ruPl(n, "предложение", "предложения", "предложений")} со скидкой прямо сейчас`,
    searchPh: "Поиск…",
    search: "Найти",
    filters: "Фильтры",
    allCats: "Все",
    wholeIsland: "Весь остров",
    none: "Предложения не найдены",
    tryOther: "Попробуйте другой запрос или ",
    clear: "сбросьте фильтры",
    sorts: [
      { v: "", l: "Рекомендуемые" },
      { v: "descuento", l: "Самая большая скидка" },
      { v: "precio-asc", l: "Сначала дешевле" },
      { v: "precio-desc", l: "Сначала дороже" },
      { v: "nuevas", l: "Новинки" },
    ],
  },
};

function ruPl(n: number, one: string, few: string, many: string) {
  return n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? few : many;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/tienda">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return pageMeta({ lang, esPath: "/tienda", title: t.title, description: clip(t.description) });
}

const pill = (active: boolean) => clsx("chip py-1.5 text-sm ring-1 transition", active ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-black/10 hover:ring-brand-300");

/** Filter pill; the one for the current state is not a link (it would point to this same page). */
function Pill({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return active ? <span aria-current="page" className={pill(true)}>{children}</span> : <Link href={href} className={pill(false)}>{children}</Link>;
}

export default async function Shop({ params, searchParams }: PageProps<"/[lang]/tienda">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const f = { categoria: get("categoria"), zona: get("zona"), q: get("q"), orden: get("orden") };
  const list = filterOffers(f, lang);
  const categories = allCategories(lang);
  const zones = allZones(lang);

  const href = (patch: Partial<typeof f>) => {
    const next = { ...f, ...patch };
    const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]).toString();
    return lp(lang, `/tienda${qs ? `?${qs}` : ""}`);
  };

  return (
    <div className="container-x py-8">
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{f.q ? t.results(f.q) : t.all}</h1>
          {/* First H2: the count line, styled as before, repeats the keyword of the H1. */}
          <h2 className="mt-2 font-sans text-base font-normal tracking-normal text-black/55">{t.count(list.length)}</h2>
        </div>
        <form action={lp(lang, "/tienda")} className="flex w-full max-w-sm gap-2">
          {f.categoria && <input type="hidden" name="categoria" value={f.categoria} />}
          {f.zona && <input type="hidden" name="zona" value={f.zona} />}
          <input name="q" defaultValue={f.q} placeholder={t.searchPh} className="input rounded-full" />
          <button className="btn-dark">{t.search}</button>
        </form>
      </div>

      <div className="mt-8 space-y-4 rounded-3xl bg-mist p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black/45"><SlidersHorizontal className="size-3.5" /> {t.filters}</div>
        <div className="flex flex-wrap gap-2">
          <Pill href={href({ categoria: undefined })} active={!f.categoria}>{t.allCats}</Pill>
          {categories.map((c) => (
            <Pill key={c.slug} href={href({ categoria: c.slug })} active={f.categoria === c.slug}>{c.emoji} {c.label}</Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Pill href={href({ zona: undefined })} active={!f.zona}>{t.wholeIsland}</Pill>
          {zones.map((z) => (
            <Pill key={z.slug} href={href({ zona: z.slug })} active={f.zona === z.slug}>{z.name}</Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-black/5 pt-4">
          {t.sorts.map((s) => (
            <Pill key={s.v} href={href({ orden: s.v || undefined })} active={(f.orden ?? "") === s.v}>{s.l}</Pill>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {list.length ? (
          <OfferGrid offers={list} priorityFirst lang={lang} />
        ) : (
          <Empty title={t.none}>
            {t.tryOther}<Link href={lp(lang, "/tienda")} className="font-semibold text-brand-600">{t.clear}</Link>.
          </Empty>
        )}
      </div>
    </div>
  );
}
