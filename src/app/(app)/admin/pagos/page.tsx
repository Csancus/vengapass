import { PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { CsvLink } from "@/components/csv-link";
import { holdPayout, markPayoutPaid, markSepaBatchPaid, releasePayout } from "@/app/actions/lifecycle";
import { sepaPlan } from "@/lib/commerce/sepa";
import { payoutsWithState } from "@/lib/partners/lifecycle";
import { eur, getVendor } from "@/lib/queries";
import { adminOnly } from "../guard";
import { ReviewActions } from "../review-actions";

export const metadata = { title: "Pagos a negocios" };
export const dynamic = "force-dynamic";

export default async function AdminPayouts() {
  await adminOnly("/admin/pagos");
  const payouts = await payoutsWithState();
  const sepa = await sepaPlan();
  const sepaTotal = sepa.ready.reduce((s, l) => s + l.payout.net, 0);
  const pend = payouts.filter((p) => p.status === "pendiente");
  const held = payouts.filter((p) => p.status === "retenido");
  return (
    <>
      <PageHead
        title="Pagos a negocios"
        sub="Liquidación mensual de bonos canjeados (solo canjeados). Primero se descuenta la comisión de Stripe y la comisión se aplica sobre el resto (cláusula 5). Retén un pago si hay una disputa, un contracargo o una revisión antifraude (cláusula 5)."
        action={
          <div className="flex flex-wrap gap-2">
            <CsvLink href="/admin/csv/pagos">Exportar CSV</CsvLink>
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Pendiente de pagar" value={eur(pend.reduce((s, p) => s + p.net, 0))} tone="amber" hint={`${pend.length} liquidaciones`} />
        <Stat label="Retenido" value={eur(held.reduce((s, p) => s + p.net, 0))} tone="pink" hint={`${held.length} liquidaciones`} />
        <Stat label="Comisión retenida (total)" value={eur(payouts.reduce((s, p) => s + p.commission, 0))} tone="green" />
        <Stat label="Pagado (total)" value={eur(payouts.filter((p) => p.status === "pagado").reduce((s, p) => s + p.net, 0))} />
      </div>
      <Panel className="mt-6" title="Transferencia SEPA (lote mensual)">
        <div data-testid="sepa">
        <p className="text-sm text-black/60">
          Fichero XML (pain.001) con las liquidaciones pendientes de meses cerrados que tienen IBAN, para importarlo en la banca online.
          Cuando el banco haya ejecutado las transferencias, márcalas como pagadas.
        </p>
        {!sepa.debtorIban && <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Falta la cuenta de cargo: configura <code>SEPA_DEBTOR_IBAN</code> (y opcionalmente <code>SEPA_DEBTOR_BIC</code>, <code>SEPA_DEBTOR_NAME</code>).</p>}
        {sepa.missingIban.length > 0 && (
          <p className="mt-3 rounded-xl bg-orange-50 px-3 py-2 text-sm text-orange-900">
            Sin IBAN (no entran en el fichero): {sepa.missingIban.map((p) => `${getVendor(p.vendor)?.name ?? p.vendor} ${p.period} (${eur(p.net)})`).join(" · ")}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm"><b>{sepa.ready.length}</b> transferencias · <b>{eur(sepaTotal)}</b></span>
          {sepa.ready.length > 0 && sepa.debtorIban && (
            <a href="/admin/sepa" className="btn btn-primary text-sm" download>Descargar fichero SEPA</a>
          )}
          {sepa.ready.length > 0 && <ReviewActions actions={[{ label: `Marcar el lote como pagado (${sepa.ready.length})`, run: markSepaBatchPaid }]} />}
        </div>
        </div>
      </Panel>
      <Panel className="mt-6">
        <Table head={["Periodo", "Negocio", "Bonos", "Bruto", "Stripe", "Comisión", "Neto", "Estado"]}>
          {payouts.map((p) => (
            <tr key={p.id} data-payout={p.id}>
              <td className="px-5 py-2.5 font-semibold">{p.period}</td>
              <td className="px-5 py-2.5">{getVendor(p.vendor)?.name}</td>
              <td className="px-5 py-2.5">{p.vouchers}</td>
              <td className="px-5 py-2.5">{eur(p.gross)}</td>
              <td className="px-5 py-2.5 text-black/50">{eur(p.stripeFee ?? 0)}</td>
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
