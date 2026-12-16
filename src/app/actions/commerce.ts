"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { sendSaleNotifications, sendVoucherEmail } from "@/lib/commerce/emails";
import { refundOrder as refund } from "@/lib/commerce/refund";
import { stripeEnabled } from "@/lib/commerce/stripe";
import { allCoupons, getCoupon, getOrder, getVoucher, newKey, save, saveIf, vouchersOfOrder } from "@/lib/commerce/store";
import { categories } from "@/lib/data/catalog";
import { getVendor } from "@/lib/queries";
import type { CategorySlug, Coupon } from "@/lib/types";

export type FormState = { ok?: boolean; error?: string; message?: string } | null;

/**
 * No-show (contract clause 4): the customer booked and did not come without cancelling 24 h before.
 * The partner sends the order/booking reference; staff check it and mark the voucher redeemed.
 * It then counts for the partner's monthly payout like any redemption. Who/when/why is kept.
 */
export async function markNoShow(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  if (user?.role !== "admin") return { error: "Sin permiso." };
  const code = String(fd.get("code") ?? "").trim().toUpperCase();
  const reference = String(fd.get("reference") ?? "").trim().slice(0, 80);
  if (reference.length < 3) return { error: "Indica el nº de pedido o la referencia de la reserva." };
  const v = await getVoucher(code);
  if (!v) return { error: "Bono no encontrado." };
  if (v.status !== "activo" && v.status !== "caducado") return { error: `No se puede: el bono está ${v.status}.` };
  // Conditional: a refund or redemption that landed in between must not be overwritten.
  const done = await saveIf("voucher", { ...v, status: "canjeado", redeemedAt: new Date().toISOString(), redeemedBy: user.email, redeemReason: "no-show", redeemReference: reference }, ["activo", "caducado"], v.status);
  if (!done) return { error: "El bono ha cambiado mientras tanto. Recarga la página." };
  revalidatePath("/admin/bonos");
  return { ok: true, message: `${code} marcado como canjeado (no-show).` };
}

/** Admin › Pedidos › Reembolsar (rules in lib/commerce/refund.ts). Same result shape as the partner actions (ReviewActions). */
export async function refundOrder(orderId: string, reason: string): Promise<{ status: "ok" | "error"; message: string }> {
  const user = await getUser();
  if (user?.role !== "admin") return { status: "error", message: "Sin permiso." };
  const r = await refund(String(orderId), user, String(reason ?? "").trim().slice(0, 500));
  if (!r.ok) return { status: "error", message: r.error };
  revalidatePath("/admin/pedidos");
  revalidatePath("/admin/bonos");
  return { status: "ok", message: `Pedido ${r.order.id} reembolsado${r.order.stripeRefundId ? " en Stripe" : ""}: ${r.vouchers.length} ${r.vouchers.length === 1 ? "bono anulado" : "bonos anulados"} y cliente avisado.` };
}

/** Admin: send the voucher email of a paid order again (customer says it never arrived). Active vouchers only. */
export async function resendVoucherEmail(orderId: string): Promise<{ status: "ok" | "error"; message: string }> {
  const user = await getUser();
  if (user?.role !== "admin") return { status: "error", message: "Sin permiso." };
  const order = await getOrder(String(orderId));
  if (!order || order.status !== "pagado") return { status: "error", message: "Solo se puede reenviar el email de un pedido pagado." };
  const list = (await vouchersOfOrder(order.id)).filter((v) => v.status === "activo");
  if (!list.length) return { status: "error", message: "Este pedido no tiene bonos activos." };
  await sendVoucherEmail(order, list, !stripeEnabled);
  await logActivity(user, "pedido.reenviar_bono", `Pedido ${order.id}`, `Email del bono reenviado a ${order.email}`);
  revalidatePath("/admin/emails");
  return { status: "ok", message: `Email con ${list.length === 1 ? "el bono" : `${list.length} bonos`} reenviado a ${order.email}.` };
}

/** Admin: send the "new sale" email of a paid order to its business(es) again. */
export async function resendSaleNotice(orderId: string): Promise<{ status: "ok" | "error"; message: string }> {
  const user = await getUser();
  if (user?.role !== "admin") return { status: "error", message: "Sin permiso." };
  const order = await getOrder(String(orderId));
  if (!order || order.status !== "pagado") return { status: "error", message: "Solo se puede avisar de un pedido pagado." };
  const list = (await vouchersOfOrder(order.id)).filter((v) => v.status !== "reembolsado");
  if (!list.length) return { status: "error", message: "Este pedido no tiene bonos." };
  await sendSaleNotifications(order, list, !stripeEnabled);
  await logActivity(user, "pedido.reenviar_aviso_negocio", `Pedido ${order.id}`, "Aviso de nueva venta reenviado al negocio");
  revalidatePath("/admin/emails");
  return { status: "ok", message: `Aviso de venta del pedido ${order.id} reenviado al negocio.` };
}

const num = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim().replace(",", ".");
  if (!s) return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
};
const day = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : undefined;
};

/** Create or edit a coupon. Admin: any scope. Partner (colaborador): always limited to their own business. */
export async function saveCoupon(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  const partner = user?.role === "colaborador" && !!user.vendor;
  if (!user || (user.role !== "admin" && !partner)) return { error: "Sin permiso." };
  const id = String(fd.get("id") ?? "");
  const existing = id ? await getCoupon(id) : undefined;
  if (id && !existing) return { error: "Cupón no encontrado." };
  if (existing && partner && (existing.owner !== "partner" || existing.vendor !== user.vendor)) return { error: "Sin permiso." };

  const code = String(fd.get("code") ?? "").trim().toUpperCase().replace(/\s+/g, "");
  if (!/^[A-Z0-9_-]{3,30}$/.test(code)) return { error: "Código: 3–30 caracteres (letras, números, - o _)." };
  const kind = fd.get("kind") === "fixed" ? "fixed" : "percent";
  const value = num(fd.get("value"));
  if (value === undefined || Number.isNaN(value) || value <= 0 || (kind === "percent" && value > 100) || value > 10000) return { error: kind === "percent" ? "El porcentaje debe estar entre 1 y 100." : "Importe de descuento no válido." };
  const minAmount = num(fd.get("minAmount"));
  if (Number.isNaN(minAmount) || (minAmount ?? 0) < 0) return { error: "Compra mínima no válida." };
  const maxUses = num(fd.get("maxUses"));
  if (Number.isNaN(maxUses) || (maxUses !== undefined && (maxUses < 1 || !Number.isInteger(maxUses)))) return { error: "Usos máximos: número entero ≥ 1." };
  const validFrom = day(fd.get("validFrom"));
  const validTo = day(fd.get("validTo"));
  if (validFrom && validTo && validTo < validFrom) return { error: "La fecha final es anterior a la inicial." };

  let vendor: string | undefined;
  let category: CategorySlug | undefined;
  if (partner) vendor = user.vendor;
  else {
    vendor = String(fd.get("vendor") ?? "") || undefined;
    if (vendor && !getVendor(vendor)) return { error: "Negocio no válido." };
    const cat = String(fd.get("category") ?? "");
    category = categories.some((c) => c.slug === cat) ? (cat as CategorySlug) : undefined;
  }

  const clash = (await allCoupons()).find((c) => c.code === code && c.id !== id);
  if (clash) return { error: `Ya existe un cupón con el código ${code}.` };

  const rec: Coupon = {
    id: existing?.id ?? `cp-${Date.now().toString(36)}${newKey().slice(0, 4)}`,
    code,
    kind,
    value: Math.round(value * 100) / 100,
    minAmount: minAmount || undefined,
    validFrom,
    validTo,
    maxUses,
    uses: existing?.uses ?? 0,
    vendor,
    category,
    active: existing ? fd.get("active") === "on" : true,
    owner: partner ? "partner" : (existing?.owner ?? "admin"),
    createdBy: existing?.createdBy ?? user.email,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
  await save("coupon", rec);
  revalidatePath(partner ? "/panel/cupones" : "/admin/cupones");
  return { ok: true, message: existing ? `Cupón ${code} guardado.` : `Cupón ${code} creado.` };
}

/** Enable / disable a coupon (admin: any; partner: own). */
export async function toggleCoupon(id: string): Promise<FormState> {
  const user = await getUser();
  const c = await getCoupon(String(id));
  if (!user || !c) return { error: "Cupón no encontrado." };
  const partnerOwn = user.role === "colaborador" && c.owner === "partner" && c.vendor === user.vendor;
  if (user.role !== "admin" && !partnerOwn) return { error: "Sin permiso." };
  await save("coupon", { ...c, active: !c.active });
  revalidatePath(user.role === "admin" ? "/admin/cupones" : "/panel/cupones");
  return { ok: true, message: `Cupón ${c.code} ${c.active ? "desactivado" : "activado"}.` };
}
