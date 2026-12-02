import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "./data/ops";
import type { Role, User } from "./types";

export const SESSION_COOKIE = "vp_session";

/**
 * DEMO auth: the session cookie holds a demo user id. In production this is
 * replaced by Supabase Auth (see supabase/schema.sql – profiles.role).
 */
export async function getUser(): Promise<User | null> {
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  return users.find((u) => u.id === id) ?? null;
}

export async function requireRole(roles: Role[], next: string): Promise<User> {
  const user = await getUser();
  if (!user) redirect(`/acceder?next=${encodeURIComponent(next)}`);
  if (!roles.includes(user.role)) redirect(homeFor(user.role));
  return user;
}

export function homeFor(role: Role) {
  switch (role) {
    case "admin":
    case "editor":
      return "/admin";
    case "colaborador":
      return "/panel";
    case "empleado":
      return "/panel/canjear";
    default:
      return "/mi-cuenta";
  }
}

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrador",
  editor: "Editor de contenido",
  colaborador: "Colaborador (negocio)",
  empleado: "Empleado del negocio",
  cliente: "Cliente",
};
