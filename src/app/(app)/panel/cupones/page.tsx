import { PageHead, Panel } from "@/components/dash";
import { CouponForm } from "@/components/coupons";
import { CouponTable } from "@/components/coupon-table";
import { allCoupons, getCoupon } from "@/lib/commerce/store";
import { vendorContext } from "../data";

export const metadata = { title: "Cupones" };

export default async function PartnerCoupons({ searchParams }: PageProps<"/panel/cupones">) {
  const { vendor } = await vendorContext("/panel/cupones");
  const editId = String((await searchParams).editar ?? "");
  const mine = (await allCoupons()).filter((c) => c.owner === "partner" && c.vendor === vendor.slug);
  const found = editId ? await getCoupon(editId) : undefined;
  const editing = found && found.owner === "partner" && found.vendor === vendor.slug ? found : undefined;
  return (
    <>
      <PageHead
        title="Cupones"
        sub="Crea códigos de descuento solo para tus ofertas. El descuento reduce el importe de la venta, y la comisión se calcula sobre el importe ya descontado."
      />
      <Panel title={editing ? `Editar cupón ${editing.code}` : "Nuevo cupón"}>
        <CouponForm coupon={editing} cancelHref="/panel/cupones" />
      </Panel>
      <Panel title={`Mis cupones (${mine.length})`} className="mt-6">
        <CouponTable list={mine} editBase="/panel/cupones" showScope={false} />
      </Panel>
    </>
  );
}
