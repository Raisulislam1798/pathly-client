"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Skeletons } from "@/components/ui/Skeletons";

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "applied", label: "Applied" },
  { value: "reviewing", label: "Reviewing" },
  { value: "interviewing", label: "Interviewing" },
  { value: "offered", label: "Offered" },
  { value: "rejected", label: "Rejected" },
];

const statusColors = {
  applied: "badge-info",
  reviewing: "badge-warning",
  interviewing: "badge-primary",
  offered: "badge-success",
  rejected: "badge-error",
};

const statusLabels = {
  applied: "Applied",
  reviewing: "Under Review",
  interviewing: "Interviewing",
  offered: "Offered",
  rejected: "Rejected",
};

export default function ApplicantsPage() {
  const { data: session } = useSession();

  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [filters, setFilters] = useState({ jobId: "", status: "", search: "" });
  const [jobs, setJobs] = useState([]);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  useEffect(() => {
    fetchJobs();
    fetchApplicants();
  }, [pagination.page, filters]);

  async function fetchJobs() {
    try {
      const data = await api.get("/recruiter/jobs?status=approved");
      setJobs(data.items || []);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
    }
  }

  async function fetchApplicants() {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.jobId && { jobId: filters.jobId }),
        ...(filters.status && { status: filters.status }),
      });
      const data = await api.get(`/recruiter/applicants?${params}`);
      setApplicants(data.items || []);
      setPagination(prev => ({ ...prev, total: data.total || 0, totalPages: data.pages || 0 }));
    } catch (err) {
      console.error("Failed to fetch applicants:", err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchApplicantDetail(id) {
    setDetailLoading(true);
    try {
      const data = await api.get(`/recruiter/applicants/${id}`);
      setSelectedApplicant(data);
      setModalOpen(true);
    } catch (err) {
      console.error("Failed to fetch applicant detail:", err);
    } finally {
      setDetailLoading(false);
    }
  }

  async function updateApplicantStatus(applicantId, newStatus) {
    setUpdatingStatus(applicantId);
    try {
      await api.patch(`/recruiter/applications/${applicantId}`, { status: newStatus });
      // Update local state
      setApplicants(prev => prev.map(a =>
        a.id === applicantId ? { ...a, status: newStatus } : a
      ));
      if (selectedApplicant?.id === applicantId) {
        setSelectedApplicant(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error("Failed to update status:", err);
      alert(err.message || "Failed to update status");
    } finally {
      setUpdatingStatus(null);
    }
  }

  function handleFilterChange(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }

  function handlePageChange(page) {
    setPagination(prev => ({ ...prev, page }));
  }

  function getJobTitle(jobId) {
    return jobs.find(j => j.id === jobId)?.title || "Unknown Job";
  }

  if (loading && applicants.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Applicants</h1>
          <p className="text-base-content/60 mt-1">Manage applicants for your jobs</p>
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Applicants</h1>
        <p className="text-base-content/60 mt-1">Manage applicants for your jobs ({pagination.total})</p>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 max-w-xs">
              <Input
                placeholder="Search applicants..."
                value={filters.search}
                onChange={e => handleFilterChange("search", e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select
                value={filters.jobId}
                onChange={e => handleFilterChange("jobId", e.target.value)}
                options={[{ value: "", label: "All Jobs" }, ...jobs.map(j => ({ value: j.id, label: j.title }))]}
                className="w-48"
              />
              <Select
                value={filters.status}
                onChange={e => handleFilterChange("status", e.target.value)}
                options={statusOptions}
                className="w-48"
              />
            </div>
          </div>

          {applicants.length === 0 ? (
            <EmptyState
              icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>}
              title={filters.jobId || filters.status ? "No matching applicants" : "No applicants yet"}
              description={filters.jobId || filters.status ? "Try adjusting your filters" : "Applicants will appear here when candidates apply to your jobs."}
              action={{ label: "View My Jobs", onClick: () => window.location.href = "/recruiter/my-jobs" }}
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Job</th>
                      <th>Applied</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applicants.map(app => (
                      <tr key={app.id} className="hover:bg-base-200/50 cursor-pointer" onClick={() => fetchApplicantDetail(app.id)}>
                        <td className="font-medium text-base-content">
                          {app.seeker?.name || "Unknown"}
                          <br />
                          <span className="text-sm text-base-content/60">{app.seeker?.email || ""}</span>
                        </td>
                        <td className="text-base-content/70">
                          {app.job?.title || getJobTitle(app.jobId)}
                          <br />
                          <span className="text-sm text-base-content/50">{app.job?.company?.name || ""}</span>
                        </td>
                        <td className="text-base-content/60 whitespace-nowrap">
                          {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : "-"}
                        </td>
                        <td>
                          <Badge className={statusColors[app.status] || "badge-ghost"}>
                            {statusLabels[app.status] || app.status}
                          </Badge>
                        </td>
                        <td className="text-right">
                          <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); fetchApplicantDetail(app.id); }}>
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-base-300">
                  <p className="text-sm text-base-content/60">
                    Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === 1}
                      onClick={() => handlePageChange(pagination.page - 1)}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === pagination.totalPages}
                      onClick={() => handlePageChange(pagination.page + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedApplicant(null); }}
        size="xl"
      >
        {detailLoading ? (
          <div className="flex justify-center py-12">
            <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
          </div>
        ) : selectedApplicant ? (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-heading font-bold text-base-content">
                  {selectedApplicant.job?.title || selectedApplicant.jobTitle || "Unknown Job"}
                </h3>
                <p className="text-base-content/70 mt-1">
                  {selectedApplicant.job?.company?.name || selectedApplicant.companyName || "Unknown Company"}
                </p>
              </div>
              <select
                value={selectedApplicant.status}
                onChange={e => updateApplicantStatus(selectedApplicant.id, e.target.value)}
                disabled={updatingStatus === selectedApplicant.id}
                className="select select-bordered w-40"
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label"><span className="label-text text-base-content/60">Candidate</span></label>
                <p className="text-base-content font-medium">{selectedApplicant.seeker?.name || selectedApplicant.fullName}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Email</span></label>
                <p className="text-base-content">{selectedApplicant.seeker?.email || selectedApplicant.email}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Phone</span></label>
                <p className="text-base-content">{selectedApplicant.seeker?.phone || selectedApplicant.phone || "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Applied</span></label>
                <p className="text-base-content">{selectedApplicant.createdAt ? new Date(selectedApplicant.createdAt).toLocaleDateString() : "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Expected Salary</span></label>
                <p className="text-base-content">{selectedApplicant.expectedSalary ? `$${Number(selectedApplicant.expectedSalary).toLocaleString()} / yr` : "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Portfolio</span></label>
                {selectedApplicant.portfolio ? (
                  <a href={selectedApplicant.portfolio} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {selectedApplicant.portfolio}
                  </a>
                ) : "-"}
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Headline</span></label>
                <p className="text-base-content">{selectedApplicant.seeker?.headline || "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Location</span></label>
                <p className="text-base-content">{selectedApplicant.seeker?.location || "-"}</p>
              </div>
            </div>

            {selectedApplicant.seeker?.skills && selectedApplicant.seeker.skills.length > 0 && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">Skills</span></label>
                <div className="flex flex-wrap gap-2">
                  {selectedApplicant.seeker.skills.map((skill, idx) => (
                    <Badge key={idx} className="badge-ghost badge-sm">{skill}</Badge>
                  ))}
                </div>
              </div>
            )}

            {selectedApplicant.coverLetter && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">Cover Letter</span></label>
                <p className="text-base-content whitespace-pre-wrap bg-base-200 p-4 rounded-lg">{selectedApplicant.coverLetter}</p>
              </div>
            )}

            {selectedApplicant.cvImage && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">CV / Resume</span></label>
                <div className="flex items-center gap-4">
                  <img
                    src={selectedApplicant.cvImage}
                    alt="Candidate CV"
                    className="w-40 h-40 object-cover rounded-lg border border-base-300 shadow-sm"
                  />
                  <a
                    href={selectedApplicant.cvImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    View Full Size
                  </a>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4 border-t border-base-300">
              <Button variant="outline" onClick={() => { setModalOpen(false); setSelectedApplicant(null); }}>
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}