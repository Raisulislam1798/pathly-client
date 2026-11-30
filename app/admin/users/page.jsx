"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Manage Users</h1>
        <p className="text-base-content/60 mt-1">View and manage platform users</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>}
        title="User management coming soon"
        description="View all users, block/unblock accounts, filter by role."
        action={{ label: "Go to Dashboard", onClick: () => window.location.href = "/admin/dashboard" }}
      />
    </div>
  );
}