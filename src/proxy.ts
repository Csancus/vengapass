import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { langOfPath } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { AUTH_COOKIE_OPTIONS } from "@/lib/supabase/cookie-options";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

// Optimistic check only: real role checks happen in each area's layout (requireRole).
// With Supabase configured the session lives in sb-* cookies; otherwise the demo cookie.
export async function proxy(req: NextRequest) {
  const sb = req.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));
  if (!sb && !req.cookies.get("vp_session")) {
    const url = req.nextUrl.clone();
    url.pathname = lp(langOfPath(req.nextUrl.pathname), "/acceder");
    url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  if (!sb || !URL || !ANON) return NextResponse.next();
  // Refresh an expired access token here, where cookies can be written: a Server Component cannot store the
  // rotated refresh token, which would end the session about an hour after signing in.
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(URL, ANON, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) req.cookies.set(name, value);
        res = NextResponse.next({ request: req });
        for (const { name, value, options } of list) res.cookies.set(name, value, { ...options, ...AUTH_COOKIE_OPTIONS });
      },
    },
  });
  await supabase.auth.getUser();
  return res;
}

// Must be literal (statically analysed): the account path of every language (see SEGMENTS["mi-cuenta"]).
export const config = {
  matcher: [
    "/admin/:path*", "/panel/:path*", "/mi-cuenta/:path*",
    "/en/account/:path*", "/fr/mon-compte/:path*", "/de/mein-konto/:path*", "/it/il-mio-account/:path*", "/ru/moy-akkaunt/:path*",
  ],
};
