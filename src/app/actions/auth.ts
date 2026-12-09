"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, homeFor } from "@/lib/auth";
import { users } from "@/lib/data/ops";
import { isLang, langOfPath } from "@/lib/i18n/config";
import { SITE } from "@/lib/queries";
import { createClient, supabaseEnabled } from "@/lib/supabase/server";

const opts = { path: "/", sameSite: "lax" as const, maxAge: 60 * 60 * 24 * 7 };
const safeNext = (next?: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : null);
const langOf = (next?: string | null) => langOfPath(next);

async function startDemoSession(userId: string, next?: string) {
  const user = users.find((u) => u.id === userId);
  if (!user) return;
  const lang = langOf(next);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, user.id, { ...opts, httpOnly: true, secure: process.env.NODE_ENV === "production" });
  jar.set("vp_who", JSON.stringify({ name: user.name, home: homeFor(user.role) }), opts);
  redirect(safeNext(next) ?? homeFor(user.role, lang));
}

/** Demo only: one-click login per role on the preview. */
export async function demoLogin(formData: FormData) {
  if (supabaseEnabled) return; // real accounts only once the database is connected
  await startDemoSession(String(formData.get("userId")), String(formData.get("next") ?? ""));
}

export type LoginState = { status: "idle" | "sent" | "error"; email?: string; code?: "invalid" | "rate" | "failed" | "demo-unknown" };

/**
 * Email login without password. With Supabase: sends a one-time link (new emails get an account automatically).
 * In the demo: known demo emails log in directly, others get an explanation.
 */
export async function sendLoginLink(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const next = safeNext(String(formData.get("next") ?? "")) ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: "error", email, code: "invalid" };

  if (!supabaseEnabled) {
    const user = users.find((u) => u.email === email);
    if (!user) return { status: "error", email, code: "demo-unknown" };
    await startDemoSession(user.id, next);
    return { status: "idle" };
  }

  const supabase = await createClient();
  // Without a requested page, /auth/confirm sends each role to its own home (admin, panel, account).
  const formLang = String(formData.get("lang") ?? "");
  const lang = next ? langOf(next) : isLang(formLang) ? formLang : "es";
  const confirm = `${SITE.url}/auth/confirm?${next ? `next=${encodeURIComponent(next)}` : `lang=${lang}`}`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: confirm, data: { locale: lang } },
  });
  if (error) return { status: "error", email, code: /rate|seconds/i.test(error.message) ? "rate" : "failed" };
  return { status: "sent", email };
}

export async function logout() {
  if (supabaseEnabled) await (await createClient()).auth.signOut();
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  jar.delete("vp_who");
  redirect("/");
}
