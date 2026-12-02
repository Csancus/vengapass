import { PageHead, Panel } from "@/components/dash";
import { fmtDate, getOfferById } from "@/lib/queries";
import { vendorContext } from "../data";
import { SalesTable } from "./sales-table";

export const metadata = { title: "Ventas y bonos" };

export default async function Sales() {
  const { myVouchers } = await vendorContext("/panel/ventas");
  const rows = [...myVouchers]
    .sort((a, b) => b.purchasedAt.localeCompare(a.purchasedAt))
    .map((v) => {
      const o = getOfferById(v.offerId)!;
      return { code: v.code, orderId: v.orderId, holder: v.holder, offer: o.shortTitle, price: v.paid ?? o.price, status: v.status, purchased: fmtDate(v.purchasedAt), expires: fmtDate(v.expiresAt) };
    });
  return (
    <>
      <PageHead title="Ventas y bonos" sub="Todos los bonos vendidos de tus ofertas. Para reservar, el cliente te dará el número de pedido." />
      <Panel>
        <SalesTable rows={rows} />
      </Panel>
    </>
  );
}
