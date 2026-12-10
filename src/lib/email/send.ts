import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.EMAIL_UNSUB_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "vengapass-preview-secret";

export const emailEnabled = !!process.env.RESEND_API_KEY;
export const EMAIL_FROM = process.env.EMAIL_FROM ?? "Vengapass <hola@vengapass.com>";
export const EMAIL_REPLY_TO = process.env.EMAIL_REPLY_TO ?? "";
/** Partner communication (applications, contract, approvals, offers, payouts) goes out from its own address. */
export const PARTNER_EMAIL_FROM = process.env.PARTNER_EMAIL_FROM ?? "Vengapass <contact@vengapass.com>";
export const PARTNER_EMAIL_REPLY_TO = process.env.PARTNER_EMAIL_REPLY_TO ?? "contact@vengapass.com";

/** Signed unsubscribe token, so nobody can unsubscribe someone else by guessing the URL. */
export function unsubToken(email: string) {
  return createHmac("sha256", SECRET).update(email.toLowerCase()).digest("base64url").slice(0, 32);
}
export function checkUnsubToken(email: string, token: string) {
  const a = Buffer.from(unsubToken(email));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export interface Attachment {
  filename: string;
  /** File content, base64. */
  content: string;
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
  /** Sender / reply-to for this email (default EMAIL_FROM / EMAIL_REPLY_TO). */
  from?: string;
  replyTo?: string;
  /** Files (Resend's batch endpoint has no attachments: these mails go one by one through /emails). */
  attachments?: Attachment[];
}

/**
 * One email per recipient (nobody sees the others' addresses), via Resend's batch endpoint
 * (max 100 per request). Returns how many were accepted.
 */
export async function sendMany(mails: OutMail[]): Promise<{ sent: number; failed: number; error?: string }> {
  let sent = 0;
  let failed = 0;
  let error: string | undefined;
  for (const m of mails.filter((x) => x.attachments?.length)) {
    const r = await sendOne(m);
    if (r.ok) sent++;
    else {
      failed++;
      error = r.error;
    }
  }
  mails = mails.filter((x) => !x.attachments?.length);
  for (let i = 0; i < mails.length; i += 100) {
    const chunk = mails.slice(i, i + 100).map((m) => ({
      from: m.from || EMAIL_FROM,
      to: [m.to],
      subject: m.subject,
      html: m.html,
      text: m.text,
      ...(m.replyTo || EMAIL_REPLY_TO ? { reply_to: m.replyTo || EMAIL_REPLY_TO } : {}),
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

/** One email with attachments through Resend's single-send endpoint. */
async function sendOne(m: OutMail): Promise<{ ok: boolean; error?: string }> {
  const body = JSON.stringify({
    from: m.from || EMAIL_FROM,
    to: [m.to],
    subject: m.subject,
    html: m.html,
    text: m.text,
    ...(m.replyTo || EMAIL_REPLY_TO ? { reply_to: m.replyTo || EMAIL_REPLY_TO } : {}),
    attachments: m.attachments,
  });
  const post = () =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body,
    });
  try {
    let res = await post();
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, Math.min(Number(res.headers.get("retry-after")) || 1, 10) * 1000));
      res = await post();
    }
    return res.ok ? { ok: true } : { ok: false, error: `${m.to}: ${res.status} ${(await res.text()).slice(0, 200)}` };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
