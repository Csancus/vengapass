import "server-only";
import { langOfPath, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "./data/ops";
import { vendors } from "./data/catalog";
import { createAdminClient, createClient, productionDeploy, supabaseEnabled } from "./supabase/server";
import { isOwnerAdmin } from "./admins";
import type { Role, User } from "./types";

export const SESSION_COOKIE = "vp_session";
/** Admin viewing a partner's panel: vendor slug. Honoured only while the signed-in account really is an admin. */
export const ACT_AS_COOKIE = "vp_as";

async function actAs(u: User | null): Promise<User | null> {
  if (!u || u.role !== "admin") return u;
  const slug = (await cookies()).get(ACT_AS_COOKIE)?.value;
  if (!slug || !vendors.some((v) => v.slug === slug)) return u;
  return { ...u, role: "colaborador", vendor: slug, impersonating: u.email };
}

/**
 * With Supabase configured: Supabase Auth session (email magic link) + profiles row (role, vendor).
 * Without it (preview): DEMO session cookie holding a demo user id.
 */
export async function getUser(): Promise<User | null> {
  return actAs(await realUser());
}

async function realUser(): Promise<User | null> {
  if (supabaseEnabled) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    // Unconfirmed e-mail (e.g. a password sign-up through the public API): not a session, so no owner-admin
    // promotion and no access to orders placed with that e-mail.
    if (!data.user || !data.user.email_confirmed_at) return null;
    const { data: p } = await supabase.from("profiles").select("name, role, city, marketing_opt_in, created_at, vendors(slug)").eq("id", data.user.id).maybeSingle();
    const role = await ownerAdminRole(data.user.id, data.user.email, (p?.role as Role) ?? "cliente");
    return {
      id: data.user.id,
      email: data.user.email ?? "",
      name: p?.name || (data.user.email ?? "").split("@")[0],
      role,
      vendor: (p?.vendors as { slug?: string } | null)?.slug ?? undefined,
      city: p?.city ?? undefined,
      marketing: !!p?.marketing_opt_in,
      createdAt: p?.created_at ?? data.user.created_at,
    };
  }
  if (productionDeploy) return null; // fail closed: never trust the unsigned demo cookie in production
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  return users.find((u) => u.id === id) ?? null;
}

/**
 * Owner admin emails (src/lib/admins.ts) are always admins: the first sign-in sets profiles.role = admin
 * (service role), so the account works in database mode without editing the table by hand.
 */
export async function ownerAdminRole(id: string, email: string | null | undefined, role: Role): Promise<Role> {
  if (role === "admin" || !isOwnerAdmin(email)) return role;
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { error } = await createAdminClient().from("profiles").update({ role: "admin", vendor_id: null }).eq("id", id);
    if (error) console.error("[auth] owner admin promotion failed:", error.message);
  }
  return "admin";
}

export const loginPath = (next: string) => `${lp(langOfPath(next), "/acceder")}?next=${encodeURIComponent(next)}`;

export async function requireRole(roles: Role[], next: string): Promise<User> {
  const user = await getUser();
  if (!user) redirect(loginPath(next));
  if (!roles.includes(user.role)) redirect(homeFor(user.role, langOfPath(next)));
  return user;
}

export function homeFor(role: Role, lang: Lang = "es") {
  switch (role) {
    case "admin":
    case "editor":
      return "/admin";
    case "colaborador":
      return "/panel";
    case "empleado":
      return "/panel/canjear";
    default:
      return lp(lang, "/mi-cuenta");
  }
}

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrador",
  editor: "Editor de contenido",
  colaborador: "Colaborador (negocio)",
  empleado: "Empleado del negocio",
  cliente: "Cliente",
};
