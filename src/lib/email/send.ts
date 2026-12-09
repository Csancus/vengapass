import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.EMAIL_UNSUB_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "vengapass-preview-secret";

export const emailEnabled = !!process.env.RESEND_API_KEY;
export const EMAIL_FROM = process.env.EMAIL_FROM ?? "Vengapass <hola@vengapass.com>";
export const EMAIL_REPLY_TO = process.env.EMAIL_REPLY_TO ?? "";

/** Signed unsubscribe token, so nobody can unsubscribe someone else by guessing the URL. */
export function unsubToken(email: string) {
  return createHmac("sha256", SECRET).update(email.toLowerCase()).digest("base64url").slice(0, 32);
}
export function checkUnsubToken(email: string, token: string) {
  const a = Buffer.from(unsubToken(email));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export interface OutMail {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Unsubscribe page linked in the body. */
  unsubUrl?: string;
  /** RFC 8058 one-click target for the List-Unsubscribe header (must unsubscribe on POST). */
  oneClickUrl?: string;
}

/**
 * One email per recipient (nobody sees the others' addresses), via Resend's batch endpoint
 * (max 100 per request). Returns how many were accepted.
 */
export async function sendMany(mails: OutMail[]): Promise<{ sent: number; failed: number; error?: string }> {
  let sent = 0;
  let failed = 0;
  let error: string | undefined;
  for (let i = 0; i < mails.length; i += 100) {
    const chunk = mails.slice(i, i + 100).map((m) => ({
      from: EMAIL_FROM,
      to: [m.to],
      subject: m.subject,
      html: m.html,
      text: m.text,
      ...(EMAIL_REPLY_TO ? { reply_to: EMAIL_REPLY_TO } : {}),
      ...(m.oneClickUrl
        ? { headers: { "List-Unsubscribe": `<${m.oneClickUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } }
        : m.unsubUrl
          ? { headers: { "List-Unsubscribe": `<${m.unsubUrl}>` } }
          : {}),
    }));
    // Permissive: one malformed address only drops that email, not the whole chunk of 100.
    const post = () =>
      fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "x-batch-validation": "permissive",
        },
        body: JSON.stringify(chunk),
      });
    try {
      let res = await post();
      // Rate limited (a few requests per second per team): wait as told and retry once.
      if (res.status === 429) {
        const wait = Math.min(Number(res.headers.get("retry-after")) || 1, 10);
        await new Promise((r) => setTimeout(r, wait * 1000));
        res = await post();
      }
      if (res.ok) {
        const body = (await res.json().catch(() => ({}))) as { errors?: { index: number; message: string }[] };
        const errs = body.errors ?? [];
        sent += chunk.length - errs.length;
        failed += errs.length;
        if (errs.length) error = `${chunk[errs[0].index]?.to[0]}: ${errs[0].message}`.slice(0, 200);
      } else {
        failed += chunk.length;
        error = `${res.status} ${(await res.text()).slice(0, 200)}`;
      }
    } catch (e) {
      failed += chunk.length;
      error = e instanceof Error ? e.message : String(e);
    }
  }
  return { sent, failed, error };
}
