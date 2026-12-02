import Link from "next/link";
import { ScanLine } from "lucide-react";
import { Bars, PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { eur, fmtDate, getOfferById } from "@/lib/queries";
import { vendorContext } from "./data";

export default async function VendorHome() {
  const { vendor, myOffers, myVouchers, myPayouts } = await vendorContext("/panel");
  const now = new Date("2026-12-02").getTime();
  const last30 = myVouchers.filter((v) => now - new Date(v.purchasedAt).getTime() < 30 * 86400000);
  const revenue30 = last30.reduce((s, v) => s + (getOfferById(v.offerId)?.price ?? 0), 0);
  const redeemed = myVouchers.filter((v) => v.status === "canjeado").length;
  const active = myVouchers.filter((v) => v.status === "activo").length;
  const pending = myPayouts.filter((p) => p.status === "pendiente").reduce((s, p) => s + p.net, 0);

  const weeks = Array.from({ length: 12 }, (_, i) => {
    const end = now - (11 - i) * 7 * 86400000;
    const n = myVouchers.filter((v) => {
      const t = new Date(v.purchasedAt).getTime();
      return t <= end && t > end - 7 * 86400000;
    }).length;
    return { label: `S${i + 1}`, value: n };
  });

  const top = [...myOffers].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const recent = myVouchers.filter((v) => v.redeemedAt).sort((a, b) => b.redeemedAt!.localeCompare(a.redeemedAt!)).slice(0, 6);

  return (
    <>
      <PageHead
        title={`Hola, ${vendor.name}`}
        sub="Así va tu negocio en Vengapass."
        action={<Link href="/panel/canjear" className="btn-primary"><ScanLine className="size-4" /> Validar bono</Link>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Ventas (30 días)" value={eur(revenue30)} hint={`${last30.length} bonos`} />
        <Stat label="Bonos por canjear" value={String(active)} hint="Clientes que van a venir" tone="pink" />
        <Stat label="Canjeados (total)" value={String(redeemed)} tone="green" />
        <Stat label="Próximo pago" value={eur(pending)} hint={vendor.commission === 0 ? "0 % comisión (lanzamiento)" : `Comisión ${vendor.commission} %`} tone="amber" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Bonos vendidos por semana">
          <Bars data={weeks} />
        </Panel>
        <Panel title="Embudo (30 días)">
          {[
            ["Visitas a tus ofertas", 1840],
            ["Añadidos al carrito", 212],
            ["Compras", last30.length],
            ["Canjes", last30.filter((v) => v.status === "canjeado").length],
          ].map(([k, n], i, arr) => (
            <div key={k} className="mb-3">
              <div className="flex justify-between text-sm"><span>{k}</span><b>{n}</b></div>
              <div className="mt-1 h-2 rounded-full bg-mist"><div className="h-2 rounded-full bg-gradient-to-r from-brand-600 to-magenta-500" style={{ width: `${Math.max(3, (Number(n) / Number(arr[0][1])) * 100)}%` }} /></div>
            </div>
          ))}
          <p className="mt-2 text-xs text-black/45">Visitas y carrito: datos de ejemplo hasta conectar la analítica.</p>
        </Panel>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Tus ofertas más vendidas" action={<Link href="/panel/ofertas" className="text-sm font-semibold text-brand-600">Gestionar</Link>}>
          <Table head={["Oferta", "Precio", "Vendidos", "Estado"]}>
            {top.map((o) => (
              <tr key={o.id}>
                <td className="px-5 py-2.5 font-medium">{o.shortTitle}</td>
                <td className="px-5 py-2.5">{eur(o.price)}</td>
                <td className="px-5 py-2.5">{o.sold}</td>
                <td className="px-5 py-2.5"><StatusPill s={o.status} /></td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Últimos canjes">
          <Table head={["Código", "Cliente", "Oferta", "Fecha"]}>
            {recent.map((v) => (
              <tr key={v.code}>
                <td className="px-5 py-2.5 font-mono text-xs">{v.code}</td>
                <td className="px-5 py-2.5">{v.holder}</td>
                <td className="px-5 py-2.5">{getOfferById(v.offerId)?.shortTitle}</td>
                <td className="px-5 py-2.5">{fmtDate(v.redeemedAt!)}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}
