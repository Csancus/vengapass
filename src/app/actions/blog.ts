"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireRole } from "@/lib/auth";
import { allPosts, getPostById, newPostId, patchPost, savePost, slugTaken } from "@/lib/blog/store";
import { slugify, type BlogPost, type PostStatus } from "@/lib/blog/types";
import { isLang } from "@/lib/i18n/config";

export type BlogResult = { status: "ok" | "error"; message?: string; id?: string; errors?: Record<string, string> };

const staff = () => requireRole(["admin", "editor"], "/admin/blog");

function refresh() {
  // Blog list, posts, sitemap, RSS and the home "guides" strip.
  revalidatePath("/[lang]/blog", "layout");
  revalidatePath("/[lang]", "page");
  revalidatePath("/sitemap.xml");
  revalidateTag("blog", { expire: 0 }); // footer "latest guides" (src/lib/blog/footer.ts)
}

export interface PostInput {
  id?: string;
  group?: string;
  lang: string;
  slug: string;
  status: PostStatus;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  coverUrl: string;
  coverAlt: string;
  category: string;
  tags: string;
  author: string;
  publishedAt: string;
  html: string;
  relatedOffers: string;
}

const list = (s: string) => [...new Set(s.split(",").map((x) => x.trim()).filter(Boolean))];

export async function saveBlogPost(input: PostInput): Promise<BlogResult> {
  const user = await staff();
  const errors: Record<string, string> = {};
  if (!isLang(input.lang)) errors.lang = "Idioma no válido";
  const title = input.title.trim();
  if (title.length < 5) errors.title = "Pon un título (mín. 5 caracteres)";
  const slug = slugify(input.slug || title);
  if (!slug) errors.slug = "Slug vacío";
  if (input.coverUrl && !/^(https:\/\/|\/blog\/[\w./-]+\.(webp|jpe?g|png|avif)$)/i.test(input.coverUrl.trim())) errors.coverUrl = "La imagen debe ser una URL https:// o una imagen del blog (/blog/…)";
  if (input.coverUrl && !input.coverAlt.trim()) errors.coverAlt = "Describe la imagen (texto alternativo)";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.publishedAt)) errors.publishedAt = "Fecha no válida";
  if (input.metaTitle.length > 70) errors.metaTitle = "Máx. 70 caracteres";
  if (input.metaDescription.length > 170) errors.metaDescription = "Máx. 170 caracteres";
  if (input.status === "publicado" && input.html.replace(/<[^>]+>/g, "").trim().length < 100 && !/data-block=/.test(input.html)) errors.html = "El artículo está casi vacío";
  if (isLang(input.lang) && slug && (await slugTaken(input.lang, slug, input.id))) errors.slug = "Ya existe un artículo con este slug";
  if (Object.keys(errors).length) return { status: "error", message: "Revisa los campos marcados", errors };

  const now = new Date().toISOString();
  const cur = input.id ? await getPostById(input.id) : undefined;
  if (input.id && !cur) return { status: "error", message: "El artículo ya no existe" };
  const lang = input.lang as BlogPost["lang"];
  // A post can only be linked to a group that has no other post in the same language.
  let group = input.group?.trim() || cur?.group || "";
  if (group) {
    const clash = (await allPosts()).some((p) => p.group === group && p.lang === lang && p.id !== input.id && !p.deletedAt);
    if (clash) return { status: "error", message: "La versión vinculada ya tiene un artículo en este idioma", errors: { group: "Ya tiene versión en este idioma" } };
  }
  const id = cur?.id ?? newPostId();
  if (!group) group = `g-${id}`;
  const post: BlogPost = {
    id,
    group,
    lang,
    slug,
    status: input.status === "publicado" ? "publicado" : "borrador",
    title,
    metaTitle: input.metaTitle.trim() || undefined,
    metaDescription: input.metaDescription.trim() || undefined,
    excerpt: input.excerpt.trim(),
    coverUrl: input.coverUrl.trim(),
    coverAlt: input.coverAlt.trim(),
    category: input.category.trim(),
    tags: list(input.tags),
    author: input.author.trim() || user.name,
    publishedAt: input.publishedAt,
    html: input.html,
    relatedOffers: list(input.relatedOffers),
    createdAt: cur?.createdAt ?? now,
    updatedAt: now,
    deletedAt: cur?.deletedAt,
  };
  await savePost(post);
  refresh();
  return { status: "ok", message: post.status === "publicado" ? "Guardado y publicado" : "Borrador guardado", id };
}

export async function setBlogStatus(id: string, status: PostStatus): Promise<BlogResult> {
  await staff();
  if (status !== "borrador" && status !== "publicado") return { status: "error", message: "Estado no válido" };
  const p = await patchPost(id, { status });
  if (!p) return { status: "error", message: "No encontrado" };
  refresh();
  return { status: "ok", message: status === "publicado" ? "Publicado" : "Despublicado" };
}

export async function deleteBlogPost(id: string): Promise<BlogResult> {
  await staff();
  const p = await patchPost(id, { deletedAt: new Date().toISOString(), status: "borrador" });
  if (!p) return { status: "error", message: "No encontrado" };
  refresh();
  return { status: "ok", message: "Enviado a la papelera" };
}

export async function restoreBlogPost(id: string): Promise<BlogResult> {
  await staff();
  const cur = await getPostById(id);
  if (!cur) return { status: "error", message: "No encontrado" };
  if (await slugTaken(cur.lang, cur.slug, id)) return { status: "error", message: "Otro artículo usa ya este slug; cámbialo antes de restaurar" };
  await patchPost(id, { deletedAt: undefined });
  refresh();
  return { status: "ok", message: "Restaurado como borrador" };
}
