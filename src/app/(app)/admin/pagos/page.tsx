import { PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { CsvLink } from "@/components/csv-link";
import { holdPayout, markPayoutPaid, releasePayout } from "@/app/actions/lifecycle";
import { payoutsWithState } from "@/lib/partners/lifecycle";
import { eur, getVendor } from "@/lib/queries";
import { DemoButton } from "../actions";
import { adminOnly } from "../guard";
import { ReviewActions } from "../review-actions";

export const metadata = { title: "Pagos a negocios" };
export const dynamic = "force-dynamic";

export default async function AdminPayouts() {
  await adminOnly("/admin/pagos");
  const payouts = await payoutsWithState();
  const pend = payouts.filter((p) => p.status === "pendiente");
  const held = payouts.filter((p) => p.status === "retenido");
  return (
    <>
      <PageHead
        title="Pagos a negocios"
        sub="Liquidación mensual de bonos canjeados (solo canjeados). Retén un pago si hay una disputa, un contracargo o una revisión antifraude (cláusula 5)."
        action={
          <div className="flex flex-wrap gap-2">
            <CsvLink href="/admin/csv/pagos">Exportar CSV</CsvLink>
            <DemoButton label="Pagar todo lo pendiente" />
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Pendiente de pagar" value={eur(pend.reduce((s, p) => s + p.net, 0))} tone="amber" hint={`${pend.length} liquidaciones`} />
        <Stat label="Retenido" value={eur(held.reduce((s, p) => s + p.net, 0))} tone="pink" hint={`${held.length} liquidaciones`} />
        <Stat label="Comisión retenida (total)" value={eur(payouts.reduce((s, p) => s + p.commission, 0))} tone="green" />
        <Stat label="Pagado (total)" value={eur(payouts.filter((p) => p.status === "pagado").reduce((s, p) => s + p.net, 0))} />
      </div>
      <Panel className="mt-6">
        <Table head={["Periodo", "Negocio", "Bonos", "Bruto", "Comisión", "Neto", "Estado"]}>
          {payouts.map((p) => (
            <tr key={p.id} data-payout={p.id}>
              <td className="px-5 py-2.5 font-semibold">{p.period}</td>
              <td className="px-5 py-2.5">{getVendor(p.vendor)?.name}</td>
              <td className="px-5 py-2.5">{p.vouchers}</td>
              <td className="px-5 py-2.5">{eur(p.gross)}</td>
              <td className="px-5 py-2.5 text-black/50">{eur(p.commission)}</td>
              <td className="px-5 py-2.5 font-bold">{eur(p.net)}</td>
              <td className="px-5 py-2.5">
                <div className="flex items-start justify-end gap-2">
                  <div className="text-right">
                    <StatusPill s={p.status} />
                    {p.holdReason && <p className="mt-1 max-w-48 text-xs text-orange-800">{p.holdReason}</p>}
                  </div>
                  <ReviewActions
                    actions={[
                      ...(p.status === "pendiente"
                        ? [
                            { label: "Marcar pagado", run: markPayoutPaid.bind(null, p.id) },
                            { label: "Retener", run: holdPayout.bind(null, p.id), tone: "danger" as const, needsNote: "Motivo (disputa, contracargo, revisión antifraude…). Lo verá el negocio." },
                          ]
                        : []),
                      ...(p.status === "retenido" ? [{ label: "Liberar", run: releasePayout.bind(null, p.id), tone: "ghost" as const, needsNote: "Nota para el negocio (opcional)" }] : []),
                    ]}
                  />
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
