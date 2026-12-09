"use server";

import { headers } from "next/headers";
import { isLang } from "@/lib/i18n/config";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";

export type ContactState = { status: "idle" | "ok" | "error"; code?: "invalid" | "failed"; demo?: boolean; values?: Record<string, string> };

const recent = new Map<string, number[]>();

/** Contact form. Stored in Supabase (contact_messages) once connected; honeypot + light per-IP rate limit. */
export async function sendContact(_prev: ContactState, fd: FormData): Promise<ContactState> {
  const v = {
    kind: String(fd.get("kind") ?? "cliente"),
    name: String(fd.get("name") ?? "").trim().slice(0, 120),
    email: String(fd.get("email") ?? "").trim().toLowerCase().slice(0, 200),
    phone: String(fd.get("phone") ?? "").trim().slice(0, 40),
    message: String(fd.get("message") ?? "").trim().slice(0, 4000),
    lang: isLang(String(fd.get("lang") ?? "")) ? String(fd.get("lang")) : "es",
  };
  if (fd.get("website")) return { status: "ok" }; // honeypot: bots fill hidden fields
  if (!["cliente", "negocio", "otro"].includes(v.kind) || v.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) || v.message.length < 10)
    return { status: "error", code: "invalid", values: v };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (hits.length >= 5) return { status: "error", code: "failed", values: v };
  recent.set(ip, [...hits, now]);

  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return { status: "ok", demo: true };
  const { error } = await createAdminClient().from("contact_messages").insert(v);
  if (error) return { status: "error", code: "failed", values: v };
  return { status: "ok" };
}
