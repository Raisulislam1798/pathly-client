"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { useModal } from "@/components/ui/Modal";


const tabs = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "applied", label: "Applied" },
  { id: "expired", label: "Expired" },
];

export default function SavedJobsPage() {
  const { data: session } = useSession();
  const { openModal, closeModal } = useModal();
  const currentUserId = session?.user?.id || session?.user?._id;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  // Reset state when user changes
  useEffect(() => {
    setJobs([]);
    setLoading(true);
  }, [currentUserId]);

  useEffect(() => {
    if (currentUserId) {
      fetchSavedJobs();
    } else {
      setJobs([]);
      setLoading(false);
    }
  }, [activeTab, currentUserId]);

  async function fetchSavedJobs() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ tab: activeTab });
      const data = await api.get(`/seeker/saved-jobs?${params}`);
      setJobs(data.items || data.jobs || data);
    } catch (err) {
      console.error("Failed to fetch saved jobs:", err);
    } finally {
      setLoading(false);
    }
  }

  async function removeSavedJob(savedJob, modalId) {
    const jobId = savedJob.jobId || savedJob.job?._id;
    try {
      await api.delete(`/seeker/saved-jobs/${jobId}`);
      setJobs(prev => prev.filter(j => (j.jobId || j.job?._id) !== jobId));
    } catch (err) {
      console.error("Failed to remove saved job:", err);
    } finally {
      if (modalId) {
        closeModal(modalId);
      }
    }
  }

  function getDeadlineStatus(deadline) {
    if (!deadline) return { label: "No deadline", variant: "ghost" };
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffDays = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { label: "Expired", variant: "error" };
    if (diffDays === 0) return { label: "Expires today", variant: "error" };
    if (diffDays <= 3) return { label: `${diffDays} day${diffDays > 1 ? "s" : ""} left`, variant: "warning" };
    if (diffDays <= 7) return { label: `${diffDays} days left`, variant: "info" };
    return { label: `${diffDays} days left`, variant: "success" };
  }

  function getTabCount(tabId) {
    return jobs.filter(job => {
      if (tabId === "all") return true;
      if (tabId === "active") return !job.appliedAt && new Date(job.deadline || "2099-12-31") > new Date();
      if (tabId === "applied") return job.appliedAt;
      if (tabId === "expired") return new Date(job.deadline || "1900-01-01") <= new Date();
      return true;
    }).length;
  }

  if (loading && jobs.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Saved Jobs</h1>
          <p className="text-base-content/60 mt-1">Your saved job postings</p>
        </div>
        <div className="card card-primary">
          <div className="card-body">
            <div className="flex justify-center py-12">
              <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredJobs = jobs.filter(job => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return !job.appliedAt && new Date(job.deadline || "2099-12-31") > new Date();
    if (activeTab === "applied") return job.appliedAt;
    if (activeTab === "expired") return new Date(job.deadline || "1900-01-01") <= new Date();
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Saved Jobs</h1>
        <p className="text-base-content/60 mt-1">Your saved job postings ({jobs.length})</p>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <div className="tabs tabs-bordered mb-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? "tab-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label} <span className="badge badge-ghost badge-sm ml-1">{getTabCount(tab.id)}</span>
              </button>
            ))}
          </div>

          {filteredJobs.length === 0 ? (
            <EmptyState
              icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>}
              title={
                activeTab === "all" ? "No saved jobs yet" :
                activeTab === "active" ? "No active saved jobs" :
                activeTab === "applied" ? "No applied jobs in saved" :
                "No expired jobs"
              }
              description={
                activeTab === "all" ? "Start browsing jobs and save the ones you like to see them here." :
                activeTab === "active" ? "Jobs you've saved that are still open will appear here." :
                activeTab === "applied" ? "Jobs you've applied to from your saved list will appear here." :
                "Expired saved jobs will appear here."
              }
              action={activeTab === "all" ? { label: "Browse Jobs", onClick: () => window.location.href = "/jobs" } : undefined}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map(job => {
                const deadlineInfo = getDeadlineStatus(job.deadline);
                return (
                  <Card key={job.id} className="card-primary h-full flex flex-col">
                    <div className="card-body flex flex-col">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-heading font-semibold text-base-content line-clamp-1 flex-1 pr-2">
                          {job.title || job.job?.title}
                        </h3>
                        <Badge className={deadlineInfo.variant !== "ghost" ? `badge-${deadlineInfo.variant}` : "badge-ghost"} flex-shrink-0>
                          {deadlineInfo.label}
                        </Badge>
                      </div>
                      
                      <p className="text-base-content/70 text-sm mb-2 line-clamp-1">
                        {job.company?.name || job.companyName || job.job?.company?.name}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 text-xs text-base-content/60 mb-4">
                        {job.location && (
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            {job.location}
                          </span>
                        )}
                        {job.type && <span className="badge badge-ghost badge-sm">{job.type}</span>}
                        {job.salaryMin && job.salaryMax && (
                          <span>$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}</span>
                        )}
                      </div>

                      <div className="mt-auto flex gap-2 pt-4 border-t border-base-300">
                        <Link
                          href={`/jobs/${job.jobId || job.job?._id}`}
                          className="btn btn-primary flex-1 gap-2 justify-center"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                          View Job
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={e => {
                            e.stopPropagation();
                            const modalId = openModal({
                              title: "Delete Saved Job",
                              children: (
                                <div className="space-y-2">
                                  <p className="text-base-content/70">Are you sure you want to remove this saved job?</p>
                                  <p className="text-sm text-base-content/50">This cannot be undone.</p>
                                </div>
                              ),
                              action: { label: "Confirm Delete", onClick: () => removeSavedJob(job, modalId), variant: "error" },
                              onClose: () => {},
                              size: "sm",
                            });
                          }}
                          className="flex-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}