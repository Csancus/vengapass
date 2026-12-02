import { PageHead, Panel, Table } from "@/components/dash";
import { ROLE_LABEL } from "@/lib/auth";
import { fmtDate } from "@/lib/queries";
import { vendorContext } from "../data";
import { InviteForm } from "./invite";

export const metadata = { title: "Equipo" };

export default async function Team() {
  const { team } = await vendorContext("/panel/equipo");
  return (
    <>
      <PageHead title="Equipo" sub="Los empleados solo pueden validar bonos. No ven ventas, pagos ni datos del negocio." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Usuarios">
          <Table head={["Nombre", "Email", "Rol", "Desde"]}>
            {team.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3 font-medium">{u.name}</td>
                <td className="px-5 py-3">{u.email}</td>
                <td className="px-5 py-3">{ROLE_LABEL[u.role]}</td>
                <td className="px-5 py-3 text-xs">{fmtDate(u.createdAt)}</td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Invitar a un empleado">
          <InviteForm />
        </Panel>
      </div>
    </>
  );
}
