"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { refreshCatalog } from "@/lib/data/catalog-db";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";

// Offer photos imported from the old WordPress still load from vengapass.com/wp-content/uploads, which goes
// away when the domain moves to the new site. This copies them into our storage (bucket "media",
// offers/<vendor>/wp-<file>) and points the offers at the copies. Admin only, a batch per click.

const OLD = /^https:\/\/(?:www\.)?vengapass\.com\/wp-content\/uploads\/[^\s?#]+\.(jpe?g|png|webp|gif|avif)$/i;
const TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", avif: "image/avif" };
const BATCH = 12; // photos per click (each one is a download + upload; stays well inside the function time limit)

export type CopyState = { status: "idle" | "ok" | "error"; copied?: number; failed?: string[]; remaining?: number; message?: string };

const pending = (images: string[] | null) => (images ?? []).filter((u) => OLD.test(u));

export async function copyWpPhotos(_prev: CopyState): Promise<CopyState> {
  const me = await getUser();
  if (!me || me.role !== "admin") return { status: "error", message: "Solo administradores." };
  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return { status: "error", message: "Necesita la base de datos (Supabase) conectada." };
  const db = createAdminClient();
  const { data: rows, error } = await db.from("offers").select("id, slug, images, vendors(slug)").order("id");
  if (error) return { status: "error", message: "No se pudieron leer las ofertas." };
  const store = db.storage.from("media");
  let budget = BATCH;
  let copied = 0;
  const failed: string[] = [];
  for (const o of rows ?? []) {
    const images = (o.images as string[] | null) ?? [];
    if (!pending(images).length || budget <= 0) continue;
    const vendor = ((o.vendors as unknown as { slug?: string } | null)?.slug ?? "sin-negocio").replace(/[^a-z0-9-]/g, "");
    const next = [...images];
    for (let i = 0; i < next.length && budget > 0; i++) {
      const m = OLD.exec(next[i]);
      if (!m) continue;
      budget--;
      try {
        const res = await fetch(next[i], { signal: AbortSignal.timeout(20_000), redirect: "error" });
        const type = (res.headers.get("content-type") ?? "").split(";")[0].trim();
        if (!res.ok || !type.startsWith("image/")) throw new Error(`HTTP ${res.status} ${type}`);
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 100 || buf.length > 15 * 1024 * 1024) throw new Error(`size ${buf.length}`);
        const file = decodeURIComponent(next[i].split("/").pop()!).toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(-120);
        const path = `offers/${vendor}/wp-${file}`;
        const up = await store.upload(path, buf, { contentType: TYPES[m[1].toLowerCase()] ?? type, cacheControl: "31536000", upsert: true });
        if (up.error) throw new Error(up.error.message);
        next[i] = store.getPublicUrl(path).data.publicUrl;
        copied++;
      } catch (e) {
        failed.push(`${o.slug}: ${next[i].split("/").pop()} (${e instanceof Error ? e.message : String(e)})`);
      }
    }
    if (next.some((u, i) => u !== images[i])) {
      const { error: upErr } = await db.from("offers").update({ images: next }).eq("id", o.id);
      if (upErr) failed.push(`${o.slug}: no se pudo guardar (${upErr.message})`);
    }
  }
  // What is still on the old site (failed ones count too, so the admin can retry them).
  const { data: after } = await db.from("offers").select("images");
  const remaining = (after ?? []).reduce((n, r) => n + pending(r.images as string[] | null).length, 0);
  await logActivity(me, "media.copiar_wp", "Fotos de ofertas del WordPress antiguo", { copiadas: copied, fallidas: failed.length, quedan: remaining });
  if (copied) {
    await refreshCatalog(true);
    revalidatePath("/[lang]", "layout");
  }
  return { status: "ok", copied, failed, remaining };
}

/** How many offer photos still load from the old WordPress (for the admin panel). */
export async function wpPhotosLeft(): Promise<number | null> {
  if ((await getUser())?.role !== "admin") return null;
  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  const { data } = await createAdminClient().from("offers").select("images");
  return (data ?? []).reduce((n, r) => n + pending(r.images as string[] | null).length, 0);
}
