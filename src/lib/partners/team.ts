import "server-only";
import { users } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

// A business's team (Panel › Equipo): the owner (colaborador) and the employees (empleado) it invited.
// Database mode: profiles.vendor_id + role (auth user created on invite, logs in with the e-mail link);
// preview: the in-memory demo users. Employees only reach /panel/canjear (panel layout + requireRole).

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

async function vendorId(slug: string): Promise<string | undefined> {
  const { data } = await createAdminClient().from("vendors").select("id").eq("slug", slug).maybeSingle();
  return data?.id as string | undefined;
}

export async function vendorTeam(slug: string): Promise<TeamMember[]> {
  if (!dbMode()) return users.filter((u) => u.vendor === slug).map((u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt }));
  const vid = await vendorId(slug);
  if (!vid) return [];
  const db = createAdminClient();
  const { data } = await db.from("profiles").select("id, name, role, created_at").eq("vendor_id", vid).in("role", ["colaborador", "empleado"]).order("created_at");
  return Promise.all(
    (data ?? []).map(async (p) => {
      const email = (await db.auth.admin.getUserById(p.id)).data.user?.email ?? "";
      return { id: p.id as string, name: (p.name as string) || email.split("@")[0], email, role: p.role as Role, createdAt: p.created_at as string };
    }),
  );
}

export type TeamResult = { ok: true; created: boolean } | { ok: false; error: string };

const roleClash = (role: Role, sameVendor: boolean): string | undefined =>
  role === "empleado" ? (sameVendor ? "Esta persona ya está en tu equipo." : "Esta persona ya es empleada de otro negocio.") : role !== "cliente" ? "Esta dirección ya tiene otra cuenta profesional en Vengapass. Escríbenos a info@vengapass.com." : undefined;

/** Adds an employee: finds or creates the account, then role empleado + this business. Customers keep their account. */
export async function addEmployee(vendorSlug: string, email: string, name: string): Promise<TeamResult> {
  if (!dbMode()) {
    const u = users.find((x) => x.email.toLowerCase() === email);
    if (u) {
      const clash = roleClash(u.role, u.vendor === vendorSlug);
      if (clash) return { ok: false, error: clash };
      Object.assign(u, { role: "empleado", vendor: vendorSlug });
      return { ok: true, created: false };
    }
    users.push({ id: `u-emp-${Date.now().toString(36)}`, name, email, role: "empleado", vendor: vendorSlug, createdAt: new Date().toISOString().slice(0, 10) });
    return { ok: true, created: true };
  }
  const vid = await vendorId(vendorSlug);
  if (!vid) return { ok: false, error: "No encontramos tu negocio en la base de datos." };
  const db = createAdminClient();
  const { data: all } = await db.auth.admin.listUsers({ perPage: 1000 });
  let uid = all?.users.find((u) => u.email?.toLowerCase() === email)?.id;
  let created = false;
  if (uid) {
    const { data: p } = await db.from("profiles").select("role, vendor_id").eq("id", uid).maybeSingle();
    const clash = p && roleClash(p.role as Role, p.vendor_id === vid);
    if (clash) return { ok: false, error: clash };
  } else {
    const { data, error } = await db.auth.admin.createUser({ email, email_confirm: true, user_metadata: { name } });
    if (error || !data.user) return { ok: false, error: `No se pudo crear la cuenta: ${error?.message ?? "error"}` };
    uid = data.user.id;
    created = true;
  }
  const { data: cur } = await db.from("profiles").select("name").eq("id", uid).maybeSingle();
  const { error } = await db.from("profiles").upsert({ id: uid, name: (!created && cur?.name) || name, role: "empleado", vendor_id: vid });
  if (error) return { ok: false, error: error.message };
  return { ok: true, created };
}

/** Removes an employee of this business: back to a plain customer account (role cliente, no business). */
export async function removeEmployee(vendorSlug: string, userId: string): Promise<{ ok: true; member: TeamMember } | { ok: false; error: string }> {
  const member = (await vendorTeam(vendorSlug)).find((m) => m.id === userId);
  if (!member || member.role !== "empleado") return { ok: false, error: "Esta persona no es empleada de tu negocio." };
  if (!dbMode()) {
    const u = users.find((x) => x.id === userId);
    if (u) Object.assign(u, { role: "cliente", vendor: undefined });
    return { ok: true, member };
  }
  const vid = await vendorId(vendorSlug);
  const { data, error } = await createAdminClient().from("profiles").update({ role: "cliente", vendor_id: null }).eq("id", userId).eq("vendor_id", vid!).eq("role", "empleado").select("id");
  if (error || !data?.length) return { ok: false, error: error?.message ?? "No se pudo quitar." };
  return { ok: true, member };
}
