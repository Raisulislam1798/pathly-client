"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function SavedJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Saved Jobs</h1>
        <p className="text-base-content/60 mt-1">Your saved job postings</p>
      </div>
      <EmptyState
        icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>}
        title="No saved jobs yet"
        description="Start browsing jobs and save the ones you like to see them here."
        action={{ label: "Browse Jobs", onClick: () => window.location.href = "/jobs" }}
      />
    </div>
  );
}