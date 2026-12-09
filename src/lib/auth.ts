import "server-only";
import { langOfPath, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "./data/ops";
import { createClient, supabaseEnabled } from "./supabase/server";
import type { Role, User } from "./types";

export const SESSION_COOKIE = "vp_session";

/**
 * With Supabase configured: Supabase Auth session (email magic link) + profiles row (role, vendor).
 * Without it (preview): DEMO session cookie holding a demo user id.
 */
export async function getUser(): Promise<User | null> {
  if (supabaseEnabled) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    const { data: p } = await supabase.from("profiles").select("name, role, city, marketing_opt_in, created_at, vendors(slug)").eq("id", data.user.id).maybeSingle();
    return {
      id: data.user.id,
      email: data.user.email ?? "",
      name: p?.name || (data.user.email ?? "").split("@")[0],
      role: (p?.role as Role) ?? "cliente",
      vendor: (p?.vendors as { slug?: string } | null)?.slug ?? undefined,
      city: p?.city ?? undefined,
      marketing: !!p?.marketing_opt_in,
      createdAt: p?.created_at ?? data.user.created_at,
    };
  }
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  return users.find((u) => u.id === id) ?? null;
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
