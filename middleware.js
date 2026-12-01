import { NextResponse } from "next/server";

const protectedPaths = [
  { path: "/seeker", role: "seeker" },
  { path: "/recruiter", role: "recruiter" },
  { path: "/admin", role: "admin" },
];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("better-auth.session_token");

  for (const { path, role } of protectedPaths) {
    if (pathname.startsWith(path)) {
      if (!sessionCookie) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("next", pathname);
        return NextResponse.redirect(loginUrl);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/seeker/:path*", "/recruiter/:path*", "/admin/:path*"],
};