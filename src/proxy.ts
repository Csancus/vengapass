import { NextResponse, type NextRequest } from "next/server";

// Optimistic check only: real role checks happen in each area's layout (requireRole).
// With Supabase configured the session lives in sb-* cookies; otherwise the demo cookie.
export function proxy(req: NextRequest) {
  const hasSession = req.cookies.get("vp_session") || req.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));
  if (!hasSession) {
    const url = req.nextUrl.clone();
    const en = req.nextUrl.pathname.startsWith("/en/");
    url.pathname = en ? "/en/login" : "/acceder";
    url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/panel/:path*", "/mi-cuenta/:path*", "/en/account/:path*", "/en/account"],
};
