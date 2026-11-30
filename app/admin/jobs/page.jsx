"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function AdminJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Manage Jobs</h1>
        <p className="text-base-content/60 mt-1">Review and manage all job postings</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>}
        title="Job management coming soon"
        description="Review pending jobs, approve or reject with reasons."
        action={{ label: "Go to Dashboard", onClick: () => window.location.href = "/admin/dashboard" }}
      />
    </div>
  );
}