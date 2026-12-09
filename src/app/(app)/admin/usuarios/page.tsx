import { PageHead, Panel, Table } from "@/components/dash";
import { ROLE_LABEL } from "@/lib/auth";
import { users as demoUsers } from "@/lib/data/ops";
import { fmtDate, getVendor } from "@/lib/queries";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Role, User } from "@/lib/types";
import { RoleSelect } from "./role-select";
import { adminOnly } from "../guard";

export const metadata = { title: "Usuarios y roles" };
export const dynamic = "force-dynamic";

const PERMS: { role: Role; can: string }[] = [
  { role: "admin", can: "Todo: negocios, comisiones, pedidos, reembolsos, pagos, usuarios y ajustes." },
  { role: "editor", can: "Moderar ofertas, landings SEO y blog. Sin datos de pago ni de clientes." },
  { role: "colaborador", can: "Su negocio: ofertas, ventas, validación, pagos y equipo." },
  { role: "empleado", can: "Solo validar bonos de su negocio." },
  { role: "cliente", can: "Comprar, ver sus bonos y pedidos, gestionar su perfil." },
];

/** Database mode: the real accounts (profiles + auth e-mail); preview: the demo users. */
async function listUsers(): Promise<User[]> {
  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return demoUsers;
  const db = createAdminClient();
  const [{ data: profiles, error }, { data: auth }] = await Promise.all([
    db.from("profiles").select("id, name, role, created_at, vendors(slug)").order("created_at"),
    db.auth.admin.listUsers({ perPage: 1000 }),
  ]);
  if (error) throw new Error(error.message);
  const emailOf = new Map((auth?.users ?? []).map((u) => [u.id, u.email ?? ""]));
  return (profiles ?? []).map((p) => {
    const email = emailOf.get(p.id) ?? "";
    const v = (Array.isArray(p.vendors) ? p.vendors[0] : p.vendors) as { slug?: string } | null;
    return { id: p.id, name: p.name || email.split("@")[0], email, role: p.role as Role, vendor: v?.slug, createdAt: p.created_at ?? new Date().toISOString() };
  });
}

export default async function Users() {
  await adminOnly("/admin/usuarios");
  const users = await listUsers();
  const options = (Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }));
  return (
    <>
      <PageHead title="Usuarios y roles" />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Usuarios">
          <Table head={["Nombre", "Email", "Negocio", "Alta", "Rol"]}>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3 font-medium">{u.name}</td>
                <td className="px-5 py-3">{u.email}</td>
                <td className="px-5 py-3 text-xs">{u.vendor ? getVendor(u.vendor)?.name : "—"}</td>
                <td className="px-5 py-3 text-xs">{fmtDate(u.createdAt)}</td>
                <td className="px-5 py-3"><RoleSelect userId={u.id} value={u.role} options={options} label={`Rol de ${u.name}`} /></td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Permisos por rol">
          <ul className="space-y-3 text-sm">
            {PERMS.map((p) => (
              <li key={p.role}>
                <b>{ROLE_LABEL[p.role]}</b>
                <p className="text-black/60">{p.can}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
