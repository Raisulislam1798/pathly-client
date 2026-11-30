"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard } from "@/components/ui/Skeletons";

const icons = {
  users: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
  briefcase: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  checkCircle: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  "file-text": <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  creditCard: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>,
  dollar: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>,
  clock: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
};

export default function AdminDashboardPage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Admin";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Welcome back, {name.split(" ")[0]}</h1>
        <p className="text-base-content/60 mt-1">Platform overview and quick actions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard title="Total Users" value="12" icon={icons.users} color="primary" />
        <StatCard title="Pending Jobs" value="3" icon={icons.clock} color="warning" />
        <StatCard title="Approved Jobs" value="10" icon={icons.checkCircle} color="success" />
        <StatCard title="Total Applications" value="45" icon={icons["file-text"]} color="info" />
        <StatCard title="Active Subscriptions" value="6" icon={icons.creditCard} color="primary" />
        <StatCard title="Total Revenue" value="$1,247" icon={icons.dollar} color="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card card-primary">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg">Pending Jobs (Quick Actions)</h3>
              <a href="/admin/jobs" className="text-sm text-primary hover:underline">View All</a>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div>
                  <p className="font-medium text-base-content">Content Strategist</p>
                  <p className="text-sm text-base-content/60">TechFlow Systems · 2 days ago</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-success btn-sm">Approve</button>
                  <button className="btn btn-error btn-sm">Reject</button>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div>
                  <p className="font-medium text-base-content">Frontend Developer (React)</p>
                  <p className="text-sm text-base-content/60">FinGrid Solutions · 1 day ago</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-success btn-sm">Approve</button>
                  <button className="btn btn-error btn-sm">Reject</button>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div>
                  <p className="font-medium text-base-content">Data Engineer</p>
                  <p className="text-sm text-base-content/60">CloudScale AI · 3 hours ago</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-success btn-sm">Approve</button>
                  <button className="btn btn-error btn-sm">Reject</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card card-primary">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg">Recent User Registrations</h3>
              <a href="/admin/users" className="text-sm text-primary hover:underline">View All</a>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">J</div>
                  <div>
                    <p className="font-medium text-base-content">Julianne Moore</p>
                    <p className="text-xs text-base-content/50">julianne@example.com</p>
                  </div>
                </div>
                <span className="badge badge-success badge-sm">Seeker</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-info/20 flex items-center justify-center text-info font-medium">A</div>
                  <div>
                    <p className="font-medium text-base-content">Alex Morgan</p>
                    <p className="text-xs text-base-content/50">alex@techflow.com</p>
                  </div>
                </div>
                <span className="badge badge-primary badge-sm">Recruiter</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center text-warning font-medium">S</div>
                  <div>
                    <p className="font-medium text-base-content">Sara Khan</p>
                    <p className="text-xs text-base-content/50">sara@fingrid.com</p>
                  </div>
                </div>
                <span className="badge badge-primary badge-sm">Recruiter</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href="/admin/jobs" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
              Manage Jobs
            </a>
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