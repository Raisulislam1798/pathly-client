"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export function RoleGuard({ children, allowedRoles, fallback = null }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;
    if (!session) {
      window.location.assign(`/login?next=${encodeURIComponent(pathname || "/")}`);
      return;
    }
    const userRole = session.user?.role?.toLowerCase();
    if (allowedRoles && !allowedRoles.map((r) => r.toLowerCase()).includes(userRole)) {
      const redirectMap = {
        seeker: "/seeker/dashboard",
        recruiter: "/recruiter/dashboard",
        admin: "/admin/dashboard",
      };
      window.location.assign(redirectMap[userRole] || "/");
    }
  }, [session, isLoading, router, pathname, allowedRoles]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="skeleton h-8 w-32 rounded"></div>
      </div>
    );
  }

  if (!session) return fallback ?? null;

  const userRole = session.user?.role?.toLowerCase();
  if (allowedRoles && !allowedRoles.map((r) => r.toLowerCase()).includes(userRole)) {
    return fallback ?? null;
  }

  return children;
}