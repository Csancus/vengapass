import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/dash";
import { allPosts, getPostById } from "@/lib/blog/store";
import { postPath } from "@/lib/blog/types";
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
  const tr = (await allPosts()).find((x) => x.group === p.group && x.id !== p.id && !x.deletedAt);
  const publicUrl = postPath(p);
  return (
    <>
      <PageHead
        title={p.title}
        sub={p.deletedAt ? "Este artículo está en la papelera. Restáuralo desde la lista para volver a usarlo." : `${p.lang === "es" ? "Español" : "English"} · ${publicUrl}`}
        action={
          <div className="flex gap-2">
            {tr ? (
              <Link href={`/admin/blog/${tr.id}`} className="btn-ghost btn-sm">Versión {tr.lang.toUpperCase()}</Link>
            ) : (
              <Link href={`/admin/blog/nuevo?de=${p.id}`} className="btn-ghost btn-sm">+ Crear versión {p.lang === "es" ? "EN" : "ES"}</Link>
            )}
            <Link href="/admin/blog" className="btn-ghost btn-sm">← Volver</Link>
          </div>
        }
      />
      <PostEditor key={p.updatedAt} initial={toInitial(p)} isNew={false} options={blockOptions()} groups={await linkableGroups(p.lang, p)} publicUrl={publicUrl} />
    </>
  );
}
