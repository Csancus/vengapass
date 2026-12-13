"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { limited } from "@/lib/rate-limit";
import { getVoucher, saveIf } from "@/lib/commerce/store";
import { vouchers as seedVouchers } from "@/lib/data/ops";
import { fmtDate, getOfferById } from "@/lib/queries";
import type { Voucher } from "@/lib/types";

export interface RedeemView {
  code: string;
  holder: string;
  orderId: string;
  status: Voucher["status"];
  offer: string;
  expires: string;
  redeemedAt?: string;
}

export type RedeemResult = { ok: true; voucher: RedeemView } | { ok: false; error: string; voucher?: RedeemView };

const view = (v: Voucher): RedeemView => ({
  code: v.code,
  holder: v.holder,
  orderId: v.orderId,
  status: v.status,
  offer: getOfferById(v.offerId)?.shortTitle ?? "",
  expires: fmtDate(v.expiresAt),
  redeemedAt: v.redeemedAt ? fmtDate(v.redeemedAt) : undefined,
});

/** The partner's (or their staff's) business; vouchers of other businesses look like unknown codes. */
async function staffVoucher(code: string) {
  const user = await getUser();
  if (!user || (user.role !== "colaborador" && user.role !== "empleado") || !user.vendor) return { error: "Sin permiso." } as const;
  // Guessing codes: 60 lookups per 10 min per user and 300 per business.
  if (limited(`redeem:${user.id}`, 60, 10 * 60_000) || limited(`redeem-v:${user.vendor}`, 300, 10 * 60_000))
    return { error: "Demasiados intentos. Espera unos minutos." } as const;
  const c = String(code ?? "").trim().toUpperCase().slice(0, 40);
  const v = c ? await getVoucher(c) : undefined;
  if (!v || getOfferById(v.offerId)?.vendor !== user.vendor) return { user, v: undefined } as const;
  return { user, v } as const;
}

/** Looks up one code typed or scanned at the counter. Only that voucher is sent to the browser. */
export async function lookupVoucher(code: string): Promise<RedeemResult> {
  const r = await staffVoucher(code);
  if ("error" in r) return { ok: false, error: r.error! };
  if (!r.v) return { ok: false, error: "not-found" };
  return { ok: true, voucher: view(r.v) };
}

/** Redeems an active voucher of the user's business. Atomic: a code can only be redeemed once. */
export async function redeemVoucher(code: string): Promise<RedeemResult> {
  const r = await staffVoucher(code);
  if ("error" in r) return { ok: false, error: r.error! };
  const v = r.v;
  if (!v) return { ok: false, error: "not-found" };
  if (v.status !== "activo") return { ok: false, error: `El bono está ${v.status}.`, voucher: view(v) };
  const done: Voucher = { ...v, status: "canjeado", redeemedAt: new Date().toISOString(), redeemedBy: r.user.email };
  const seedStatus = seedVouchers.find((x) => x.code === v.code)?.status;
  if (!(await saveIf("voucher", done, ["activo"], seedStatus))) {
    const now = await getVoucher(v.code);
    return { ok: false, error: "Este bono se acaba de canjear o cambiar.", voucher: now && view(now) };
  }
  await logActivity(r.user, "bono.canjear", `Bono ${v.code} (${r.user.vendor})`).catch(() => {});
  revalidatePath("/panel/canjear");
  revalidatePath("/panel/ventas");
  revalidatePath("/panel/pagos");
  return { ok: true, voucher: view(done) };
}
