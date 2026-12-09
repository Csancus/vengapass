import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHead, Panel, Table } from "@/components/dash";
import { deleteBlogPost, restoreBlogPost, setBlogStatus } from "@/app/actions/blog";
import { allPosts } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { LANGS } from "@/lib/i18n/config";
import { fmtDate } from "@/lib/queries";
import { staff } from "../guard";
import { BlogRowActions } from "./row-actions";

export const metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

const FILTERS = [
  { key: "todos", label: "Todos" },
  { key: "publicado", label: "Publicados" },
  { key: "borrador", label: "Borradores" },
  { key: "papelera", label: "Papelera" },
] as const;

export default async function BlogAdmin({ searchParams }: { searchParams: Promise<{ f?: string; lang?: string }> }) {
  await staff("/admin/blog");
  const { f = "todos", lang = "" } = await searchParams;
  const all = await allPosts();
  const today = new Date().toISOString().slice(0, 10);
  const rows = all
    .filter((p) => (f === "papelera" ? !!p.deletedAt : !p.deletedAt))
    .filter((p) => (f === "publicado" || f === "borrador" ? p.status === f : true))
    .filter((p) => (lang ? p.lang === lang : true));
  const count = (k: string) => all.filter((p) => (k === "papelera" ? !!p.deletedAt : !p.deletedAt && (k === "todos" || p.status === k))).length;
  const q = (o: Record<string, string>) => `?${new URLSearchParams({ f, ...(lang ? { lang } : {}), ...o }).toString()}`;
  return (
    <>
      <PageHead
        title="Blog y guías"
        sub="Artículos en cualquiera de los 6 idiomas del sitio para captar búsquedas informativas y enlazar a ofertas. Las versiones de un artículo se vinculan para el hreflang."
        action={<Link href="/admin/blog/nuevo" className="btn-primary btn-sm"><Plus className="size-4" /> Nuevo artículo</Link>}
      />
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {FILTERS.map((x) => (
          <Link key={x.key} href={q({ f: x.key })} className={`chip py-1.5 ${f === x.key ? "bg-brand-600 text-white" : "bg-white ring-1 ring-black/10"}`}>
            {x.label} <span className="opacity-60">{count(x.key)}</span>
          </Link>
        ))}
        <span className="mx-2 h-5 w-px bg-black/10" />
        {[["", "Todos"], ...LANGS.map((l) => [l, l.toUpperCase()])].map(([k, l]) => (
          <Link key={k} href={`?${new URLSearchParams({ f, ...(k ? { lang: k } : {}) })}`} className={`chip py-1.5 ${lang === k ? "bg-ink text-white" : "bg-white ring-1 ring-black/10"}`}>{l}</Link>
        ))}
      </div>
      <Panel>
        <Table head={["Título", "Idioma", "Estado", "Categoría", "Fecha", "Traducción", ""]}>
          {rows.map((p) => {
            const trs = all.filter((x) => x.group === p.group && x.id !== p.id && !x.deletedAt);
            const missing = (["en", "es", ...LANGS] as const).filter((l, i, a) => a.indexOf(l) === i && l !== p.lang && !trs.some((x) => x.lang === l));
            const scheduled = p.status === "publicado" && p.publishedAt > today;
            const url = postPath(p);
            return (
              <tr key={p.id} className={p.deletedAt ? "opacity-60" : undefined}>
                <td className="max-w-md px-5 py-3">
                  <Link href={`/admin/blog/${p.id}`} className="font-medium hover:text-brand-600">{p.title}</Link>
                  <p className="truncate font-mono text-[11px] text-black/40">{url}</p>
                </td>
                <td className="px-5 py-3 text-xs font-bold uppercase">{p.lang}</td>
                <td className="px-5 py-3">
                  <span className={`chip px-2 py-0.5 text-[11px] ${p.deletedAt ? "bg-red-100 text-red-700" : scheduled ? "bg-sky-100 text-sky-700" : p.status === "publicado" ? "bg-emerald-100 text-emerald-700" : "bg-black/5 text-black/55"}`}>
                    {p.deletedAt ? "papelera" : scheduled ? "programado" : p.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-xs">{p.category}</td>
                <td className="px-5 py-3 text-xs">{fmtDate(p.publishedAt)}</td>
                <td className="px-5 py-3 text-xs">
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {trs.map((tr) => (
                      <Link key={tr.id} href={`/admin/blog/${tr.id}`} className="font-semibold text-brand-600">{tr.lang.toUpperCase()} ✓</Link>
                    ))}
                    {/* Next missing language (EN or ES first); the others from the edit page. */}
                    {!p.deletedAt && missing[0] && (
                      <Link href={`/admin/blog/nuevo?de=${p.id}&lang=${missing[0]}`} className="text-black/50 hover:text-brand-600">+ {missing[0].toUpperCase()}</Link>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <BlogRowActions
                    viewUrl={!p.deletedAt && p.status === "publicado" && !scheduled ? url : undefined}
                    actions={
                      p.deletedAt
                        ? [{ label: "Restaurar", run: restoreBlogPost.bind(null, p.id) }]
                        : [
                            p.status === "publicado"
                              ? { label: "Despublicar", run: setBlogStatus.bind(null, p.id, "borrador"), tone: "ghost" as const }
                              : { label: "Publicar", run: setBlogStatus.bind(null, p.id, "publicado") },
                            { label: "Borrar", run: deleteBlogPost.bind(null, p.id), tone: "danger" as const, confirm: true },
                          ]
                    }
                  />
                </td>
              </tr>
            );
          })}
        </Table>
        {!rows.length && <p className="py-6 text-center text-sm text-black/50">No hay artículos en esta vista.</p>}
      </Panel>
    </>
  );
}
