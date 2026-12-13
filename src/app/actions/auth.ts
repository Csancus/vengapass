"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, getUser, homeFor, ownerAdminRole } from "@/lib/auth";
import { checkPreviewPassword, passwordProblem, setPreviewPassword, type PasswordProblem } from "@/lib/passwords";
import { logActivity } from "@/lib/activity";
import type { Role } from "@/lib/types";
import { users } from "@/lib/data/ops";
import { isLang, langOfPath } from "@/lib/i18n/config";
import { SITE } from "@/lib/queries";
import { createAdminClient, createClient, productionDeploy, supabaseEnabled } from "@/lib/supabase/server";
import { renderLoginEmail } from "@/lib/email/login-email";
import { countLogins, ipHash, logEmail } from "@/lib/email/log";
import { emailEnabled, sendMany } from "@/lib/email/send";
import type { Lang } from "@/lib/i18n/config";

const opts = { path: "/", sameSite: "lax" as const, maxAge: 60 * 60 * 24 * 7 };
// Same-site paths only: "//host" and "/\\host" both leave the site in browsers, control characters are refused too.
const safeNext = (next?: string | null) => (next && /^\/(?![/\\])[^\\\u0000-\u001f]*$/.test(next) ? next : null);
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
  if (supabaseEnabled || productionDeploy) return; // real accounts only once the database is connected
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

  // Without a requested page, /auth/confirm sends each role to its own home (admin, panel, account).
  const formLang = String(formData.get("lang") ?? "");
  const lang = next ? langOf(next) : isLang(formLang) ? formLang : "es";
  const target = next ? `next=${encodeURIComponent(next)}` : `lang=${lang}`;
  const confirm = `${SITE.url}/auth/confirm?${target}`;

  // Our own email through Resend: the link is generated server-side (no email from Supabase) and
  // sent in our design, in the visitor's language. Falls back to Supabase's mailer if that fails.
  if (emailEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const h = await headers();
    const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
    const iph = ipHash(ip);
    if ((await countLogins({ email }, 60)) >= 1 || (await countLogins({ email }, 3600)) >= 6 || (await countLogins({ ip_hash: iph }, 600)) >= 10)
      return { status: "error", email, code: "rate" };
    const r = await sendOwnLoginEmail(email, lang, target, iph);
    if (r === "sent") return { status: "sent", email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: confirm, data: { locale: lang } },
  });
  if (error) return { status: "error", email, code: /rate|seconds/i.test(error.message) ? "rate" : "failed" };
  return { status: "sent", email };
}

/** Creates the account if needed, makes a one-time token and sends our sign-in email. */
async function sendOwnLoginEmail(email: string, lang: Lang, target: string, iph: string): Promise<"sent" | "failed"> {
  const { data, error } = await createAdminClient().auth.admin.generateLink({ type: "magiclink", email, options: { data: { locale: lang } } });
  const token = data?.properties?.hashed_token;
  if (error || !token) return "failed";
  const type = data.properties.verification_type === "signup" ? "signup" : "magiclink";
  const url = `${SITE.url}/auth/confirm?token_hash=${encodeURIComponent(token)}&type=${type}&${target}`;
  const mail = renderLoginEmail({ lang, url, siteUrl: SITE.url, isNew: type === "signup" });
  const res = await sendMany([{ to: email, subject: mail.subject, html: mail.html, text: mail.text }]);
  const ok = res.sent === 1;
  await logEmail({ to_email: email, kind: "acceso", subject: mail.subject, status: ok ? "enviado" : "fallido", error: ok ? null : (res.error ?? "send failed"), lang, ip_hash: iph });
  return ok ? "sent" : "failed";
}

// ---------------------------------------------------------------- password login

export type PasswordLoginState = { status: "idle" | "error"; email?: string; code?: "invalid" | "wrong" | "rate" | "failed" };

// Brute-force brake per IP and per email (in memory per server instance; Supabase Auth limits too).
const attempts = new Map<string, number[]>();
function tooMany(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const list = (attempts.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  attempts.set(key, list);
  return list.length > max;
}

/** Email + password login (partners, staff and customers who chose a password). */
export async function passwordLogin(_prev: PasswordLoginState, formData: FormData): Promise<PasswordLoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? "")) ?? "";
  const formLang = String(formData.get("lang") ?? "");
  const lang: Lang = next ? langOf(next) : isLang(formLang) ? formLang : "es";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) return { status: "error", email, code: "invalid" };
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (tooMany(`ip:${ip}`, 20, 15 * 60_000) || tooMany(`em:${email}`, 8, 15 * 60_000)) return { status: "error", email, code: "rate" };

  if (!supabaseEnabled) {
    const user = users.find((u) => u.email === email);
    if (!user || !checkPreviewPassword(email, password)) return { status: "error", email, code: "wrong" };
    await startDemoSession(user.id, next);
    return { status: "idle" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { status: "error", email, code: error && /rate|too many/i.test(error.message) ? "rate" : "wrong" };
  const { data: p } = await supabase.from("profiles").select("name, role").eq("id", data.user.id).maybeSingle();
  const role = await ownerAdminRole(data.user.id, data.user.email, (p?.role as Role) ?? "cliente");
  const name = (p?.name as string) || email.split("@")[0];
  (await cookies()).set("vp_who", JSON.stringify({ name, home: homeFor(role) }), { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 30 });
  redirect(next || homeFor(role, lang));
}

export type SetPasswordState = { status: "idle" | "ok" | "error"; code?: PasswordProblem | "auth" | "same" | "failed" | "acting" };

/** Choose or change the password of the signed-in account. */
export async function setPassword(_prev: SetPasswordState, formData: FormData): Promise<SetPasswordState> {
  const u = await getUser();
  if (!u) return { status: "error", code: "auth" };
  if (u.impersonating) return { status: "error", code: "acting" };
  const pw = String(formData.get("password") ?? "");
  const problem = passwordProblem(pw, String(formData.get("password2") ?? ""));
  if (problem) return { status: "error", code: problem };
  if (!supabaseEnabled) setPreviewPassword(u.email, pw);
  else {
    const { error } = await (await createClient()).auth.updateUser({ password: pw });
    if (error) return { status: "error", code: /different|same/i.test(error.message) ? "same" : /weak|short|characters/i.test(error.message) ? "weak" : "failed" };
  }
  await logActivity(u, "cuenta.contrasena", `Cuenta ${u.email}`);
  return { status: "ok" };
}

export async function logout() {
  if (supabaseEnabled) await (await createClient()).auth.signOut();
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  jar.delete("vp_who");
  redirect("/");
}
