import { PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { CsvLink } from "@/components/csv-link";
import { eur, fmtDate } from "@/lib/queries";
import { maskIban } from "@/lib/partners/contract-fill";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";
import { IbanForm } from "./iban-form";

export const metadata = { title: "Pagos" };
export const dynamic = "force-dynamic";

export default async function Payouts() {
  const { vendor, myPayouts } = await vendorContext("/panel/pagos");
  const pending = myPayouts.filter((p) => p.status === "pendiente");
  const held = myPayouts.filter((p) => p.status === "retenido");
  const app = (await list("application")).find((a) => a.vendorSlug === vendor.slug);
  const iban = app?.payoutIban ?? app?.contract?.iban;
  const paid = myPayouts.filter((p) => p.status === "pagado");
  return (
    <>
      <PageHead
        title="Pagos"
        sub="Te pagamos por transferencia los bonos canjeados de cada mes, hasta el día 15 del mes siguiente. Solo se liquidan bonos canjeados. Envíanos antes del día 5 el listado de códigos canjeados (o valídalos en Canjear)."
        action={
          <div className="flex flex-wrap gap-2">
            <CsvLink href="/panel/pagos/csv">Liquidaciones CSV</CsvLink>
            <CsvLink href="/panel/pagos/csv?tipo=lineas">Detalle por bono CSV</CsvLink>
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Pendiente de pago" value={eur(pending.reduce((s, p) => s + p.net, 0))} tone="amber" hint={`${pending.length} liquidaciones`} />
        <Stat label="Pagado (total)" value={eur(paid.reduce((s, p) => s + p.net, 0))} tone="green" />
        <Stat label="Tu comisión" value={`${vendor.commission} %`} hint={vendor.commission === 0 ? "La comisión que elegiste" : "Sobre el importe tras la comisión de Stripe"} />
      </div>
      {held.length > 0 && (
        <div role="status" className="mt-6 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-orange-900" data-testid="held-payouts">
          <b>Liquidaciones retenidas ({eur(held.reduce((s, p) => s + p.net, 0))})</b>
          <ul className="mt-1 list-inside list-disc">
            {held.map((p) => <li key={p.id}>{p.period}: {p.holdReason}</li>)}
          </ul>
          <p className="mt-1 text-orange-800/80">Según la cláusula 5 del contrato, retenemos el pago mientras revisamos una disputa, un contracargo o una posible incidencia. Te avisaremos por email al liberarlo.</p>
        </div>
      )}
      <p className="mt-6 rounded-2xl bg-mist px-4 py-3 text-xs text-black/60">Cómo se calcula (cláusula 5 del contrato): primero se descuenta la comisión de Stripe de cada pago (tarjetas UE: 1,4 % + 0,25 € por operación; se usa la comisión real cuando Stripe la confirma). Sobre el importe restante se aplica tu comisión del {vendor.commission} %; el resto es lo que te pagamos.</p>
      <Panel title="Liquidaciones" className="mt-6">
        <Table head={["Periodo", "Bonos canjeados", "Bruto", "Stripe", "Comisión", "Neto", "Estado", "Pagado", "Factura"]}>
          {myPayouts.map((p) => (
            <tr key={p.id}>
              <td className="px-5 py-3 font-semibold">{p.period}</td>
              <td className="px-5 py-3">{p.vouchers}</td>
              <td className="px-5 py-3">{eur(p.gross)}</td>
              <td className="px-5 py-3 text-black/50">-{eur(p.stripeFee ?? 0)}</td>
              <td className="px-5 py-3 text-black/50">-{eur(p.commission)}</td>
              <td className="px-5 py-3 font-bold">{eur(p.net)}</td>
              <td className="px-5 py-3">
                <StatusPill s={p.status} />
                {p.status === "retenido" && p.holdReason && <p className="mt-1 max-w-56 text-xs text-orange-800">{p.holdReason}</p>}
              </td>
              <td className="px-5 py-3 text-xs">{p.paidAt ? fmtDate(p.paidAt) : "—"}</td>
              <td className="px-5 py-3 text-xs font-semibold text-brand-600">{p.status === "pagado" ? "PDF" : "—"}</td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Panel title="Cuenta bancaria" className="mt-6">
        {app ? <IbanForm current={iban ? maskIban(iban) : undefined} /> : <p className="text-sm text-black/60">IBAN terminado en <b>•••• 4821</b> (demo).</p>}
      </Panel>
    </>
  );
}
