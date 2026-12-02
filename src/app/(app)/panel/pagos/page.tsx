import { PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { eur, fmtDate } from "@/lib/queries";
import { maskIban } from "@/lib/partners/contract-fill";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";
import { IbanForm } from "./iban-form";

export const metadata = { title: "Pagos" };

export default async function Payouts() {
  const { vendor, myPayouts } = await vendorContext("/panel/pagos");
  const pending = myPayouts.filter((p) => p.status === "pendiente");
  const app = (await list("application")).find((a) => a.vendorSlug === vendor.slug);
  const iban = app?.payoutIban ?? app?.contract?.iban;
  const paid = myPayouts.filter((p) => p.status === "pagado");
  return (
    <>
      <PageHead title="Pagos" sub="Te pagamos por transferencia los bonos canjeados de cada mes, hasta el día 15 del mes siguiente. Envíanos antes del día 5 el listado de códigos canjeados (o valídalos en Canjear)." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Pendiente de pago" value={eur(pending.reduce((s, p) => s + p.net, 0))} tone="amber" hint="Canjes de noviembre" />
        <Stat label="Pagado (total)" value={eur(paid.reduce((s, p) => s + p.net, 0))} tone="green" />
        <Stat label="Tu comisión" value={`${vendor.commission} %`} hint={vendor.commission === 0 ? "Promo de lanzamiento" : "Sobre bonos canjeados"} />
      </div>
      <Panel title="Liquidaciones" className="mt-6">
        <Table head={["Periodo", "Bonos canjeados", "Bruto", "Comisión", "Neto", "Estado", "Pagado", "Factura"]}>
          {myPayouts.map((p) => (
            <tr key={p.id}>
              <td className="px-5 py-3 font-semibold">{p.period}</td>
              <td className="px-5 py-3">{p.vouchers}</td>
              <td className="px-5 py-3">{eur(p.gross)}</td>
              <td className="px-5 py-3 text-black/50">-{eur(p.commission)}</td>
              <td className="px-5 py-3 font-bold">{eur(p.net)}</td>
              <td className="px-5 py-3"><StatusPill s={p.status} /></td>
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
