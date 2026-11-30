"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { api } from "@/lib/api";

export function RoleGuard({ children, allowedRoles, fallback = null }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await api.get("/me");
        if (allowedRoles && !allowedRoles.includes(user.role)) {
          const redirectMap = {
            seeker: "/seeker/dashboard",
            recruiter: "/recruiter/dashboard",
            admin: "/admin/dashboard",
          };
          router.push(redirectMap[user.role] || "/");
          return;
        }
        setAuthorized(true);
      } catch (e) {
        const next = encodeURIComponent(pathname);
        router.push(`/login?next=${next}`);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router, pathname, allowedRoles]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="skeleton h-8 w-32 rounded"></div>
      </div>
    );
  }

  if (!authorized) return fallback ?? null;

  return children;
}