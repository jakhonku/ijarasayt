import { NextResponse, type NextRequest } from "next/server";

const COOKIE = "li_admin";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only guard the admin area; the login page itself stays public.
  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname === "/admin/login";

  if (!isAdmin || isLogin) {
    return NextResponse.next();
  }

  const token = req.cookies.get(COOKIE)?.value;
  const expected = process.env.ADMIN_SESSION_TOKEN;

  if (!token || !expected || token !== expected) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
