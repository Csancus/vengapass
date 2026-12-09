import "server-only";
import { SITE } from "@/lib/queries";
import { ADMIN_EMAILS } from "@/lib/admins";
import { logEmail, type EmailKind } from "./log";
import { emailEnabled, sendMany, type Attachment } from "./send";
import { renderEmail, type EmailContent, type TemplateId } from "./templates";

// Automatic (transactional) emails: new application, approval link, signed contract, offer review, vouchers.
// Without RESEND_API_KEY nothing leaves the server: the email lands in the preview outbox
// (Admin › Emails), so every step of the flow can still be followed and its links clicked.

export const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL || ADMIN_EMAILS[0] || "contact@vengapass.com";

export interface OutboxItem {
  at: string;
  to: string;
  subject: string;
  html: string;
  links: string[];
  sent: boolean;
  /** File names attached to the email (the files themselves are not kept in the outbox). */
  attachments?: string[];
}
const g = globalThis as unknown as { __vpOutbox?: OutboxItem[] };
export const outbox = () => (g.__vpOutbox ??= []);

export interface DeliverOpts {
  kind?: EmailKind;
  lang?: string;
  /** Links shown in the outbox (the first one gets the "open" link in Admin › Emails). */
  links?: string[];
  unsubUrl?: string;
  oneClickUrl?: string;
  /** Test / simulated orders: never really sent. */
  previewOnly?: boolean;
  /** Log previewOnly emails too (status simulado), e.g. the review request, whose log is checked once per voucher. */
  logPreview?: boolean;
  /** Files attached to the email (e.g. the signed contract PDF). */
  attachments?: Attachment[];
}

/** Sends one already rendered email (Resend when configured), logs it in email_log and keeps it in the outbox. */
export async function deliver(to: string, mail: { subject: string; html: string; text: string }, o: DeliverOpts = {}): Promise<boolean> {
  let sent = false;
  let error: string | null = null;
  if (emailEnabled && !o.previewOnly) {
    try {
      const r = await sendMany([{ to, subject: mail.subject, html: mail.html, text: mail.text, unsubUrl: o.unsubUrl, oneClickUrl: o.oneClickUrl, attachments: o.attachments }]);
      sent = r.sent === 1;
      error = r.error ?? null;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }
  if (!o.previewOnly || o.logPreview)
    await logEmail({ to_email: to, kind: o.kind ?? "aviso", subject: mail.subject, status: emailEnabled && !o.previewOnly ? (sent ? "enviado" : "fallido") : "simulado", error: sent ? null : error, lang: o.lang ?? "es" });
  outbox().unshift({ at: new Date().toISOString(), to, subject: mail.subject, html: mail.html, links: o.links ?? [], sent, ...(o.attachments?.length ? { attachments: o.attachments.map((a) => a.filename) } : {}) });
  outbox().splice(50);
  return sent;
}

export async function notify(to: string, template: TemplateId, content: EmailContent, name?: string, opts: { previewOnly?: boolean; attachments?: Attachment[] } = {}): Promise<boolean> {
  const r = renderEmail(template, content, { name, siteUrl: SITE.url });
  const links = [content.ctaUrl, ...(content.body.match(/https?:\/\/\S+/g) ?? [])].filter((x): x is string => !!x);
  return deliver(to, r, { lang: content.lang ?? "es", links, previewOnly: opts.previewOnly, attachments: opts.attachments });
}

export const notifyAdmin = (subject: string, body: string, ctaLabel: string, ctaUrl: string, attachments?: Attachment[]) =>
  notify(ADMIN_EMAIL, "sencillo", { subject, heading: subject, body, ctaLabel, ctaUrl, lang: "es" }, undefined, { attachments });
