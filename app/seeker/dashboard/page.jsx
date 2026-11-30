"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard } from "@/components/ui/Skeletons";

const icons = {
  bookmark: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>,
  "file-text": <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  users: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
  award: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m-4 0h8a2 2 0 002-2v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>,
  activity: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
};

export default function SeekerDashboardPage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Job Seeker";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Welcome back, {name.split(" ")[0]}</h1>
        <p className="text-base-content/60 mt-1">Here&apos;s what&apos;s happening with your job search</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Saved Jobs" value="12" icon={icons.bookmark} color="primary" />
        <StatCard title="Applications Submitted" value="8" icon={icons["file-text"]} color="info" />
        <StatCard title="Interviews Scheduled" value="3" icon={icons.users} color="warning" />
        <StatCard title="Offers Received" value="1" icon={icons.award} color="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="card card-primary">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-lg">Recent Activity</h3>
                <Link href="/seeker/activity" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-base-300/50 rounded-lg">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-info" />
                  <div>
                    <p className="text-base-content">Your application for <strong>Senior Product Designer</strong> is now <span className="text-warning">Under Review</span></p>
                    <p className="text-xs text-base-content/50">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-base-300/50 rounded-lg">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-success" />
                  <div>
                    <p className="text-base-content">New job posted: <strong>Full Stack Engineer</strong> at TechFlow Systems</p>
                    <p className="text-xs text-base-content/50">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-base-300/50 rounded-lg">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-info" />
                  <div>
                    <p className="text-base-content">Your profile was viewed by <strong>CloudScale AI</strong></p>
                    <p className="text-xs text-base-content/50">1 day ago</p>
                  </div>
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
                    <span className="text-base-content/60">Applications</span>
                    <span className="font-medium text-base-content">3 / 3</span>
                  </div>
                  <div className="h-2 bg-base-300 rounded-full overflow-hidden">
                    <div className="bg-error h-full rounded-full" style={{ width: "100%" }}></div>
                  </div>
                  <p className="text-xs text-base-content/50 mt-1">Limit reached — <Link href="/pricing" className="text-primary hover:underline">Upgrade</Link> to apply more</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-base-content/60">Saved Jobs</span>
                    <span className="font-medium text-base-content">12 / ∞</span>
                  </div>
                  <div className="h-2 bg-base-300 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: "40%" }}></div>
                  </div>
                </div>
                <p className="text-xs text-base-content/50">Resets on Dec 1</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/jobs" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              Browse Jobs
            </Link>
            <Link href="/seeker/saved-jobs" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
              Saved Jobs
            </Link>
            <Link href="/seeker/applications" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              My Applications
            </Link>
            <Link href="/seeker/settings" className="btn btn-outline btn-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}