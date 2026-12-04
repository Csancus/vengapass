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
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(chunk),
    });
    if (res.ok) sent += chunk.length;
    else {
      failed += chunk.length;
      error = `${res.status} ${(await res.text()).slice(0, 200)}`;
    }
  }
  return { sent, failed, error };
}
