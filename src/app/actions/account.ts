"use server";

import { revalidatePath } from "next/cache";
import { logActivity } from "@/lib/activity";
import { getUser } from "@/lib/auth";
import { offers } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { notifyAdmin } from "@/lib/email/notify";
import { SITE } from "@/lib/queries";
import { createAdminClient, createClient, supabaseEnabled } from "@/lib/supabase/server";

// The logged-in user's own data: profile (Mi cuenta › Perfil) and favourites.
// Database mode: the profiles / favorites rows through the user's own session (RLS: own row only,
// never role or vendor). Preview: the in-memory demo users; favourites stay in localStorage.

export type ProfileState = { status: "idle" | "ok" | "error"; code?: "name" | "auth" | "failed" | "deletion" };

const s = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);
const hasService = () => !!process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Name, town and marketing consent. Consent is what Admin › Emails reads (profiles.marketing_opt_in):
 * ticking it again is a fresh opt-in, so an earlier unsubscribe (email_suppressions, reason unsubscribe)
 * is lifted; bounces and complaints stay suppressed.
 */
export async function saveProfile(_p: ProfileState, fd: FormData): Promise<ProfileState> {
  const u = await getUser();
  if (!u) return { status: "error", code: "auth" };
  const name = s(fd, "name", 80);
  const city = s(fd, "city", 80);
  const marketing = fd.get("marketing") === "on";
  if (name.length < 2) return { status: "error", code: "name" };
  if (supabaseEnabled) {
    const { data, error } = await (await createClient()).from("profiles").update({ name, city: city || null, marketing_opt_in: marketing }).eq("id", u.id).select("id");
    if (error || !data?.length) return { status: "error", code: "failed" };
    if (marketing && u.email && hasService()) await createAdminClient().from("email_suppressions").delete().eq("email", u.email.toLowerCase()).eq("reason", "unsubscribe");
  } else {
    const m = users.find((x) => x.id === u.id);
    if (m) Object.assign(m, { name, city: city || undefined, marketing });
  }
  revalidatePath("/[lang]/mi-cuenta", "layout");
  return { status: "ok" };
}

/** Account deletion (GDPR art. 17) is handled by the team: the request reaches the admin by email and the activity log. */
export async function requestAccountDeletion(): Promise<ProfileState> {
  const u = await getUser();
  if (!u) return { status: "error", code: "auth" };
  await notifyAdmin(
    `Solicitud de borrado de cuenta: ${u.email}`,
    `${u.name} (${u.email}) ha pedido borrar su cuenta desde Mi cuenta › Perfil.\n\nPlazo legal: un mes (RGPD art. 12.3). Conserva lo que obliga la ley (facturas).`,
    "Ver usuarios",
    `${SITE.url}/admin/usuarios`,
  );
  await logActivity(u, "cuenta.borrado_solicitado", `Usuario ${u.name} <${u.email}>`);
  return { status: "ok", code: "deletion" };
}

// ---------------------------------------------------------------- favourites

/**
 * Logged-in users in database mode keep their favourites in the `favorites` table.
 * The browser calls this once per page load with its localStorage list and the account it last synced with:
 * the first time after a login (lastUid differs) the local list is merged into the account; afterwards the
 * database is the source of truth (deletions on another device stick). null = anonymous / preview: localStorage only.
 */
export async function syncFavorites(local: number[], lastUid: string | null): Promise<{ uid: string; ids: number[] } | null> {
  if (!supabaseEnabled) return null;
  const u = await getUser();
  if (!u) return null;
  const db = await createClient();
  if (lastUid !== u.id && Array.isArray(local)) {
    const known = new Set(offers.map((o) => o.id));
    const add = [...new Set(local.map(Number))].filter((id) => known.has(id)).slice(0, 200);
    if (add.length) await db.from("favorites").upsert(add.map((offer_id) => ({ user_id: u.id, offer_id })), { onConflict: "user_id,offer_id", ignoreDuplicates: true });
  }
  const { data, error } = await db.from("favorites").select("offer_id").eq("user_id", u.id).order("created_at");
  if (error) return null;
  return { uid: u.id, ids: (data ?? []).map((r) => Number(r.offer_id)) };
}

export async function setFavorite(offerId: number, on: boolean): Promise<boolean> {
  if (!supabaseEnabled) return false;
  const u = await getUser();
  if (!u || !offers.some((o) => o.id === Number(offerId))) return false;
  const db = await createClient();
  const { error } = on
    ? await db.from("favorites").upsert({ user_id: u.id, offer_id: Number(offerId) }, { onConflict: "user_id,offer_id", ignoreDuplicates: true })
    : await db.from("favorites").delete().eq("user_id", u.id).eq("offer_id", Number(offerId));
  return !error;
}
