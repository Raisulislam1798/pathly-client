"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { useModal, ConfirmModal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonTableRow } from "@/components/ui/Skeletons";

const roleConfig = {
  seeker: { label: "Job Seeker", badge: "badge-info" },
  recruiter: { label: "Recruiter", badge: "badge-primary" },
  admin: { label: "Admin", badge: "badge-warning" },
};

const roleTabs = [
  { id: "all", label: "All" },
  { id: "seeker", label: "Job Seekers" },
  { id: "recruiter", label: "Recruiters" },
];

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const { openModal } = useModal();
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      try {
        const roleParam = activeTab === "all" ? "" : activeTab;
        const res = await apiFetch(`/admin/users?role=${roleParam}&search=${encodeURIComponent(search)}&page=${pagination.page}&limit=20`);
        setUsers(res.items || []);
        setPagination({ page: res.page, pages: res.pages, total: res.total });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [activeTab, search, pagination.page]);

  const getRoleBadge = (role) => {
    const config = roleConfig[role] || roleConfig.seeker;
    return <span className={`badge ${config.badge} badge-sm`}>{config.label}</span>;
  };

  const getPlanBadge = (plan) => {
    if (!plan || plan === "free") return <span className="badge badge-ghost badge-sm">Free</span>;
    const planColors = {
      basic: "badge-primary",
      pro: "badge-success",
      ultra: "badge-warning",
    };
    return <span className={`badge ${planColors[plan] || "badge-primary"} badge-sm`}>{plan.charAt(0).toUpperCase() + plan.slice(1)}</span>;
  };

  const handleBlockUnblock = (userId, userName, action) => {
    openModal({
      title: `${action === "block" ? "Block" : "Unblock"} User`,
      children: (
        <p className="text-base-content/70">
          Are you sure you want to {action} <strong>"{userName}"</strong>?
          {action === "block"
            ? "This will prevent them from accessing the platform and using any features."
            : "This will restore their access to the platform."}
        </p>
      ),
      action: {
        label: action === "block" ? "Block User" : "Unblock User",
        onClick: async () => {
          setActionLoading(userId);
          try {
            await apiFetch(`/admin/users/${userId}`, { method: "PATCH", body: { action } });
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: action === "block" ? "blocked" : "active" } : u));
          } catch (err) {
            alert(err.message);
          } finally {
            setActionLoading(null);
          }
        },
        variant: action === "block" ? "error" : "success"
      },
      confirmLabel: action === "block" ? "Block User" : "Unblock User",
    });
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Manage Users</h1>
          <p className="text-base-content/60 mt-1">View and manage platform users</p>
        </div>
        <div className="card card-primary">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Joined</th>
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
        <span>Failed to load users: {error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Manage Users</h1>
          <p className="text-base-content/60 mt-1">View and manage platform users</p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && setPagination(p => ({ ...p, page: 1 }))}
            className="input input-bordered w-full max-xs:w-48 max-sm:w-64"
          />
        </div>
      </div>

      {/* Role Tabs */}
      <div className="tabs tabs-bordered w-full">
        {roleTabs.map(tab => (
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

      {/* Users Table */}
      <div className="card card-primary">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th className="hidden md:table-cell">Plan</th>
                <th>Status</th>
                <th className="hidden md:table-cell">Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map(user => (
                  <tr key={user.id} className="hover:bg-base-200/50">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                          {user.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <p className="font-medium text-base-content">{user.name}</p>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td className="hidden md:table-cell">{getPlanBadge(user.plan)}</td>
                    <td>
                      <span className={`badge badge-sm ${user.status === "blocked" ? "badge-error" : "badge-success"}`}>
                        {user.status === "blocked" ? "Blocked" : "Active"}
                      </span>
                    </td>
                    <td className="hidden md:table-cell">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      {user.role !== "admin" && (
                        <div className="flex items-center gap-1">
                          {user.status === "blocked" ? (
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleBlockUnblock(user.id, user.name, "unblock")}
                              disabled={actionLoading === user.id}
                            >
                              {actionLoading === user.id ? "Unblocking..." : "Unblock"}
                            </button>
                          ) : (
                            <button
                              className="btn btn-error btn-sm"
                              onClick={() => handleBlockUnblock(user.id, user.name, "block")}
                              disabled={actionLoading === user.id}
                            >
                              {actionLoading === user.id ? "Blocking..." : "Block"}
                            </button>
                          )}
                        </div>
                      )}
                      {user.role === "admin" && (
                        <span className="badge badge-ghost badge-sm">Admin</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <EmptyState
                      icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>}
                      title="No users found"
                      description={search ? "Try adjusting your search or filters" : "No users match the current filter"}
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
              Showing {((pagination.page - 1) * 20) + 1} to {Math.min(pagination.page * 20, pagination.total)} of {pagination.total} users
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