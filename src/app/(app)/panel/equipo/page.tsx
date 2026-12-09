import { PageHead, Panel, Table } from "@/components/dash";
import { removeEmployee } from "@/app/actions/panel";
import { ROLE_LABEL } from "@/lib/auth";
import { vendorTeam } from "@/lib/partners/team";
import { fmtDate } from "@/lib/queries";
import { ReviewActions } from "../../admin/review-actions";
import { vendorContext } from "../data";
import { InviteForm } from "./invite";

export const metadata = { title: "Equipo" };
export const dynamic = "force-dynamic";

export default async function Team() {
  const { vendor } = await vendorContext("/panel/equipo");
  const team = await vendorTeam(vendor.slug);
  return (
    <>
      <PageHead title="Equipo" sub="Los empleados solo pueden validar bonos. No ven ventas, pagos ni datos del negocio." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Usuarios">
          <Table head={["Nombre", "Email", "Rol", "Desde", ""]}>
            {team.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3 font-medium">{u.name}</td>
                <td className="px-5 py-3">{u.email}</td>
                <td className="px-5 py-3">{ROLE_LABEL[u.role]}</td>
                <td className="px-5 py-3 text-xs">{fmtDate(u.createdAt)}</td>
                <td className="px-5 py-3">{u.role === "empleado" && <ReviewActions actions={[{ label: "Quitar", run: removeEmployee.bind(null, u.id), tone: "danger" }]} />}</td>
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
