import Link from "next/link";
import { PageHead } from "@/components/dash";
import { getPostById } from "@/lib/blog/store";
import { staff } from "../../guard";
import { PostEditor, type EditorInitial } from "../editor";
import { blockOptions, linkableGroups } from "../editor-data";

export const metadata = { title: "Nuevo artículo" };
export const dynamic = "force-dynamic";

/** New post. With ?de=<id> it starts as the translation of that post (same group, other language, content copied). */
export default async function NewPost({ searchParams }: { searchParams: Promise<{ de?: string }> }) {
  const user = await staff("/admin/blog/nuevo");
  const { de } = await searchParams;
  const src = de ? await getPostById(de) : undefined;
  const lang = src ? (src.lang === "es" ? "en" : "es") : "es";
  const initial: EditorInitial = {
    lang,
    group: src?.group ?? "",
    slug: "",
    status: "borrador",
    title: src ? `[${lang.toUpperCase()}] ${src.title}` : "",
    metaTitle: "",
    metaDescription: "",
    excerpt: src?.excerpt ?? "",
    coverUrl: src?.coverUrl ?? "",
    coverAlt: src?.coverAlt ?? "",
    category: "",
    tags: src?.tags.join(", ") ?? "",
    author: src?.author ?? user.name,
    publishedAt: new Date().toISOString().slice(0, 10),
    html: src?.html ?? "<h2>Primera sección</h2><p></p>",
    relatedOffers: src?.relatedOffers.join(",") ?? "",
  };
  return (
    <>
      <PageHead
        title={src ? `Traducción de «${src.title}»` : "Nuevo artículo"}
        sub={src ? "El contenido está copiado del original: tradúcelo y guarda. Las dos versiones quedan vinculadas (hreflang)." : "Se guarda como borrador hasta que lo publiques."}
        action={<Link href="/admin/blog" className="btn-ghost btn-sm">← Volver</Link>}
      />
      <PostEditor initial={initial} isNew options={blockOptions()} groups={await linkableGroups(lang)} />
    </>
  );
}
