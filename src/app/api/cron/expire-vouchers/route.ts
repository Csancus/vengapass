import { timingSafeEqual } from "node:crypto";
import { sendExpiryReminder } from "@/lib/commerce/emails";
import { getOrder, isLiveOrder, rawVouchers, save } from "@/lib/commerce/store";
import { stripeEnabled } from "@/lib/commerce/stripe";

export const dynamic = "force-dynamic";

const DAY = 86400000;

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
 * 2. reminder email to the buyer 14 days before expiry, once per voucher.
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
  return Response.json({ ok: true, expired, reminded, at: new Date(now).toISOString() });
}
