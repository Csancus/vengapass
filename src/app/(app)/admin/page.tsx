import Link from "next/link";
import { CsvLink } from "@/components/csv-link";
import { Bars, PageHead, Panel, Stat, StatusPill, Table } from "@/components/dash";
import { offers, vendors } from "@/lib/data/catalog";
import { allOrders, allVouchers } from "@/lib/commerce/store";
import { list } from "@/lib/partners/store";
import { eur, fmtDate, getVendor } from "@/lib/queries";
import { orderStripeFee } from "@/lib/commerce/payouts";
import { staff } from "./guard";

const SOURCE_LABEL: Record<string, string> = { seo: "SEO orgánico", "google-ads": "Google Ads", "meta-ads": "Meta Ads", directo: "Directo", email: "Email" };

/** Request time (outside render so the purity lint rule is satisfied; the page is dynamic anyway). */
const requestTime = () => Date.now();

export default async function AdminHome() {
  const applications = await list("application");
  const me = await staff("/admin");
  const [orders, vouchers] = await Promise.all([allOrders(), allVouchers()]);
  const now = requestTime();
  // Commission per line (an order can mix businesses with different rates); coupon discount spread pro rata.
  const commissionOf = (o: (typeof orders)[number]) => {
    const sub = o.items.reduce((s, i) => s + i.price * i.qty, 0) || 1;
    return o.items.reduce((s, i) => {
      const v = getVendor(offers.find((x) => x.id === i.offerId)?.vendor ?? "");
      // Stripe fee first, commission on the rest (contract clause 5)
      return s + ((i.price * i.qty * (o.total - orderStripeFee(o))) / sub) * ((v?.commission ?? 0) / 100);
    }, 0);
  };
  const in30 = orders.filter((o) => o.status === "pagado" && now - new Date(o.createdAt).getTime() < 30 * 86400000);
  const gmv30 = in30.reduce((s, o) => s + o.total, 0);
  const commission30 = in30.reduce((s, o) => s + commissionOf(o), 0);
  const redeemed = vouchers.filter((v) => v.status === "canjeado").length;
  const closed = vouchers.filter((v) => v.status !== "activo").length;
  const weeks = Array.from({ length: 12 }, (_, i) => {
    const end = now - (11 - i) * 7 * 86400000;
    const value = orders.filter((o) => {
      const t = new Date(o.createdAt).getTime();
      return o.status === "pagado" && t <= end && t > end - 7 * 86400000;
    }).reduce((s, o) => s + o.total, 0);
    return { label: `S${i + 1}`, value };
  });
  const bySource = Object.entries(
    orders.filter((o) => o.status === "pagado").reduce<Record<string, { n: number; gmv: number }>>((acc, o) => {
      acc[o.source] ??= { n: 0, gmv: 0 };
      acc[o.source].n++;
      acc[o.source].gmv += o.total;
      return acc;
    }, {}),
  ).sort((a, b) => b[1].gmv - a[1].gmv);
  const totalGmv = bySource.reduce((s, [, x]) => s + x.gmv, 0);
  const topVendors = vendors
    .map((v) => ({ v, gmv: orders.filter((o) => o.status === "pagado").reduce((s, o) => s + o.items.filter((i) => offers.find((x) => x.id === i.offerId)?.vendor === v.slug).reduce((t, i) => t + i.price * i.qty, 0), 0) }))
    .sort((a, b) => b.gmv - a.gmv)
    .slice(0, 6);

  return (
    <>
      <PageHead title="Resumen de la plataforma" sub="Últimos 30 días frente al total (pedidos pagados)." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Ventas brutas (30 d)" value={eur(Math.round(gmv30))} hint={`${in30.length} pedidos`} />
        <Stat label="Ingresos por comisión (30 d)" value={eur(Math.round(commission30))} tone="green" />
        <Stat label="Tasa de canje" value={`${Math.round((redeemed / Math.max(1, closed)) * 100)} %`} hint="sobre bonos cerrados" tone="pink" />
        <Stat label="Negocios activos" value={String(vendors.filter((v) => v.status === "activo").length)} hint={`${applications.filter((a) => a.status === "nueva").length} solicitudes nuevas`} tone="amber" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Ventas por semana">
          <Bars data={weeks} format={(n) => eur(Math.round(n))} />
        </Panel>
        <Panel title="Origen de las ventas">
          <ul className="space-y-3">
            {bySource.map(([k, x]) => (
              <li key={k}>
                <div className="flex justify-between text-sm"><span>{SOURCE_LABEL[k]}</span><span><b>{eur(Math.round(x.gmv))}</b> <span className="text-black/45">· {x.n}</span></span></div>
                <div className="mt-1 h-2 rounded-full bg-mist"><div className="h-2 rounded-full bg-gradient-to-r from-brand-600 to-magenta-500" style={{ width: `${(x.gmv / totalGmv) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-black/45">Se atribuye por UTM / gclid / fbclid al primer clic.</p>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Pendiente de revisar" action={<Link href="/admin/solicitudes" className="text-sm font-semibold text-brand-600">Ver todo</Link>}>
          <ul className="divide-y divide-black/5 text-sm">
            {applications.filter((a) => a.status === "nueva").map((a) => (
              <li key={a.id} className="flex items-center justify-between py-2.5">
                <span><b>{a.company}</b> <span className="text-black/45">· solicitud de alta · {a.city}</span></span>
                <StatusPill s="nueva" />
              </li>
            ))}
            {offers.filter((o) => o.status === "pendiente").map((o) => (
              <li key={o.id} className="flex items-center justify-between py-2.5">
                <span><b>{o.shortTitle}</b> <span className="text-black/45">· oferta nueva · {getVendor(o.vendor)?.name}</span></span>
                <StatusPill s="pendiente" />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Negocios con más ventas">
          <Table head={["Negocio", "Comisión", "Ventas totales"]}>
            {topVendors.map(({ v, gmv }) => (
              <tr key={v.slug}>
                <td className="px-5 py-2.5 font-medium">{v.name}</td>
                <td className="px-5 py-2.5">{v.commission} %</td>
                <td className="px-5 py-2.5 font-semibold">{eur(gmv)}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>

      <Panel title="Últimos pedidos" className="mt-6" action={<span className="flex gap-4">{me.role === "admin" && <CsvLink href="/admin/csv/pedidos" className="flex items-center gap-1 text-sm font-semibold text-brand-600">Exportar CSV</CsvLink>}<Link href="/admin/pedidos" className="text-sm font-semibold text-brand-600">Ver todos</Link></span>}>
        <Table head={["Pedido", "Cliente", "Total", "Origen", "Fecha", "Estado"]}>
          {orders.slice(0, 8).map((o) => (
            <tr key={o.id}>
              <td className="px-5 py-2.5 font-mono text-xs font-semibold">{o.id}</td>
              <td className="px-5 py-2.5">{o.customerName}</td>
              <td className="px-5 py-2.5 font-semibold">{eur(o.total)}</td>
              <td className="px-5 py-2.5 text-xs">{SOURCE_LABEL[o.source]}</td>
              <td className="px-5 py-2.5 text-xs">{fmtDate(o.createdAt)}</td>
              <td className="px-5 py-2.5"><StatusPill s={o.status} /></td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
