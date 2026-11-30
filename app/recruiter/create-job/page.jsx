"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function CreateJobPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Create Job Post</h1>
        <p className="text-base-content/60 mt-1">Post a new job opening</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>}
        title="Create Job Post coming soon"
        description="Post a new job with 3-step form: Basic Info, Details, Company Info."
        action={{ label: "Go to Dashboard", onClick: () => window.location.href = "/recruiter/dashboard" }}
      />
    </div>
  );
}