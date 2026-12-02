import { PageHead, Panel } from "@/components/dash";
import { CouponForm } from "@/components/coupons";
import { CouponTable } from "@/components/coupon-table";
import { allCoupons, getCoupon } from "@/lib/commerce/store";
import { allCategories, allVendors } from "@/lib/queries";
import { adminOnly } from "../guard";

export const metadata = { title: "Cupones" };

export default async function AdminCoupons({ searchParams }: PageProps<"/admin/cupones">) {
  await adminOnly("/admin/cupones");
  const editId = String((await searchParams).editar ?? "");
  const [list, editing] = await Promise.all([allCoupons(), editId ? getCoupon(editId) : undefined]);
  return (
    <>
      <PageHead
        title="Cupones"
        sub="Códigos de descuento para el checkout. El descuento reduce el importe sobre el que se calcula la comisión del negocio."
      />
      <Panel title={editing ? `Editar cupón ${editing.code}` : "Nuevo cupón"}>
        <CouponForm
          coupon={editing}
          vendors={allVendors().map((v) => ({ slug: v.slug, name: v.name }))}
          categories={allCategories().map((c) => ({ slug: c.slug, name: c.name }))}
          cancelHref="/admin/cupones"
        />
      </Panel>
      <Panel title={`Cupones (${list.length})`} className="mt-6">
        <CouponTable list={list} editBase="/admin/cupones" />
      </Panel>
    </>
  );
}
