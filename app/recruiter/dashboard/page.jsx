"use client";

import { useSession } from "@/lib/auth-client";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard } from "@/components/ui/Skeletons";

const icons = {
  briefcase: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  users: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
  checkCircle: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  xCircle: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  plusCircle: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>,
};

export default function RecruiterDashboardPage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Recruiter";

  return (
    <div className="space-y-8 relative">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Welcome back, {name.split(" ")[0]}</h1>
        <p className="text-base-content/60 mt-1">Manage your job posts and applicants</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Job Posts" value="5" icon={icons.briefcase} color="primary" />
        <StatCard title="Total Applicants" value="23" icon={icons.users} color="info" />
        <StatCard title="Active Jobs" value="3" icon={icons.checkCircle} color="success" trend="+1" trendLabel="vs last month" />
        <StatCard title="Jobs Closed" value="2" icon={icons.xCircle} color="neutral" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="card card-primary">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-lg">Recent Applications</h3>
                <a href="/recruiter/applicants" className="text-sm text-primary hover:underline">View All</a>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                  <div>
                    <p className="font-medium text-base-content">John Smith</p>
                    <p className="text-sm text-base-content/60">Applied to: Senior Product Designer</p>
                  </div>
                  <span className="badge badge-info badge-sm">Applied</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                  <div>
                    <p className="font-medium text-base-content">Jane Doe</p>
                    <p className="text-sm text-base-content/60">Applied to: Full Stack Engineer</p>
                  </div>
                  <span className="badge badge-warning badge-sm">Reviewing</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-base-300/50 rounded-lg">
                  <div>
                    <p className="font-medium text-base-content">Bob Wilson</p>
                    <p className="text-sm text-base-content/60">Applied to: Data Analyst</p>
                  </div>
                  <span className="badge badge-success badge-sm">Offered</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card card-primary">
            <div className="card-body">
              <h3 className="font-heading font-semibold text-lg mb-4">Usage This Month</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-base-content/60">Job Posts</span>
                    <span className="font-medium text-base-content">2 / 10</span>
                  </div>
                  <div className="h-2 bg-base-300 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: "20%" }}></div>
                  </div>
                  <p className="text-xs text-base-content/50 mt-1">Resets on Dec 1</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-base-content/60">Pending Approval</span>
                    <span className="font-medium text-warning">1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card card-primary mt-6">
            <div className="card-body">
              <h3 className="font-heading font-semibold text-lg mb-4">Pending Jobs</h3>
              <div className="space-y-3">
                <div className="p-3 bg-base-300/50 rounded-lg">
                  <p className="font-medium text-base-content">Content Strategist</p>
                  <p className="text-sm text-base-content/60">Submitted 2 days ago</p>
                  <span className="badge badge-warning badge-xs mt-1 inline-block">Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="/recruiter/create-job" className="btn btn-primary fixed bottom-6 right-6 shadow-lg z-50 hidden lg:flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
        Create Job Post
      </a>
      <a href="/recruiter/create-job" className="btn btn-primary fixed bottom-6 left-1/2 -translate-x-1/2 shadow-lg z-50 lg:hidden">
        Create Job Post
      </a>
    </div>
  );
}