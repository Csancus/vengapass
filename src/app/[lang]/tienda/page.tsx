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
    all: "Todas las ofertas",
    count: (n: number) => `${n} ofertas`,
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
    all: "All deals",
    count: (n: number) => (n === 1 ? "1 deal" : `${n} deals`),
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
};

export async function generateMetadata({ params }: PageProps<"/[lang]/tienda">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return pageMeta({ lang, esPath: "/tienda", title: t.title, description: clip(t.description) });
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
  const pill = (active: boolean) => clsx("chip py-1.5 text-sm ring-1 transition", active ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-black/10 hover:ring-brand-300");

  return (
    <div className="container-x py-8">
      <Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: t.home }, { label: t.crumb }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{f.q ? t.results(f.q) : t.all}</h1>
          <p className="mt-2 text-black/55">{t.count(list.length)}</p>
        </div>
        <form action={lp(lang, "/tienda")} className="flex w-full max-w-sm gap-2">
          {f.categoria && <input type="hidden" name="categoria" value={f.categoria} />}
          {f.zona && <input type="hidden" name="zona" value={f.zona} />}
          <input name="q" defaultValue={f.q} placeholder={t.searchPh} className="input rounded-full" />
          <button className="btn bg-green-600 text-white hover:bg-green-700">{t.search}</button>
        </form>
      </div>

      <div className="mt-8 space-y-4 rounded-3xl bg-mist p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black/45"><SlidersHorizontal className="size-3.5" /> {t.filters}</div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ categoria: undefined })} className={pill(!f.categoria)}>{t.allCats}</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={href({ categoria: c.slug })} className={pill(f.categoria === c.slug)}>{c.emoji} {c.label}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ zona: undefined })} className={pill(!f.zona)}>{t.wholeIsland}</Link>
          {zones.map((z) => (
            <Link key={z.slug} href={href({ zona: z.slug })} className={pill(f.zona === z.slug)}>{z.name}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-black/5 pt-4">
          {t.sorts.map((s) => (
            <Link key={s.v} href={href({ orden: s.v || undefined })} className={pill((f.orden ?? "") === s.v)}>{s.l}</Link>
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
