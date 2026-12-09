import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";

// Log of every automatic email (sign-in links, notifications) in the email_log table, shown in
// Admin › Emails and used to rate-limit sign-in links. Never stores the body or links (sign-in links
// are credentials). Without the database it is a no-op (the preview has the in-memory outbox).

/** resena: review request the day after a voucher is redeemed. */
export type EmailKind = "acceso" | "aviso" | "resena";
export interface EmailLogRow { created_at: string; to_email: string; kind: EmailKind; subject: string | null; status: "enviado" | "fallido" | "simulado"; error: string | null; lang: string | null }

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
export const ipHash = (ip: string) => createHash("sha256").update(`vp:${ip}`).digest("hex").slice(0, 24);

export async function logEmail(row: Omit<EmailLogRow, "created_at"> & { ip_hash?: string }) {
  if (!dbMode()) return;
  try {
    const db = createAdminClient();
    const rec = { ...row, error: row.error?.slice(0, 300) ?? null };
    const { error } = await db.from("email_log").insert(rec);
    // 23514: the kind check constraint predates a new kind (schema.sql not applied yet): log it as an aviso.
    if (error?.code === "23514" && row.kind !== "aviso") await db.from("email_log").insert({ ...rec, kind: "aviso" });
  } catch {
    // logging must never break sending
  }
}

export async function recentEmails(limit = 50): Promise<EmailLogRow[]> {
  if (!dbMode()) return [];
  const { data } = await createAdminClient().from("email_log").select("created_at, to_email, kind, subject, status, error, lang").order("created_at", { ascending: false }).limit(limit);
  return (data ?? []) as EmailLogRow[];
}

/** Sign-in links sent in the last `seconds` to this address / from this IP (hash). */
export async function countLogins(by: { email?: string; ip_hash?: string }, seconds: number): Promise<number> {
  if (!dbMode()) return 0;
  let q = createAdminClient().from("email_log").select("id", { count: "exact", head: true }).eq("kind", "acceso").gte("created_at", new Date(Date.now() - seconds * 1000).toISOString());
  if (by.email) q = q.eq("to_email", by.email);
  if (by.ip_hash) q = q.eq("ip_hash", by.ip_hash);
  const { count } = await q;
  return count ?? 0;
}
