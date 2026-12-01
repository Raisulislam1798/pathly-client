"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export function RoleGuard({ children, allowedRoles, fallback = null }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isLoading } = useSession();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [redirectTriggered, setRedirectTriggered] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      // Prevent multiple redirects
      if (redirectTriggered) return;

      // Block all redirects while session is still loading/hydrating.
      // On page reload, useSession() resolves asynchronously; redirecting
      // before it settles causes a flash to /login or /register.
      if (isLoading) {
        return;
      }

      try {
        // Authentication is enforced by middleware (server-side cookie check).
        // RoleGuard only handles role-based authorization, not authentication.
        // If session is null here, middleware should have already redirected;
        // show fallback/null instead of flashing to /login on the client.
        if (!session) {
          setAuthorized(false);
          setLoading(false);
          return;
        }

        // Session exists, check role
        if (allowedRoles) {
          const userRole = session.user?.role?.toLowerCase();
          if (!allowedRoles.map(r => r.toLowerCase()).includes(userRole)) {
            // Wrong role - redirect to correct dashboard
            setRedirectTriggered(true);
            const redirectMap = {
              seeker: "/seeker/dashboard",
              recruiter: "/recruiter/dashboard",
              admin: "/admin/dashboard",
            };
            router.push(redirectMap[userRole] || "/");
            return;
          }
        }

        // Authorized
        setAuthorized(true);
      } catch (e) {
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [session, isLoading, router, pathname, allowedRoles, redirectTriggered]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="skeleton h-8 w-32 rounded"></div>
      </div>
    );
  }

  if (!authorized) return fallback ?? null;

  return children;
}