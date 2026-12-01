import { NextResponse } from "next/server";

const protectedPaths = [
  { path: "/seeker", role: "seeker" },
  { path: "/recruiter", role: "recruiter" },
  { path: "/admin", role: "admin" },
];

export function middleware(request) {
  // Cross-domain deployments don't share the auth cookie with the client domain,
  // so route protection is handled client-side by RoleGuard. Avoid 307 loops here.
  return NextResponse.next();
}

export const config = {
  matcher: ["/seeker/:path*", "/recruiter/:path*", "/admin/:path*"],
};