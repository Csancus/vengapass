import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { offers } from "@/lib/data/catalog";
import { todayCanary } from "@/lib/format";
import { sendExpiryReminder, sendReviewRequest } from "@/lib/commerce/emails";
import { getOrder, isLiveOrder, rawVouchers, save } from "@/lib/commerce/store";
import { stripeEnabled } from "@/lib/commerce/stripe";
import { suppressedEmails } from "@/lib/email/audience";
import { reviewOfVoucher } from "@/lib/reviews";
import type { Voucher } from "@/lib/types";

export const dynamic = "force-dynamic";

const DAY = 86400000;
const REVIEW_WINDOW = 14;

function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const a = Buffer.from(req.headers.get("authorization") ?? "");
  const b = Buffer.from(`Bearer ${secret}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Daily (vercel.json cron, Vercel sends "Authorization: Bearer $CRON_SECRET"):
 * 1. active vouchers past their validity → caducado (contract clause 4);
 * 2. reminder email to the buyer 14 days before expiry, once per voucher;
 * 3. review request to the buyer at least a day after a voucher was redeemed, once per voucher
 *    (reviewRequestedAt, written before sending so a retry can never email twice). Only vouchers redeemed in
 *    the last REVIEW_WINDOW days (no backlog of old redemptions), never no-shows, never suppressed addresses.
 * 4. offers scheduled for today (publishAt) go live: the static listings are refreshed.
 */
export async function GET(req: Request) {
  if (!authorized(req)) return new Response("Unauthorized", { status: 401 });
  const now = Date.now();
  let expired = 0;
  let reminded = 0;
  for (const v of await rawVouchers()) {
    if (v.status !== "activo") continue;
    const exp = new Date(v.expiresAt).getTime();
    if (exp < now) {
      await save("voucher", { ...v, status: "caducado" });
      expired++;
      continue;
    }
    if (!v.reminderSentAt && exp - now <= 14 * DAY) {
      const order = await getOrder(v.orderId);
      if (!order || !isLiveOrder(order)) continue; // demo data: no emails
      await sendExpiryReminder(order, v, !stripeEnabled);
      await save("voucher", { ...v, reminderSentAt: new Date().toISOString() });
      reminded++;
    }
  }
  const reviews = await reviewRequests(now);
  const today = todayCanary(new Date(now));
  const scheduled = offers.filter((o) => o.status === "publicada" && o.publishAt === today).length;
  if (scheduled) revalidatePath("/[lang]", "layout"); // shop, category, zone and home listings
  return Response.json({ ok: true, expired, reminded, ...reviews, scheduled, at: new Date(now).toISOString() });
}

async function reviewRequests(now: number) {
  let reviewRequested = 0;
  let reviewSkipped = 0;
  const due = (await rawVouchers()).filter((v) => {
    if (v.status !== "canjeado" || !v.redeemedAt || v.reviewRequestedAt || v.redeemReason === "no-show") return false;
    const age = now - new Date(v.redeemedAt).getTime();
    return age >= DAY && age <= REVIEW_WINDOW * DAY;
  });
  if (!due.length) return { reviewRequested, reviewSkipped };
  let blocked: Set<string>;
  try {
    blocked = await suppressedEmails();
  } catch (e) {
    // Without the suppression list nobody is asked (tomorrow's run retries).
    console.error("[cron] review requests skipped, suppression list unavailable:", e);
    return { reviewRequested, reviewSkipped, reviewError: "suppressions" };
  }
  for (const v of due) {
    const order = await getOrder(v.orderId);
    if (!order || !isLiveOrder(order) || order.status !== "pagado") continue; // demo data / refunded: no emails
    const skip: Voucher["reviewRequestSkipped"] = blocked.has(order.email.toLowerCase()) ? "suppressed" : (await reviewOfVoucher(v.code)) ? "reviewed" : undefined;
    await save("voucher", { ...v, reviewRequestedAt: new Date().toISOString(), ...(skip ? { reviewRequestSkipped: skip } : {}) });
    if (skip) {
      reviewSkipped++;
      continue;
    }
    try {
      await sendReviewRequest(order, v, !stripeEnabled);
      reviewRequested++;
    } catch (e) {
      console.error("[cron] review request failed:", v.code, e);
    }
  }
  return { reviewRequested, reviewSkipped };
}
