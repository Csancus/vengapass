import { PageHead, Panel } from "@/components/dash";
import { ContractView } from "@/components/contract-view";
import { eur, fmtDate } from "@/lib/queries";
import { exitReport } from "@/lib/partners/lifecycle";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";
import { ExitForm } from "./exit-form";

export const metadata = { title: "Contrato" };
export const dynamic = "force-dynamic";

export default async function MyContract() {
  const { vendor, user } = await vendorContext("/panel/contrato");
  const app = (await list("application")).find((a) => a.vendorSlug === vendor.slug || (a.email === user.email && a.contract));
  const exit = (await list("exit")).find((e) => e.vendorSlug === vendor.slug && e.status !== "reactivada");
  const report = exit?.report ?? (await exitReport(vendor.slug));
  const pendingNet = report.pendingPayouts.reduce((s, p) => s + p.net, 0);
  return (
    <>
      <PageHead title="Contrato de colaboración" sub="Tu copia del contrato firmado con Vengapass." />
      {app?.contract ? (
        <>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a PDF download (route handler), not a page */}
          <a href="/panel/contrato/pdf" download className="btn-primary btn-sm mb-3" data-testid="my-contract-pdf">Descargar contrato (PDF)</a>
          <ContractView c={app.contract} />
        </>
      ) : (
        <Panel>
          <p className="text-sm text-black/60">
            No encontramos un contrato firmado online para {vendor.name}. Si lo firmaste en papel o antes del nuevo sistema, pídenos una copia en info@vengapass.com.
          </p>
        </Panel>
      )}
      <Panel title="Baja del contrato (cláusula 9)" className="mt-6">
        {exit ? (
          <div className="space-y-2 text-sm" data-testid="exit-status">
            <p>
              <b>{exit.status === "cerrado" ? "Cuenta cerrada" : "Baja en curso"}</b> desde el {fmtDate(exit.createdAt)}
              {exit.closedAt ? ` · cerrada el ${fmtDate(exit.closedAt)}` : ""}.
            </p>
            <p className="text-black/60">Tus ofertas ya no se venden. Sigue validando en «Validar bonos» los bonos vendidos hasta que caduquen: sin el código no podemos liquidar el consumo.</p>
            <ul className="list-inside list-disc text-black/70">
              <li>Bonos vendidos sin canjear: <b>{report.activeVouchers}</b> ({eur(report.activeValue)}){report.lastExpiry ? `, el último caduca el ${fmtDate(report.lastExpiry)}` : ""}</li>
              <li>Liquidaciones pendientes: <b>{report.pendingPayouts.length}</b> ({eur(pendingNet)})</li>
              <li>Canjes pendientes de liquidar: <b>{report.unsettledRedeemed}</b> (aprox. {eur(report.unsettledNet)})</li>
            </ul>
            <p className="text-black/50">¿Quieres volver? Escríbenos a info@vengapass.com y reactivamos tu cuenta.</p>
          </div>
        ) : (
          <div className="space-y-3 text-sm">
            <p className="text-black/60">El contrato no tiene permanencia: puedes darte de baja cuando quieras y sin penalización. Al pedir la baja tus ofertas dejan de venderse y te enviamos por email el informe de obligaciones pendientes. Ahora mismo:</p>
            <ul className="list-inside list-disc text-black/70">
              <li>Bonos vendidos sin canjear: <b>{report.activeVouchers}</b> ({eur(report.activeValue)})</li>
              <li>Liquidaciones pendientes: <b>{report.pendingPayouts.length}</b> ({eur(pendingNet)})</li>
            </ul>
            <ExitForm />
          </div>
        )}
      </Panel>
    </>
  );
}
