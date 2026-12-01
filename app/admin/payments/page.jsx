"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonTableRow, SkeletonStatCard } from "@/components/ui/Skeletons";

const statusConfig = {
  paid: { label: "Paid", badge: "badge-success", color: "success" },
  pending: { label: "Pending", badge: "badge-warning", color: "warning" },
  failed: { label: "Failed", badge: "badge-error", color: "error" },
  mock: { label: "Mock", badge: "badge-info", color: "info" },
};

const modeConfig = {
  stripe: { label: "Stripe", badge: "badge-primary" },
  mock: { label: "Mock", badge: "badge-ghost" },
};

export default function AdminPaymentsPage() {
  const { data: session } = useSession();
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({ totalRevenue: 0, byPlan: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  useEffect(() => {
    async function fetchPayments() {
      setLoading(true);
      try {
        const res = await apiFetch(`/admin/payments?page=${pagination.page}&limit=20`);
        setPayments(res.items || []);
        setPagination({ page: res.page, pages: res.pages, total: res.total });
        setSummary(res.summary || { totalRevenue: 0, byPlan: [] });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPayments();
  }, [pagination.page]);

  const getStatusBadge = (status) => {
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const getModeBadge = (mode) => {
    const config = modeConfig[mode] || modeConfig.mock;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const formatCurrency = (amount, currency = "USD") => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Payments & Subscriptions</h1>
          <p className="text-base-content/60 mt-1">View all payments and revenue</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map(i => <SkeletonStatCard key={i} />)}
        </div>
        <div className="card card-primary">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Plan</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Mode</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map(i => <SkeletonTableRow key={i} cols={6} />)}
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
        <span>Failed to load payments: {error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Payments & Subscriptions</h1>
        <p className="text-base-content/60 mt-1">View all payments and revenue</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="card card-primary">
          <div className="card-body">
            <p className="text-sm text-base-content/60">Total Revenue</p>
            <p className="text-3xl font-heading font-bold text-success">${summary.totalRevenue.toLocaleString()}</p>
          </div>
        </div>
        {summary.byPlan.slice(0, 3).map((plan, i) => (
          <div key={i} className="card card-primary">
            <div className="card-body">
              <p className="text-sm text-base-content/60">{plan._id.charAt(0).toUpperCase() + plan._id.slice(1)} Plan</p>
              <p className="text-2xl font-heading font-bold text-base-content">${plan.revenue.toLocaleString()}</p>
              <p className="text-sm text-base-content/50">{plan.count} payments</p>
            </div>
          </div>
        ))}
      </div>

      {/* Payments Table */}
      <div className="card card-primary">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>User</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.map(payment => (
                  <tr key={payment._id} className="hover:bg-base-200/50">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                          {payment.user?.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p className="font-medium text-base-content">{payment.user?.name || "Unknown"}</p>
                          <p className="text-sm text-base-content/60">{payment.user?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-primary badge-sm">
                        {payment.plan?.charAt(0).toUpperCase() + payment.plan?.slice(1)}
                      </span>
                    </td>
                    <td>{formatCurrency(payment.amount, payment.currency)}</td>
                    <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                    <td>{getStatusBadge(payment.status)}</td>
                    <td>{getModeBadge(payment.mode)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <EmptyState
                      icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>}
                      title="No payments found"
                      description="Payments will appear here when users purchase plans"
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
              Showing {((pagination.page - 1) * 20) + 1} to {Math.min(pagination.page * 20, pagination.total)} of {pagination.total} payments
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
    </div>
  );
}