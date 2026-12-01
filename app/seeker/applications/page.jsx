"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "pending", label: "Pending" },
  { value: "under_review", label: "Under Review" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
  { value: "withdrawn", label: "Withdrawn" },
];

const statusColors = {
  pending: "badge-warning",
  under_review: "badge-info",
  interview: "badge-primary",
  offer: "badge-success",
  rejected: "badge-error",
  withdrawn: "badge-ghost",
};

export default function ApplicationsPage() {
  const { data: session } = useSession();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [filters, setFilters] = useState({ status: "", search: "", sort: "appliedAt_desc" });
  const [selectedApp, setSelectedApp] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, [pagination.page, filters]);

  async function fetchApplications() {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.status && { status: filters.status }),
        ...(filters.search && { search: filters.search }),
        ...(filters.sort && { sort: filters.sort }),
      });
      const data = await api.get(`/api/seeker/applications?${params}`);
      setApplications(data.applications || data);
      setPagination(prev => ({ ...prev, total: data.total || 0, totalPages: data.totalPages || 0 }));
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchApplicationDetail(id) {
    setDetailLoading(true);
    try {
      const data = await api.get(`/api/seeker/applications/${id}`);
      setSelectedApp(data);
      setModalOpen(true);
    } catch (err) {
      console.error("Failed to fetch application detail:", err);
    } finally {
      setDetailLoading(false);
    }
  }

  function handleFilterChange(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }

  function handlePageChange(page) {
    setPagination(prev => ({ ...prev, page }));
  }

  function getStatusLabel(status) {
    return statusOptions.find(s => s.value === status)?.label || status;
  }

  if (loading && applications.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">My Applications</h1>
          <p className="text-base-content/60 mt-1">Track your job applications</p>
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
        <h1 className="text-3xl font-heading font-bold text-base-content">My Applications</h1>
        <p className="text-base-content/60 mt-1">Track your job applications ({pagination.total})</p>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 max-w-xs">
              <Input
                placeholder="Search applications..."
                value={filters.search}
                onChange={e => handleFilterChange("search", e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={filters.status}
                onChange={e => handleFilterChange("status", e.target.value)}
                options={statusOptions}
                className="w-48"
              />
              <Select
                value={filters.sort}
                onChange={e => handleFilterChange("sort", e.target.value)}
                options={[
                  { value: "appliedAt_desc", label: "Newest First" },
                  { value: "appliedAt_asc", label: "Oldest First" },
                  { value: "company_asc", label: "Company A-Z" },
                  { value: "title_asc", label: "Title A-Z" },
                ]}
                className="w-48"
              />
            </div>
          </div>

          {applications.length === 0 ? (
            <EmptyState
              icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>}
              title={filters.search || filters.status ? "No matching applications" : "No applications yet"}
              description={filters.search || filters.status ? "Try adjusting your filters" : "Apply to jobs to see your applications here."}
              action={{ label: "Browse Jobs", onClick: () => window.location.href = "/jobs" }}
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Company</th>
                      <th>Applied</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map(app => (
                      <tr key={app.id} className="hover:bg-base-200/50 cursor-pointer" onClick={() => fetchApplicationDetail(app.id)}>
                        <td className="font-medium text-base-content">{app.jobTitle || app.job?.title}</td>
                        <td className="text-base-content/70">{app.companyName || app.company?.name || app.job?.company?.name}</td>
                        <td className="text-base-content/60 whitespace-nowrap">{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : "-"}</td>
                        <td>
                          <Badge className={statusColors[app.status] || "badge-ghost"}>
                            {getStatusLabel(app.status)}
                          </Badge>
                        </td>
                        <td className="text-right">
                          <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); fetchApplicationDetail(app.id); }}>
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
        onClose={() => { setModalOpen(false); setSelectedApp(null); }}
        size="lg"
      >
        {detailLoading ? (
          <div className="flex justify-center py-12">
            <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
          </div>
        ) : selectedApp ? (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-heading font-bold text-base-content">{selectedApp.jobTitle || selectedApp.job?.title}</h3>
                <p className="text-base-content/70 mt-1">{selectedApp.companyName || selectedApp.company?.name || selectedApp.job?.company?.name}</p>
              </div>
              <Badge className={statusColors[selectedApp.status] || "badge-ghost"}>
                {getStatusLabel(selectedApp.status)}
              </Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label"><span className="label-text text-base-content/60">Applied</span></label>
                <p className="text-base-content">{selectedApp.appliedAt ? new Date(selectedApp.appliedAt).toLocaleDateString() : "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Location</span></label>
                <p className="text-base-content">{selectedApp.job?.location || selectedApp.location || "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Type</span></label>
                <p className="text-base-content">{selectedApp.job?.type || selectedApp.type || "-"}</p>
              </div>
              <div>
                <label className="label"><span className="label-text text-base-content/60">Salary Range</span></label>
                <p className="text-base-content">{selectedApp.job?.salaryMin && selectedApp.job?.salaryMax ? `$${selectedApp.job.salaryMin.toLocaleString()} - $${selectedApp.job.salaryMax.toLocaleString()}` : "-"}</p>
              </div>
            </div>

            {selectedApp.coverLetter && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">Cover Letter</span></label>
                <p className="text-base-content whitespace-pre-wrap bg-base-200 p-4 rounded-lg">{selectedApp.coverLetter}</p>
              </div>
            )}

            {selectedApp.resumeUrl && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">Resume</span></label>
                <a href={selectedApp.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                  View Resume
                </a>
              </div>
            )}

            {selectedApp.timeline && selectedApp.timeline.length > 0 && (
              <div>
                <label className="label"><span className="label-text text-base-content/60">Timeline</span></label>
                <div className="space-y-3">
                  {selectedApp.timeline.map((event, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-base-200 rounded-lg">
                      <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-primary" />
                      <div>
                        <p className="text-base-content font-medium">{event.status}</p>
                        <p className="text-xs text-base-content/50">{event.date ? new Date(event.date).toLocaleString() : ""}</p>
                        {event.note && <p className="text-sm text-base-content/70 mt-1">{event.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4 border-t border-base-300">
              <Button variant="outline" onClick={() => { setModalOpen(false); setSelectedApp(null); }}>
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}