"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function MyJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">My Jobs</h1>
        <p className="text-base-content/60 mt-1">Manage your job postings</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
        title="No job posts yet"
        description="Create your first job post to start hiring."
        action={{ label: "Create Job Post", onClick: () => window.location.href = "/recruiter/create-job" }}
      />
    </div>
  );
}