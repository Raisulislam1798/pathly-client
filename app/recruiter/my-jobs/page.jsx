"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { useModal, ConfirmModal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonTableRow } from "@/components/ui/Skeletons";

const statusConfig = {
  approved: { label: "Approved", badge: "badge-success", color: "success" },
  pending: { label: "Pending", badge: "badge-warning", color: "warning" },
  rejected: { label: "Rejected", badge: "badge-error", color: "error" },
  closed: { label: "Closed", badge: "badge-neutral", color: "neutral" },
};

const tabs = [
  { id: "approved", label: "Approved", count: 0 },
  { id: "pending", label: "Pending", count: 0 },
  { id: "rejected", label: "Rejected", count: 0 },
  { id: "closed", label: "Closed", count: 0 },
];

function MyJobsContent() {
  const { data: session } = useSession();
  const { openModal } = useModal();
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("approved");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    async function fetchJobs() {
      const token = session?.accessToken || session?.token;
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/recruiter/jobs`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setJobs(data.items || []);
        } else {
          throw new Error("Failed to fetch jobs");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [session]);

  // Update tab counts
  const tabsWithCounts = tabs.map(tab => ({
    ...tab,
    count: jobs.filter(j => j.status === tab.id).length,
  }));

  const filteredJobs = jobs.filter(job => job.status === activeTab);

  const handleStatusChange = async (jobId, action) => {
    const token = session?.accessToken || session?.token;
    if (!token) return;

    setActionLoading(jobId);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/recruiter/jobs/${jobId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action }),
      });

      if (res.ok) {
        const updatedJob = await res.json();
        setJobs(prev => prev.map(j => j._id === jobId ? updatedJob : j));
      } else {
        const data = await res.json();
        throw new Error(data.error || "Failed to update job");
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const confirmClose = (jobId, jobTitle) => {
    openModal({
      title: "Close Job Post",
      children: (
        <p className="text-base-content/70">
          Are you sure you want to close <strong>&quot;{jobTitle}&quot;</strong>?
          This will stop new applications but keep the job visible to existing applicants.
        </p>
      ),
      action: { label: "Close Job", onClick: () => handleStatusChange(jobId, "close"), variant: "error" },
      confirmLabel: "Close Job",
    });
  };

  const confirmReopen = (jobId, jobTitle) => {
    openModal({
      title: "Reopen Job Post",
      children: (
        <p className="text-base-content/70">
          Are you sure you want to reopen <strong>&quot;{jobTitle}&quot;</strong>?
          This will allow new applications again.
        </p>
      ),
      action: { label: "Reopen Job", onClick: () => handleStatusChange(jobId, "reopen"), variant: "success" },
      confirmLabel: "Reopen Job",
    });
  };

  const getStatusBadge = (status) => {
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const getActionButtons = (job) => {
    if (job.status === "approved") {
      return (
        <button
          className="btn btn-ghost btn-sm btn-circle text-error"
          onClick={() => confirmClose(job._id, job.title)}
          disabled={actionLoading === job._id}
          title="Close job"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      );
    }
    if (job.status === "closed") {
      return (
        <button
          className="btn btn-ghost btn-sm btn-circle text-success"
          onClick={() => confirmReopen(job._id, job.title)}
          disabled={actionLoading === job._id}
          title="Reopen job"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
        </button>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">My Jobs</h1>
          <p className="text-base-content/60 mt-1">Manage your job postings</p>
        </div>
        <div className="card card-primary">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Applicants</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map(i => <SkeletonTableRow key={i} cols={7} />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>Failed to load jobs: {error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">My Jobs</h1>
          <p className="text-base-content/60 mt-1">Manage your job postings</p>
        </div>
        <a href="/recruiter/create-job" className="btn btn-primary">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
          Create Job Post
        </a>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered w-full">
        {tabsWithCounts.map(tab => (
          <a
            key={tab.id}
            href="#"
            onClick={e => { e.preventDefault(); setActiveTab(tab.id); }}
            className={`tab ${activeTab === tab.id ? "tab-active" : ""}`}
          >
            {tab.label}
            <span className="badge badge-ghost badge-sm ml-2">{tab.count}</span>
          </a>
        ))}
      </div>

      {/* Jobs Table */}
      <div className="card card-primary">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Type</th>
                <th>Status</th>
                <th className="hidden md:table-cell">Applicants</th>
                <th className="hidden lg:table-cell">Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <tr key={job._id} className="hover:bg-base-200/50">
                    <td>
                      <div>
                        <p className="font-medium text-base-content">{job.title}</p>
                        <p className="text-sm text-base-content/60">{job.company?.name || "Unknown Company"}</p>
                      </div>
                    </td>
                    <td className="hidden sm:table-cell">{job.category}</td>
                    <td className="hidden md:table-cell">
                      <span className="badge badge-ghost badge-sm">{job.type}</span>
                    </td>
                    <td>{getStatusBadge(job.status)}</td>
                    <td className="hidden md:table-cell">{job.applicantsCount || 0}</td>
                    <td className="hidden lg:table-cell">{new Date(job.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        {getActionButtons(job)}
                        <a href={`/recruiter/applicants?jobId=${job._id}`} className="btn btn-ghost btn-sm btn-circle" title="View applicants">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <EmptyState
                      icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
                      title={activeTab === "approved" ? "No approved jobs" : activeTab === "pending" ? "No pending jobs" : activeTab === "rejected" ? "No rejected jobs" : "No closed jobs"}
                      description={
                        activeTab === "approved"
                          ? "Your approved jobs will appear here."
                          : activeTab === "pending"
                          ? "Jobs awaiting approval will appear here."
                          : activeTab === "rejected"
                          ? "Rejected jobs will appear here."
                          : "Closed jobs will appear here."
                      }
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function MyJobsPage() {
  return <MyJobsContent />;
}