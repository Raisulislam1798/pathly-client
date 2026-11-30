"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { RoleGuard } from "@/components/auth/RoleGuard";

export default function RecruiterLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["recruiter"]}>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}