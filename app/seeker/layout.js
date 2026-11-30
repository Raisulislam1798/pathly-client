"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { RoleGuard } from "@/components/auth/RoleGuard";

export default function SeekerLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["seeker"]}>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}