"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { formatRelativeTime, SALARY_FORMAT, getStatusBadgeClass, getStatusLabel } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

export function JobCard({ job, onSave, onApply, saved = false, loading = false }) {
  const { data: session } = useSession();
  const isSeeker = session?.user?.role === "seeker";
  const isRecruiter = session?.user?.role === "recruiter";

  return (
    <article className="card card-primary h-full hover:shadow-lg transition-shadow group">
      <div className="card-body p-5">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-bold text-lg">
              {job.company?.name?.[0]?.toUpperCase() || "C"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold text-base-content truncate">{job.title}</h3>
              {job.isRemote && (
                <span className="badge badge-xs badge-info flex-shrink-0">Remote</span>
              )}
            </div>
            <p className="text-base-content/60 text-sm truncate">{job.company?.name}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-base-content/50">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                {job.location}
              </span>
              <span className="badge badge-xs badge-neutral">{job.type}</span>
              <span className="badge badge-xs badge-neutral">{job.category}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-base-content">{SALARY_FORMAT(job.salaryMin, job.salaryMax, job.currency)}</span>
            <span className="text-base-content/50">/ yr</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {job.skills?.slice(0, 3).map((skill, i) => (
              <span key={i} className="badge badge-xs badge-neutral">{skill}</span>
            ))}
            {job.skills && job.skills.length > 3 && (
              <span className="badge badge-xs badge-neutral">+{job.skills.length - 3}</span>
            )}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <span className="text-xs text-base-content/50">{formatRelativeTime(job.createdAt)}</span>
          <div className="flex items-center gap-2">
            {isSeeker && (
              <>
                <button
                  onClick={onSave}
                  disabled={loading}
                  className={cn(
                    "btn btn-ghost btn-sm btn-circle",
                    saved ? "btn-primary text-primary-content" : "text-base-content/50 hover:text-primary"
                  )}
                  aria-label={saved ? "Remove from saved" : "Save job"}
                >
                  <svg className={cn("w-5 h-5", saved ? "fill-current" : "")} fill={saved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                </button>
                <button
                  onClick={onApply}
                  disabled={loading || job.status === "closed"}
                  className="btn btn-primary btn-sm"
                >
                  Easy Apply
                </button>
              </>
            )}
            {isRecruiter && (
              <StatusBadge status={job.status} size="sm" />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}