import "server-only";
import { SITE } from "@/lib/queries";
import { logEmail } from "./log";
import { emailEnabled, sendMany } from "./send";
import { renderEmail, type EmailContent, type TemplateId } from "./templates";

// Automatic (transactional) emails: new application, approval link, signed contract, offer review, vouchers.
// Without RESEND_API_KEY nothing leaves the server: the email lands in the preview outbox
// (Admin › Emails), so every step of the flow can still be followed and its links clicked.

export const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL ?? "info@vengapass.com";

export interface OutboxItem {
  at: string;
  to: string;
  subject: string;
  html: string;
  links: string[];
  sent: boolean;
}
const g = globalThis as unknown as { __vpOutbox?: OutboxItem[] };
export const outbox = () => (g.__vpOutbox ??= []);

export async function notify(to: string, template: TemplateId, content: EmailContent, name?: string, opts: { previewOnly?: boolean } = {}): Promise<boolean> {
  const r = renderEmail(template, content, { name, siteUrl: SITE.url });
  let sent = false;
  if (emailEnabled && !opts.previewOnly) {
    try {
      sent = (await sendMany([{ to, subject: r.subject, html: r.html, text: r.text }])).sent === 1;
    } catch {
      sent = false;
    }
  }
  if (!opts.previewOnly) await logEmail({ to_email: to, kind: "aviso", subject: r.subject, status: emailEnabled ? (sent ? "enviado" : "fallido") : "simulado", error: null, lang: content.lang ?? "es" });
  const links = [content.ctaUrl, ...(content.body.match(/https?:\/\/\S+/g) ?? [])].filter((x): x is string => !!x);
  outbox().unshift({ at: new Date().toISOString(), to, subject: r.subject, html: r.html, links, sent });
  outbox().splice(50);
  return sent;
}

export const notifyAdmin = (subject: string, body: string, ctaLabel: string, ctaUrl: string) =>
  notify(ADMIN_EMAIL, "sencillo", { subject, heading: subject, body, ctaLabel, ctaUrl, lang: "es" });
