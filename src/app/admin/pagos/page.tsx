import { PageHead, Panel, Stat, Table } from "@/components/dash";
import { payouts } from "@/lib/data/ops";
import { eur, getVendor } from "@/lib/queries";
import { DemoButton, StatusActions } from "../actions";
import { adminOnly } from "../guard";

export const metadata = { title: "Pagos a negocios" };

export default async function AdminPayouts() {
  await adminOnly("/admin/pagos");
  const pend = payouts.filter((p) => p.status === "pendiente");
  return (
    <>
      <PageHead title="Pagos a negocios" sub="Liquidación mensual de bonos canjeados (Stripe Connect o transferencia SEPA)." action={<DemoButton label="Pagar todo lo pendiente" />} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Pendiente de pagar" value={eur(pend.reduce((s, p) => s + p.net, 0))} tone="amber" hint={`${pend.length} liquidaciones`} />
        <Stat label="Comisión retenida (total)" value={eur(payouts.reduce((s, p) => s + p.commission, 0))} tone="green" />
        <Stat label="Pagado (total)" value={eur(payouts.filter((p) => p.status === "pagado").reduce((s, p) => s + p.net, 0))} />
      </div>
      <Panel className="mt-6">
        <Table head={["Periodo", "Negocio", "Bonos", "Bruto", "Comisión", "Neto", "Estado"]}>
          {payouts.map((p) => (
            <tr key={p.id}>
              <td className="px-5 py-2.5 font-semibold">{p.period}</td>
              <td className="px-5 py-2.5">{getVendor(p.vendor)?.name}</td>
              <td className="px-5 py-2.5">{p.vouchers}</td>
              <td className="px-5 py-2.5">{eur(p.gross)}</td>
              <td className="px-5 py-2.5 text-black/50">{eur(p.commission)}</td>
              <td className="px-5 py-2.5 font-bold">{eur(p.net)}</td>
              <td className="px-5 py-2.5">
                <StatusActions initial={p.status} actions={[{ label: "Marcar pagado", to: "pagado", when: ["pendiente"] }]} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
