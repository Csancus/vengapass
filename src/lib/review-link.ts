import "server-only";
import { checkReviewToken } from "@/lib/commerce/access";
import { getVoucher } from "@/lib/commerce/store";
import { getOfferById } from "@/lib/queries";
import { reviewOfVoucher } from "@/lib/reviews";
import type { Offer, Voucher } from "@/lib/types";

export type ReviewLinkState = "ok" | "invalid" | "expired" | "reviewed" | "unavailable";

/** Checks a review link (signature, expiry, redeemed voucher, no review yet). Used by the form page and its action. */
export async function checkReviewLink(code: string, exp: number, token: string): Promise<{ state: ReviewLinkState; voucher?: Voucher; offer?: Offer }> {
  const sig = checkReviewToken(code, exp, token);
  if (sig !== "ok") return { state: sig };
  const v = await getVoucher(code);
  if (!v || v.status !== "canjeado") return { state: "invalid" };
  if (await reviewOfVoucher(code)) return { state: "reviewed" };
  const offer = getOfferById(v.offerId);
  if (!offer) return { state: "invalid" };
  return { state: "ok", voucher: v, offer };
}
