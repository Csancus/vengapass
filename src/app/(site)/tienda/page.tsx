import type { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { clsx } from "clsx";
import { OfferGrid } from "@/components/offer-card";
import { Breadcrumbs, Empty } from "@/components/ui";
import { categories, zones } from "@/lib/data/catalog";
import { filterOffers } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Todas las ofertas de Tenerife",
  description: "Explora todos los bonos de descuento de Vengapass en Tenerife. Filtra por categoría, zona y precio.",
  alternates: { canonical: "/tienda" },
};

const SORTS = [
  { v: "", l: "Recomendadas" },
  { v: "descuento", l: "Mayor descuento" },
  { v: "precio-asc", l: "Precio: menor" },
  { v: "precio-desc", l: "Precio: mayor" },
  { v: "nuevas", l: "Novedades" },
];

export default async function Shop({ searchParams }: PageProps<"/tienda">) {
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const f = { categoria: get("categoria"), zona: get("zona"), q: get("q"), orden: get("orden") };
  const list = filterOffers(f);

  const href = (patch: Partial<typeof f>) => {
    const next = { ...f, ...patch };
    const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]).toString();
    return `/tienda${qs ? `?${qs}` : ""}`;
  };
  const pill = (active: boolean) => clsx("chip py-1.5 text-sm ring-1 transition", active ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-black/10 hover:ring-brand-300");

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { label: "Ofertas" }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{f.q ? `Resultados para «${f.q}»` : "Todas las ofertas"}</h1>
          <p className="mt-2 text-black/55">{list.length} ofertas</p>
        </div>
        <form action="/tienda" className="flex w-full max-w-sm gap-2">
          {f.categoria && <input type="hidden" name="categoria" value={f.categoria} />}
          {f.zona && <input type="hidden" name="zona" value={f.zona} />}
          <input name="q" defaultValue={f.q} placeholder="Buscar…" className="input rounded-full" />
          <button className="btn-dark">Buscar</button>
        </form>
      </div>

      <div className="mt-8 space-y-4 rounded-3xl bg-mist p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black/45"><SlidersHorizontal className="size-3.5" /> Filtros</div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ categoria: undefined })} className={pill(!f.categoria)}>Todas</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={href({ categoria: c.slug })} className={pill(f.categoria === c.slug)}>{c.emoji} {c.label}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ zona: undefined })} className={pill(!f.zona)}>Toda la isla</Link>
          {zones.map((z) => (
            <Link key={z.slug} href={href({ zona: z.slug })} className={pill(f.zona === z.slug)}>{z.name}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-black/5 pt-4">
          {SORTS.map((s) => (
            <Link key={s.v} href={href({ orden: s.v || undefined })} className={pill((f.orden ?? "") === s.v)}>{s.l}</Link>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {list.length ? (
          <OfferGrid offers={list} priorityFirst />
        ) : (
          <Empty title="No hemos encontrado ofertas">
            Prueba con otra búsqueda o <Link href="/tienda" className="font-semibold text-brand-600">quita los filtros</Link>.
          </Empty>
        )}
      </div>
    </div>
  );
}
