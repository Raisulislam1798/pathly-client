"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { RoleGuard } from "@/components/auth/RoleGuard";

export default function AdminLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}