"use server";

import { getUser } from "@/lib/auth";
import { isLang } from "@/lib/i18n/config";
import { getAudience, suppressedEmails } from "@/lib/email/audience";
import { allOrders, isLiveOrder } from "@/lib/commerce/store";
import { emailEnabled, sendMany, unsubToken, type OutMail } from "@/lib/email/send";
import { BULK_WARN, HARD_LIMIT, renderEmail, TEMPLATES, type EmailContent, type TemplateId } from "@/lib/email/templates";
import { SITE } from "@/lib/queries";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";


export type Campaign = {
  id: string;
  at: string;
  by: string;
  subject: string;
  template: TemplateId;
  purpose: "comercial" | "servicio";
  recipients: number;
  sent: number;
  skipped: number;
  simulated: boolean;
};

export type SendState = {
  status: "idle" | "ok" | "error";
  message?: string;
  result?: { sent: number; skipped: string[]; simulated: boolean; test?: boolean };
};

// Preview log (until Supabase is connected the history lives in server memory).
const memoryLog: Campaign[] = [];

const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i;
const isPlaceholder = (e: string) => /(^|\.|@)example\.(com|org|net)$/i.test(e);

export async function campaignHistory(): Promise<Campaign[]> {
  if ((await getUser())?.role !== "admin") return [];
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { data } = await createAdminClient().from("email_campaigns").select("*").order("at", { ascending: false }).limit(30);
    return (data ?? []) as Campaign[];
  }
  return memoryLog.slice(0, 30);
}

export async function sendCampaign(_prev: SendState, fd: FormData): Promise<SendState> {
  const user = await getUser();
  if (!user || user.role !== "admin") return { status: "error", message: "Solo un administrador puede enviar emails." };

  const template = String(fd.get("template")) as TemplateId;
  if (!TEMPLATES.some((t) => t.id === template)) return { status: "error", message: "Elige un diseño." };
  const purpose = fd.get("purpose") === "servicio" ? "servicio" : "comercial";
  const fl = String(fd.get("lang") ?? "");
  const lang = isLang(fl) ? fl : "es";
  const str = (k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
  const content: EmailContent = {
    subject: str("subject", 150),
    preheader: str("preheader", 150),
    heading: str("heading", 200),
    body: str("body", 8000),
    ctaLabel: str("ctaLabel", 60),
    ctaUrl: str("ctaUrl", 500),
    image: str("image", 500),
    price: str("price", 20),
    oldPrice: str("oldPrice", 20),
    lang,
  };
  if (content.subject.length < 3 || content.body.length < 10) return { status: "error", message: "Falta el asunto o el texto del email." };

  const test = fd.get("mode") === "test";
  const audience = await getAudience();
  const byEmail = new Map(audience.map((c) => [c.email.toLowerCase(), c]));
  const suppressed = purpose === "comercial" && !test ? await suppressedEmails() : new Set<string>();
  // Guest buyers who ticked the marketing box at checkout (they have no account/profile).
  const guestOptIn = purpose === "comercial" && !test
    ? new Set((await allOrders()).filter((o) => isLiveOrder(o) && o.marketing).map((o) => o.email.toLowerCase()))
    : new Set<string>();

  // Recipients: picked from the lists + typed by hand. Deduplicated, case-insensitive.
  let list: string[];
  if (test) list = [user.email];
  else {
    const typed = str("manual", 20000).split(/[\s,;]+/).filter(Boolean);
    const bad = typed.filter((e) => !EMAIL_RE.test(e));
    if (bad.length) return { status: "error", message: `Direcciones no válidas: ${bad.slice(0, 5).join(", ")}${bad.length > 5 ? "…" : ""}` };
    list = [...new Set([...fd.getAll("to").map(String), ...typed].map((e) => e.trim().toLowerCase()).filter(Boolean))];
  }
  if (!list.length) return { status: "error", message: "No hay destinatarios." };
  if (list.length > HARD_LIMIT) return { status: "error", message: `Máximo ${HARD_LIMIT} destinatarios por envío.` };
  if (list.length > BULK_WARN && fd.get("confirmBulk") !== "1")
    return { status: "error", message: `Vas a enviar ${list.length} emails. Marca la casilla de confirmación del aviso de spam.` };

  const skipped: string[] = [];
  const mails: OutMail[] = [];
  for (const email of list) {
    const c = byEmail.get(email);
    // Commercial email needs consent (LSSI art. 21): never to unsubscribed addresses, and
    // only to known contacts (business partners, customers who opted in, opted-in guest buyers).
    if (!test && purpose === "comercial") {
      if (suppressed.has(email)) {
        skipped.push(`${email} (dado de baja)`);
        continue;
      }
      const consent = c ? c.kind === "negocio" || c.marketing : guestOptIn.has(email);
      if (!consent) {
        skipped.push(`${email} (sin consentimiento comercial)`);
        continue;
      }
    }
    if (!test && isPlaceholder(email)) {
      skipped.push(`${email} (contacto de demostración)`);
      continue;
    }
    const q = `e=${encodeURIComponent(email)}&t=${unsubToken(email)}`;
    const unsubUrl = purpose === "comercial" ? `${SITE.url}/baja?${q}` : undefined;
    const oneClickUrl = purpose === "comercial" ? `${SITE.url}/api/unsubscribe?${q}` : undefined;
    const r = renderEmail(template, content, { name: c?.name ?? (test ? user.name : ""), unsubUrl, siteUrl: SITE.url });
    mails.push({ to: email, subject: test ? `[Prueba] ${r.subject}` : r.subject, html: r.html, text: r.text, unsubUrl, oneClickUrl });
  }

  let sent = 0;
  const simulated = !emailEnabled;
  if (mails.length && !simulated) {
    const r = await sendMany(mails);
    sent = r.sent;
    if (r.failed) return { status: "error", message: `Se enviaron ${r.sent}, fallaron ${r.failed}. Proveedor: ${r.error}` };
  } else sent = mails.length;

  if (!test) {
    const entry: Campaign = {
      id: crypto.randomUUID(),
      at: new Date().toISOString(),
      by: user.name,
      subject: content.subject,
      template,
      purpose,
      recipients: list.length,
      sent,
      skipped: skipped.length,
      simulated,
    };
    if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) await createAdminClient().from("email_campaigns").insert(entry);
    else memoryLog.unshift(entry);
  }

  return { status: "ok", result: { sent, skipped, simulated, test } };
}
