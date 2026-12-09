import { NextResponse, type NextRequest } from "next/server";
import { langOfPath } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";

// Optimistic check only: real role checks happen in each area's layout (requireRole).
// With Supabase configured the session lives in sb-* cookies; otherwise the demo cookie.
export function proxy(req: NextRequest) {
  const hasSession = req.cookies.get("vp_session") || req.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));
  if (!hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = lp(langOfPath(req.nextUrl.pathname), "/acceder");
    url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

// Must be literal (statically analysed): the account path of every language (see SEGMENTS["mi-cuenta"]).
export const config = {
  matcher: [
    "/admin/:path*", "/panel/:path*", "/mi-cuenta/:path*",
    "/en/account/:path*", "/fr/mon-compte/:path*", "/de/mein-konto/:path*", "/it/il-mio-account/:path*", "/ru/moy-akkaunt/:path*",
  ],
};
