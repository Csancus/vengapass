import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { categories, zones } from "@/lib/data/catalog";
import { landings } from "@/lib/data/landings";
import { MIN_OFFERS_INDEX, filterOffers } from "@/lib/queries";
import { adminLps } from "@/app/(app)/lp/[slug]/data";
import { staff } from "../guard";

export const metadata = { title: "SEO y landings" };

const KIND: Record<string, string> = { intento: "Intención", regalo: "Regalo", negocio: "B2B" };

export default async function Seo() {
  await staff("/admin/seo");
  return (
    <>
      <PageHead title="SEO y landings" sub="Páginas indexables, palabra clave principal y cobertura de ofertas. Las URL antiguas de WordPress se mantienen." />

      <Panel title="Landings de intención, regalo y B2B">
        <Table head={["URL", "Tipo", "Palabra clave", "Title", "Ofertas"]}>
          {landings.map((l) => {
            const n = l.kind === "negocio" ? "—" : filterOffers({ categories: l.filter?.categories, tags: l.filter?.tags, zones: l.filter?.zones }).length;
            return (
              <tr key={l.slug}>
                <td className="px-5 py-2.5"><Link href={`/${l.slug}`} target="_blank" className="font-mono text-xs text-brand-600 hover:underline">/{l.slug}</Link></td>
                <td className="px-5 py-2.5 text-xs">{KIND[l.kind]}</td>
                <td className="px-5 py-2.5 text-xs font-semibold">{l.keyword}</td>
                <td className="max-w-xs truncate px-5 py-2.5 text-xs">{l.title}</td>
                <td className="px-5 py-2.5">{n}</td>
              </tr>
            );
          })}
        </Table>
      </Panel>

      <Panel title="Matriz zona × categoría" className="mt-6">
        <p className="mb-4 text-sm text-black/55">
          Verde = indexable (≥ {MIN_OFFERS_INDEX} ofertas). Gris = existe pero con <code>noindex</code> hasta tener contenido suficiente, para no generar páginas pobres.
        </p>
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-xs">
            <thead>
              <tr className="text-black/45">
                <th className="px-5 py-2 text-left">Zona</th>
                {categories.map((c) => <th key={c.slug} className="px-2 py-2">{c.emoji} {c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {zones.map((z) => (
                <tr key={z.slug} className="border-t border-black/5">
                  <td className="px-5 py-2"><Link href={`/tenerife/${z.slug}`} target="_blank" className="font-semibold hover:text-brand-600">{z.name}</Link></td>
                  {categories.map((c) => {
                    const n = filterOffers({ zona: z.slug, categoria: c.slug }).length;
                    return (
                      <td key={c.slug} className="px-2 py-2 text-center">
                        <Link
                          href={`/tenerife/${z.slug}/${c.slug}`}
                          target="_blank"
                          className={`inline-grid size-8 place-items-center rounded-lg font-bold ${n >= MIN_OFFERS_INDEX ? "bg-emerald-100 text-emerald-700" : n > 0 ? "bg-amber-50 text-amber-700" : "bg-black/5 text-black/30"}`}
                        >
                          {n}
                        </Link>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Landings de campañas (Google Ads / Meta)" className="mt-6">
        <p className="mb-3 text-sm text-black/55">Sin menú, con un único objetivo y <code>noindex</code>. Pasa los UTM y se atribuyen en «Origen de las ventas».</p>
        <ul className="space-y-2 text-sm">
          {adminLps.map((l) => (
            <li key={l.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-mist px-4 py-3">
              <span><span className="mr-2 rounded-full bg-white px-2 py-0.5 text-xs font-semibold">{l.kind === "b2b" ? "Negocios" : "Compradores"} · {l.lang.toUpperCase()}</span><b>{l.name}</b> <span className="text-black/50">· {l.audience}</span></span>
              <Link href={`/lp/${l.slug}?utm_source=google&utm_medium=cpc&utm_campaign=demo`} target="_blank" className="font-mono text-xs text-brand-600 hover:underline">/lp/{l.slug}</Link>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
