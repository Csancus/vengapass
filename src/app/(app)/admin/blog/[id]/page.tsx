import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/dash";
import { allPosts, getPostById } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
import { LANGS, LANG_NAMES } from "@/lib/i18n/config";
import { staff } from "../../guard";
import { PostEditor } from "../editor";
import { blockOptions, linkableGroups, toInitial } from "../editor-data";

export const metadata = { title: "Editar artículo" };
export const dynamic = "force-dynamic";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await staff(`/admin/blog/${id}`);
  const p = await getPostById(id);
  if (!p) notFound();
  const trs = (await allPosts()).filter((x) => x.group === p.group && x.id !== p.id && !x.deletedAt);
  const missing = LANGS.filter((l) => l !== p.lang && !trs.some((x) => x.lang === l));
  const publicUrl = postPath(p);
  return (
    <>
      <PageHead
        title={p.title}
        sub={p.deletedAt ? "Este artículo está en la papelera. Restáuralo desde la lista para volver a usarlo." : `${LANG_NAMES[p.lang]} · ${publicUrl}`}
        action={
          <div className="flex flex-wrap gap-2">
            {trs.map((tr) => (
              <Link key={tr.id} href={`/admin/blog/${tr.id}`} className="btn-ghost btn-sm">Versión {tr.lang.toUpperCase()}</Link>
            ))}
            {missing.map((l) => (
              <Link key={l} href={`/admin/blog/nuevo?de=${p.id}&lang=${l}`} className="btn-ghost btn-sm">+ {l.toUpperCase()}</Link>
            ))}
            <Link href="/admin/blog" className="btn-ghost btn-sm">← Volver</Link>
          </div>
        }
      />
      <PostEditor key={p.updatedAt} initial={toInitial(p)} isNew={false} options={blockOptions()} groups={await linkableGroups(p.lang, p)} publicUrl={publicUrl} />
    </>
  );
}
