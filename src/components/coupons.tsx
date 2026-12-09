"use client";

import Link from "next/link";
import { useActionState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveCoupon, toggleCoupon, type FormState } from "@/app/actions/commerce";
import { toast } from "@/components/toast";
import type { Coupon } from "@/lib/types";

/** Create / edit form for coupons (Admin › Cupones and Panel › Cupones). */
export function CouponForm({
  coupon,
  vendors,
  categories,
  cancelHref,
}: {
  coupon?: Coupon;
  vendors?: { slug: string; name: string }[];
  categories?: { slug: string; name: string }[];
  cancelHref: string;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCoupon, null);
  const c = coupon;
  return (
    <form action={action} key={c?.id ?? "new"} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {c && <input type="hidden" name="id" value={c.id} />}
      <div>
        <label className="label" htmlFor="cp-code">Código</label>
        <input id="cp-code" name="code" required defaultValue={c?.code} placeholder="VERANO10" className="input font-mono uppercase" maxLength={30} />
      </div>
      <div>
        <label className="label" htmlFor="cp-kind">Tipo</label>
        <select id="cp-kind" name="kind" defaultValue={c?.kind ?? "percent"} className="input">
          <option value="percent">Porcentaje (%)</option>
          <option value="fixed">Importe fijo (€)</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="cp-value">Descuento</label>
        <input id="cp-value" name="value" required inputMode="decimal" defaultValue={c?.value} placeholder="10" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="cp-min">Compra mínima (€, opcional)</label>
        <input id="cp-min" name="minAmount" inputMode="decimal" defaultValue={c?.minAmount} placeholder="30" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="cp-from">Válido desde</label>
        <input id="cp-from" name="validFrom" type="date" defaultValue={c?.validFrom} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="cp-to">Válido hasta</label>
        <input id="cp-to" name="validTo" type="date" defaultValue={c?.validTo} className="input" />
      </div>
      <div>
        <label className="label" htmlFor="cp-max">Usos máximos (opcional)</label>
        <input id="cp-max" name="maxUses" inputMode="numeric" defaultValue={c?.maxUses} placeholder="100" className="input" />
      </div>
      {c && (
        <label className="flex items-center gap-2 self-end pb-3 text-sm font-semibold">
          <input type="checkbox" name="active" defaultChecked={c.active} className="size-4 accent-brand-600" /> Activo
        </label>
      )}
      {vendors && (
        <div className="sm:col-span-2">
          <label className="label" htmlFor="cp-vendor">Solo para el negocio (opcional)</label>
          <select id="cp-vendor" name="vendor" defaultValue={c?.vendor ?? ""} className="input">
            <option value="">Todos los negocios</option>
            {vendors.map((v) => (
              <option key={v.slug} value={v.slug}>{v.name}</option>
            ))}
          </select>
        </div>
      )}
      {categories && (
        <div className="sm:col-span-2">
          <label className="label" htmlFor="cp-cat">Solo para la categoría (opcional)</label>
          <select id="cp-cat" name="category" defaultValue={c?.category ?? ""} className="input">
            <option value="">Todas las categorías</option>
            {categories.map((x) => (
              <option key={x.slug} value={x.slug}>{x.name}</option>
            ))}
          </select>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4">
        <button disabled={pending} className="btn-primary">{c ? "Guardar cambios" : "Crear cupón"}</button>
        {c && <Link href={cancelHref} className="btn-ghost">Cancelar</Link>}
        {state?.error && <p role="alert" className="text-sm font-semibold text-red-600">{state.error}</p>}
        {state?.ok && <p role="status" className="text-sm font-semibold text-emerald-700">{state.message}</p>}
      </div>
    </form>
  );
}

export function CouponToggle({ id, active }: { id: string; active: boolean }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const r = await toggleCoupon(id);
          if (r?.error) toast(r.error, "info");
          else {
            toast(r?.message ?? "Hecho");
            router.refresh();
          }
        })
      }
      className={active ? "rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50" : "rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-brand-700"}
    >
      {active ? "Desactivar" : "Activar"}
    </button>
  );
}
