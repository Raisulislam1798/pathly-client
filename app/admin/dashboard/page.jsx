"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { useModal, ConfirmModal } from "@/components/ui/Modal";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard, SkeletonTableRow } from "@/components/ui/Skeletons";

const icons = {
  users: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
  briefcase: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  checkCircle: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  "file-text": <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  creditCard: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>,
  dollar: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>,
  clock: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
};

const statusConfig = {
  pending: { label: "Pending", badge: "badge-warning", color: "warning" },
  approved: { label: "Approved", badge: "badge-success", color: "success" },
  rejected: { label: "Rejected", badge: "badge-error", color: "error" },
  closed: { label: "Closed", badge: "badge-neutral", color: "neutral" },
};

function AdminDashboardContent() {
  const { data: session } = useSession();
  const { openModal } = useModal();
  const name = session?.user?.name || "Admin";
  const [stats, setStats] = useState(null);
  const [pendingJobs, setPendingJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [approving, setApproving] = useState(null);
  const [rejecting, setRejecting] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, jobsRes] = await Promise.all([
          apiFetch("/admin/stats"),
          apiFetch("/admin/jobs?status=pending&limit=5")
        ]);
        setStats(statsRes);
        setPendingJobs(jobsRes.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const getStatusBadge = (status) => {
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const handleApprove = async (jobId) => {
    setApproving(jobId);
    try {
      await apiFetch(`/admin/jobs/${jobId}`, { method: "PATCH", body: { action: "approve" } });
      setPendingJobs(prev => prev.filter(j => j._id !== jobId));
      if (stats) setStats(prev => ({ ...prev, pendingJobs: prev.pendingJobs - 1, approvedJobs: prev.approvedJobs + 1 }));
    } catch (err) {
      alert(err.message);
    } finally {
      setApproving(null);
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
          setRejecting(jobId);
          try {
            await apiFetch(`/admin/jobs/${jobId}`, { method: "PATCH", body: { action: "reject", reason } });
            setPendingJobs(prev => prev.filter(j => j._id !== jobId));
            if (stats) setStats(prev => ({ ...prev, pendingJobs: prev.pendingJobs - 1 }));
          } catch (err) {
            alert(err.message);
          } finally {
            setRejecting(null);
          }
        },
        variant: "error"
      },
      confirmLabel: "Reject Job",
    });
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Welcome back, {name.split(" ")[0]}</h1>
          <p className="text-base-content/60 mt-1">Platform overview and quick actions</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map(i => <SkeletonStatCard key={i} />)}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card card-primary">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-lg">Pending Jobs (Quick Actions)</h3>
                <Link href="/admin/jobs" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map(i => <SkeletonTableRow key={i} cols={3} />)}
              </div>
            </div>
          </div>
          <div className="card card-primary">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-lg">Recent User Registrations</h3>
                <Link href="/admin/users" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map(i => <SkeletonTableRow key={i} cols={3} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>Failed to load dashboard: {error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Welcome back, {name.split(" ")[0]}</h1>
        <p className="text-base-content/60 mt-1">Platform overview and quick actions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard title="Total Users" value={stats?.totalUsers || 0} icon={icons.users} color="primary" />
        <StatCard title="Pending Jobs" value={stats?.pendingJobs || 0} icon={icons.clock} color="warning" />
        <StatCard title="Approved Jobs" value={stats?.approvedJobs || 0} icon={icons.checkCircle} color="success" />
        <StatCard title="Total Applications" value={stats?.totalApplications || 0} icon={icons["file-text"]} color="info" />
        <StatCard title="Active Subscriptions" value={stats?.activeSubscriptions || 0} icon={icons.creditCard} color="primary" />
        <StatCard title="Total Revenue" value={`$${(stats?.totalRevenue || 0).toLocaleString()}`} icon={icons.dollar} color="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card card-primary">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg">Pending Jobs (Quick Actions)</h3>
              <Link href="/admin/jobs" className="text-sm text-primary hover:underline">View All</Link>
            </div>
            <div className="space-y-3">
              {pendingJobs.length > 0 ? (
                pendingJobs.map(job => (
                  <div key={job._id} className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                    <div>
                      <p className="font-medium text-base-content">{job.title}</p>
                      <p className="text-sm text-base-content/60">{job.company?.name} · {new Date(job.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleApprove(job._id)}
                        disabled={approving === job._id}
                      >
                        {approving === job._id ? "Approving..." : "Approve"}
                      </button>
                      <button
                        className="btn btn-error btn-sm"
                        onClick={() => handleReject(job._id, job.title)}
                        disabled={rejecting === job._id}
                      >
                        {rejecting === job._id ? "Rejecting..." : "Reject"}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-base-content/50 text-center py-4">No pending jobs</p>
              )}
            </div>
          </div>
        </div>

        <div className="card card-primary">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg">Recent User Registrations</h3>
              <Link href="/admin/users" className="text-sm text-primary hover:underline">View All</Link>
            </div>
            <div className="space-y-3">
              <p className="text-base-content/50 text-center py-4">User list loaded in Manage Users</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/admin/jobs" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
              Manage Jobs
            </Link>
            <Link href="/admin/users" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
              Manage Users
            </Link>
            <Link href="/admin/payments" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>
              Payments
            </Link>
            <Link href="/jobs" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              View Public Site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return <AdminDashboardContent />;
}
