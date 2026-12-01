"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { useModal, ConfirmModal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonTableRow } from "@/components/ui/Skeletons";

const statusConfig = {
  pending: { label: "Pending", badge: "badge-warning", color: "warning" },
  approved: { label: "Approved", badge: "badge-success", color: "success" },
  rejected: { label: "Rejected", badge: "badge-error", color: "error" },
  closed: { label: "Closed", badge: "badge-neutral", color: "neutral" },
};

const statusTabs = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "closed", label: "Closed" },
];

export default function AdminJobsPage() {
  const { data: session } = useSession();
  const { openModal } = useModal();
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [actionLoading, setActionLoading] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, jobId: null, jobTitle: "" });

  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      try {
        const statusParam = activeTab === "all" ? "" : activeTab;
        const res = await apiFetch(`/admin/jobs?status=${statusParam}&search=${encodeURIComponent(search)}&page=${pagination.page}&limit=20`);
        setJobs(res.items || []);
        setPagination({ page: res.page, pages: res.pages, total: res.total });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [activeTab, search, pagination.page]);

  const getStatusBadge = (status) => {
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const handleApprove = async (jobId) => {
    setActionLoading(jobId);
    try {
      await apiFetch(`/admin/jobs/${jobId}`, { method: "PATCH", body: { action: "approve" } });
      setJobs(prev => prev.map(j => j._id === jobId ? { ...j, status: "approved" } : j));
      if (activeTab === "pending") {
        setJobs(prev => prev.filter(j => j._id !== jobId));
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = (jobId, jobTitle) => {
    openModal({
      title: "Reject Job Post",
      children: (
        <div className="space-y-4">
          <p className="text-base-content/70">
            Are you sure you want to reject <strong>"{jobTitle}"</strong>?
            This will hide it from the public job board and notify the recruiter.
          </p>
          <div>
            <label className="label">
              <span className="label-text">Rejection Reason (required)</span>
            </label>
            <textarea
              id="reject-reason"
              className="textarea textarea-bordered w-full"
              rows={3}
              placeholder="Please provide a clear reason for rejection..."
            />
          </div>
        </div>
      ),
      action: {
        label: "Reject Job",
        onClick: async () => {
          const reason = document.getElementById("reject-reason")?.value?.trim();
          if (!reason) {
            alert("Rejection reason is required");
            return;
          }
          setActionLoading(jobId);
          try {
            await apiFetch(`/admin/jobs/${jobId}`, { method: "PATCH", body: { action: "reject", reason } });
            setJobs(prev => prev.map(j => j._id === jobId ? { ...j, status: "rejected", rejectReason: reason } : j));
            if (activeTab === "pending") {
              setJobs(prev => prev.filter(j => j._id !== jobId));
            }
          } catch (err) {
            alert(err.message);
          } finally {
            setActionLoading(null);
          }
        },
        variant: "error"
      },
      confirmLabel: "Reject Job",
    });
  };

  const confirmDelete = (jobId, jobTitle) => {
    setDeleteModal({ open: true, jobId, jobTitle });
  };

  const handleDelete = async () => {
    const { jobId } = deleteModal;
    if (!jobId) return;
    setActionLoading(jobId);
    try {
      await apiFetch(`/admin/jobs/${jobId}`, { method: "DELETE" });
      setJobs(prev => prev.filter(j => j._id !== jobId));
      setDeleteModal({ open: false, jobId: null, jobTitle: "" });
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleCloseDeleteModal = () => {
    setDeleteModal({ open: false, jobId: null, jobTitle: "" });
  };

  const handleViewDetail = (job) => {
    setSelectedJob(job);
    setShowDetail(true);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Manage Jobs</h1>
          <p className="text-base-content/60 mt-1">Review and manage all job postings</p>
        </div>
        <div className="card card-primary">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Recruiter</th>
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
          <h1 className="text-3xl font-heading font-bold text-base-content">Manage Jobs</h1>
          <p className="text-base-content/60 mt-1">Review and manage all job postings</p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && setPagination(p => ({ ...p, page: 1 }))}
            className="input input-bordered w-full max-xs:w-48 max-sm:w-64"
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="tabs tabs-bordered w-full">
        {statusTabs.map(tab => (
          <a
            key={tab.id}
            href="#"
            onClick={e => { e.preventDefault(); setActiveTab(tab.id); setPagination(p => ({ ...p, page: 1 })); }}
            className={`tab ${activeTab === tab.id ? "tab-active" : ""}`}
          >
            {tab.label}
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
                <th>Company</th>
                <th className="hidden md:table-cell">Category</th>
                <th>Status</th>
                <th className="hidden lg:table-cell">Recruiter</th>
                <th className="hidden md:table-cell">Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length > 0 ? (
                jobs.map(job => (
                  <tr key={job._id} className="hover:bg-base-200/50 cursor-pointer" onClick={() => handleViewDetail(job)}>
                    <td>
                      <p className="font-medium text-base-content">{job.title}</p>
                    </td>
                    <td>{job.company?.name || "Unknown"}</td>
                    <td className="hidden md:table-cell">{job.category}</td>
                    <td>{getStatusBadge(job.status)}</td>
                    <td className="hidden lg:table-cell">{job.recruiter?.name || "Unknown"}</td>
                    <td className="hidden md:table-cell">{new Date(job.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        {job.status === "pending" && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={e => { e.stopPropagation(); handleApprove(job._id); }}
                              disabled={actionLoading === job._id}
                            >
                              {actionLoading === job._id ? "Approving..." : "Approve"}
                            </button>
                            <button
                              className="btn btn-error btn-sm"
                              onClick={e => { e.stopPropagation(); handleReject(job._id, job.title); }}
                              disabled={actionLoading === job._id}
                            >
                              {actionLoading === job._id ? "Rejecting..." : "Reject"}
                            </button>
                          </>
                        )}
                        {job.status !== "pending" && (
                          <span className="badge badge-ghost badge-sm">Reviewed</span>
                        )}
                        <button
                          className="btn btn-ghost btn-sm btn-circle text-error"
                          onClick={e => { e.stopPropagation(); confirmDelete(job._id, job.title); }}
                          disabled={actionLoading === job._id}
                          title="Delete job"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <EmptyState
                      icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>}
                      title="No jobs found"
                      description={search ? "Try adjusting your search or filters" : "No jobs match the current filter"}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-base-300">
            <p className="text-sm text-base-content/60">
              Showing {((pagination.page - 1) * 20) + 1} to {Math.min(pagination.page * 20, pagination.total)} of {pagination.total} jobs
            </p>
            <div className="flex gap-2">
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => setPagination(p => ({ ...p, page: Math.max(1, p.page - 1) }))}
                disabled={pagination.page === 1}
              >
                Previous
              </button>
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => setPagination(p => ({ ...p, page: Math.min(p.pages, p.page + 1) }))}
                disabled={pagination.page === pagination.pages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Job Detail Modal */}
      {showDetail && selectedJob && (
        <ConfirmModal
          open={showDetail}
          onClose={() => setShowDetail(false)}
          title={selectedJob.title}
          children={
            <div className="space-y-6 max-w-2xl">
              <div className="flex flex-wrap gap-2">
                {getStatusBadge(selectedJob.status)}
                <span className="badge badge-ghost badge-sm">{selectedJob.category}</span>
                <span className="badge badge-ghost badge-sm">{selectedJob.type}</span>
                {selectedJob.isRemote && <span className="badge badge-info badge-sm">Remote</span>}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="label"><span className="label-text">Company</span></label>
                  <p className="text-base-content">{selectedJob.company?.name}</p>
                </div>
                <div>
                  <label className="label"><span className="label-text">Recruiter</span></label>
                  <p className="text-base-content">{selectedJob.recruiter?.name} ({selectedJob.recruiter?.email})</p>
                </div>
                <div>
                  <label className="label"><span className="label-text">Location</span></label>
                  <p className="text-base-content">{selectedJob.location}</p>
                </div>
                <div>
                  <label className="label"><span className="label-text">Applicants</span></label>
                  <p className="text-base-content">{selectedJob.applicantsCount || 0}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="label"><span className="label-text">Salary Range</span></label>
                  <p className="text-base-content">${selectedJob.salaryMin?.toLocaleString()} - ${selectedJob.salaryMax?.toLocaleString()} /yr</p>
                </div>
                <div className="md:col-span-2">
                  <label className="label"><span className="label-text">Description</span></label>
                  <div className="prose prose-invert max-w-none whitespace-pre-wrap">{selectedJob.description}</div>
                </div>
                {selectedJob.rejectReason && (
                  <div className="md:col-span-2 alert alert-error">
                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <div>
                      <h3 className="font-bold">Rejection Reason</h3>
                      <div className="text-base-content/80">{selectedJob.rejectReason}</div>
                    </div>
                  </div>
                )}
                <div className="md:col-span-2">
                  <label className="label"><span className="label-text">Skills</span></label>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills?.map((skill, i) => (
                      <span key={i} className="badge badge-outline">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              {selectedJob.status === "pending" && (
                <div className="flex gap-2 pt-4 border-t border-base-300">
                  <button
                    className="btn btn-success"
                    onClick={() => { handleApprove(selectedJob._id); setShowDetail(false); }}
                    disabled={actionLoading === selectedJob._id}
                  >
                    {actionLoading === selectedJob._id ? "Approving..." : "Approve Job"}
                  </button>
                  <button
                    className="btn btn-error"
                    onClick={() => { handleReject(selectedJob._id, selectedJob.title); setShowDetail(false); }}
                    disabled={actionLoading === selectedJob._id}
                  >
                    {actionLoading === selectedJob._id ? "Rejecting..." : "Reject Job"}
                  </button>
                </div>
              )}
            </div>
          }
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <ConfirmModal
          open={deleteModal.open}
          onClose={handleCloseDeleteModal}
          title="Delete Job Post"
          children={
            <p className="text-base-content/70">
              Are you sure you want to permanently delete <strong>"{deleteModal.jobTitle}"</strong>?
              This action cannot be undone and will also remove all applications and saved job references.
            </p>
          }
          action={{
            label: "Delete Job",
            onClick: handleDelete,
            variant: "error",
            disabled: actionLoading === deleteModal.jobId
          }}
          loading={actionLoading === deleteModal.jobId}
        />
      )}
    </div>
  );
}