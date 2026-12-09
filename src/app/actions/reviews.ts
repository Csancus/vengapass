"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { getOrder } from "@/lib/commerce/store";
import { isLang, type Lang } from "@/lib/i18n/config";
import { getVendor } from "@/lib/queries";
import { checkReviewLink } from "@/lib/review-link";
import { applyRatings, insertReview, setReviewHidden } from "@/lib/reviews";
import type { FormState } from "./partners";

/** The review form of the review-request email: 1–5 stars + optional comment, one per voucher. */
export async function submitVoucherReview(_p: FormState, fd: FormData): Promise<FormState> {
  const code = String(fd.get("bono") ?? "").trim().toUpperCase().slice(0, 40);
  const exp = Number(fd.get("e"));
  const token = String(fd.get("t") ?? "").slice(0, 64);
  const rating = Number(fd.get("rating"));
  const comment = String(fd.get("comment") ?? "").trim().slice(0, 2000);
  const l = String(fd.get("lang") ?? "");
  const lang: Lang = isLang(l) ? l : "es";
  const values = { rating: String(rating || ""), comment };
  const link = await checkReviewLink(code, exp, token);
  if (link.state !== "ok" || !link.voucher || !link.offer) return { status: "error", message: link.state, values };
  if (!(Number.isInteger(rating) && rating >= 1 && rating <= 5)) return { status: "error", field: "rating", values };
  const order = await getOrder(link.voucher.orderId);
  const first = (order?.customerName ?? link.voucher.holder ?? "").trim().split(/\s+/)[0]?.slice(0, 40) || undefined;
  const r = await insertReview({
    voucherCode: code,
    orderId: link.voucher.orderId,
    offerId: link.offer.id,
    vendorSlug: link.offer.vendor,
    rating,
    comment: comment || undefined,
    name: first,
    lang,
  });
  if (r !== "ok") return { status: "error", message: r === "duplicate" ? "reviewed" : "unavailable", values };
  await applyRatings(true);
  revalidatePath("/[lang]", "layout");
  revalidatePath("/panel/opiniones");
  revalidatePath("/admin/opiniones");
  return { status: "ok" };
}

/** Admin › Opiniones: hide (or show again) a voucher review. Hidden reviews do not count for any rating. */
export async function moderateVoucherReview(id: string, hidden: boolean): Promise<FormState> {
  const me = await getUser();
  if (!me || (me.role !== "admin" && me.role !== "editor")) throw new Error("forbidden");
  const r = await setReviewHidden(id, hidden, me.email);
  if (!r) return { status: "error", message: "No encontrada." };
  await logActivity(me, "opinion.moderar", `Opinión del bono ${r.voucherCode} sobre ${getVendor(r.vendorSlug)?.name ?? r.vendorSlug}`, `${r.rating}★ → ${hidden ? "oculta" : "visible"}`).catch(() => {});
  await applyRatings(true);
  revalidatePath("/admin/opiniones");
  revalidatePath("/panel/opiniones");
  revalidatePath("/[lang]", "layout");
  return { status: "ok", message: hidden ? "Opinión oculta." : "Opinión visible de nuevo." };
}
