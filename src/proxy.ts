import { NextResponse, type NextRequest } from "next/server";

// Optimistic check only: real role checks happen in each area's layout (requireRole).
export function proxy(req: NextRequest) {
  if (!req.cookies.get("vp_session")) {
    const url = req.nextUrl.clone();
    url.pathname = "/acceder";
    url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/panel/:path*", "/mi-cuenta/:path*"],
};
