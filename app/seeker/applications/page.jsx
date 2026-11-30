"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">My Applications</h1>
        <p className="text-base-content/60 mt-1">Track your job applications</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>}
        title="No applications yet"
        description="Apply to jobs to see your applications here."
        action={{ label: "Browse Jobs", onClick: () => window.location.href = "/jobs" }}
      />
    </div>
  );
}