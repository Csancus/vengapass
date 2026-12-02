import Link from "next/link";
import { StatusPill, Table } from "@/components/dash-ui";
import { CouponToggle } from "@/components/coupons";
import { eur, fmtDate, getCategory, getVendor } from "@/lib/queries";
import type { Coupon } from "@/lib/types";

const today = () => new Date().toISOString().slice(0, 10);

function state(c: Coupon) {
  if (!c.active) return "inactivo";
  if (c.validTo && today() > c.validTo) return "caducado";
  if (c.maxUses != null && c.uses >= c.maxUses) return "agotado";
  if (c.validFrom && today() < c.validFrom) return "pendiente";
  return "activo";
}

export function CouponTable({ list, editBase, showScope = true }: { list: Coupon[]; editBase: string; showScope?: boolean }) {
  if (!list.length) return <p className="text-sm text-black/55">Todavía no hay cupones.</p>;
  return (
    <Table head={["Código", "Descuento", "Mínimo", "Vigencia", "Usos", ...(showScope ? ["Ámbito"] : []), "Estado", ""]}>
      {list.map((c) => (
        <tr key={c.id}>
          <td className="px-5 py-2.5 font-mono text-xs font-semibold">{c.code}</td>
          <td className="px-5 py-2.5 font-semibold">{c.kind === "percent" ? `${c.value} %` : eur(c.value)}</td>
          <td className="px-5 py-2.5 text-xs">{c.minAmount ? eur(c.minAmount) : "—"}</td>
          <td className="px-5 py-2.5 text-xs">{c.validFrom || c.validTo ? `${c.validFrom ? fmtDate(c.validFrom) : "…"} – ${c.validTo ? fmtDate(c.validTo) : "…"}` : "Sin límite"}</td>
          <td className="px-5 py-2.5 text-xs">{c.uses}{c.maxUses != null ? ` / ${c.maxUses}` : ""}</td>
          {showScope && (
            <td className="px-5 py-2.5 text-xs">
              {c.vendor ? getVendor(c.vendor)?.name ?? c.vendor : "Todos los negocios"}
              {c.category && ` · ${getCategory(c.category)?.name ?? c.category}`}
              {c.owner === "partner" && <span className="block text-black/45">creado por el negocio</span>}
            </td>
          )}
          <td className="px-5 py-2.5"><StatusPill s={state(c)} /></td>
          <td className="px-5 py-2.5">
            <div className="flex items-center justify-end gap-2">
              <Link href={`${editBase}?editar=${c.id}`} className="rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-black/10 hover:bg-mist">Editar</Link>
              <CouponToggle id={c.id} active={c.active} />
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}
