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
  const currentUserId = session?.user?.id || session?.user?._id;

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [filters, setFilters] = useState({ status: "", search: "", sort: "appliedAt_desc" });
  const [selectedApp, setSelectedApp] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);

  // Reset state when user changes
  useEffect(() => {
    setApplications([]);
    setPagination(prev => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
  }, [currentUserId]);

  useEffect(() => {
    if (currentUserId) {
      fetchApplications();
    } else {
      setApplications([]);
      setLoading(false);
    }
  }, [pagination.page, filters, currentUserId]);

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
      const data = await api.get(`/seeker/applications?${params}`);
      setApplications(data.items || data.applications || data);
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
      const data = await api.get(`/seeker/applications/${id}`);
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

      <div className="card card-primary min-w-0">
        <div className="card-body min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
            <div className="flex-1 min-w-0 w-full sm:max-w-xs">
              <Input
                placeholder="Search applications..."
                value={filters.search}
                onChange={e => handleFilterChange("search", e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Select
                value={filters.status}
                onChange={e => handleFilterChange("status", e.target.value)}
                options={statusOptions}
                className="w-full sm:w-48 min-w-0"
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
                className="w-full sm:w-48 min-w-0"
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
              {/* Mobile Card Layout */}
              <div className="space-y-3 md:hidden">
                {applications.map(app => (
                  <div key={app.id} className="card card-primary hover:bg-base-200/50 cursor-pointer" onClick={() => fetchApplicationDetail(app.id)}>
                    <div className="card-body p-4">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-base-content truncate">{app.jobTitle || app.job?.title}</h4>
                          <p className="text-base-content/70 text-sm truncate mt-0.5">{app.companyName || app.company?.name || app.job?.company?.name}</p>
                        </div>
                        <Badge className={statusColors[app.status] || "badge-ghost"} flex-shrink-0>
                          {getStatusLabel(app.status)}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-base-content/60">
                        <span className="whitespace-nowrap">
                          <span className="font-medium text-base-content/50">Applied: </span>
                          {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : "-"}
                        </span>
                        <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); fetchApplicationDetail(app.id); }}>
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table Layout */}
              <div className="hidden md:block overflow-x-auto w-full min-w-0">
                <table className="table w-full min-w-[650px]">
                  <thead>
                    <tr>
                      <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm whitespace-nowrap">Job Title</th>
                      <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm whitespace-nowrap">Company</th>
                      <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm whitespace-nowrap">Applied</th>
                      <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm whitespace-nowrap">Status</th>
                      <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm whitespace-nowrap text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map(app => (
                      <tr key={app.id} className="hover:bg-base-200/50 cursor-pointer" onClick={() => fetchApplicationDetail(app.id)}>
                        <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-medium text-base-content text-xs sm:text-sm whitespace-nowrap">{app.jobTitle || app.job?.title}</td>
                        <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-base-content/70 text-xs sm:text-sm whitespace-nowrap">{app.companyName || app.company?.name || app.job?.company?.name}</td>
                        <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-base-content/60 text-xs sm:text-sm whitespace-nowrap">{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : "-"}</td>
                        <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap">
                          <Badge className={statusColors[app.status] || "badge-ghost"}>
                            {getStatusLabel(app.status)}
                          </Badge>
                        </td>
                        <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right whitespace-nowrap">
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
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-4 border-t border-base-300 min-w-0">
                  <p className="text-sm sm:text-base text-base-content/60 whitespace-nowrap">
                    Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                  </p>
                  <div className="flex gap-2 w-full sm:w-auto justify-center sm:justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === 1}
                      onClick={() => handlePageChange(pagination.page - 1)}
                      className="flex-1 sm:flex-initial"
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === pagination.totalPages}
                      onClick={() => handlePageChange(pagination.page + 1)}
                      className="flex-1 sm:flex-initial"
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