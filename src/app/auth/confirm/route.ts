import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { homeFor, ownerAdminRole } from "@/lib/auth";
import { isLang, langOfPath } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { createClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

const TYPES: EmailOtpType[] = ["email", "magiclink", "signup", "invite", "email_change"];

/**
 * Email login link (token_hash flow): works even when the email is opened on another device,
 * because it does not depend on a PKCE cookie from the browser that requested the link.
 */
export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  const rawNext = url.searchParams.get("next") ?? "";
  const qLang = url.searchParams.get("lang");
  const lang = isLang(qLang) ? qLang : langOfPath(rawNext);
  const validNext = /^\/(?![/\\])[^\\\u0000-\u001f]*$/.test(rawNext); // no "//host", "/\\host" or control characters
  const next = validNext ? rawNext : lp(lang, "/mi-cuenta");
  const loginUrl = new URL(`${lp(langOfPath(next), "/acceder")}?error=link&next=${encodeURIComponent(next)}`, url.origin);
  if (!supabaseEnabled) return NextResponse.redirect(loginUrl);

  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const supabase = await createClient();

  if (tokenHash && type && TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    // A second click on the same link ("otp_expired") is fine if the first one already logged this browser in.
    if (error && error.code !== "otp_expired") return NextResponse.redirect(loginUrl);
  } else if (url.searchParams.get("code")) {
    // Default Supabase email template (no custom SMTP yet): PKCE code, works in the browser that asked for the link.
    const { error } = await supabase.auth.exchangeCodeForSession(url.searchParams.get("code")!);
    if (error) return NextResponse.redirect(loginUrl);
  }
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.redirect(loginUrl);

  const { data: p } = await supabase.from("profiles").select("name, role").eq("id", data.user.id).maybeSingle();
  const role = await ownerAdminRole(data.user.id, data.user.email, (p?.role as Role) ?? "cliente");
  const name = (p?.name as string) || (data.user.email ?? "").split("@")[0];
  // Staff roles go to their dashboard unless a specific page was requested.
  const target = validNext ? next : homeFor(role, lang);
  const res = NextResponse.redirect(new URL(target, url.origin));
  res.cookies.set("vp_who", JSON.stringify({ name, home: homeFor(role) }), { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 30 });
  return res;
}
