"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Payments & Subscriptions</h1>
        <p className="text-base-content/60 mt-1">View all payments and revenue</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>}
        title="Payments coming soon"
        description="View all payments, revenue summary, and plan-wise breakdown."
        action={{ label: "Go to Dashboard", onClick: () => window.location.href = "/admin/dashboard" }}
      />
    </div>
  );
}