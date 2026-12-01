"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export function Topbar({ mobileOpen, setMobileOpen }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const activities = [
    { message: "Your application for Senior Product Designer is now Under Review", time: "2 hours ago", type: "info" },
    { message: "New job posted: Full Stack Engineer at TechFlow Systems", time: "5 hours ago", type: "success" },
    { message: "Your profile was viewed by CloudScale AI", time: "1 day ago", type: "info" },
  ];

  const handleSignOut = async () => {
    const { signOut } = await import("@/lib/auth-client");
    await signOut();
    api.clearTokenCache();
    router.push("/");
    router.refresh();
  };

  const getDashboardHref = (role) => {
    const dashboards = {
      seeker: "/seeker/dashboard",
      recruiter: "/recruiter/dashboard",
      admin: "/admin/dashboard",
    };
    return dashboards[role] || "/seeker/dashboard";
  };

  const getDashboardLabel = (role) => {
    if (role === "admin") return "Admin Dashboard";
    if (role === "recruiter") return "Recruiter Dashboard";
    return "Dashboard";
  };

  return (
    <header className="topbar bg-base-200/80 backdrop-blur-sm border-b border-border sticky top-0 z-30 lg:z-20">
      <div className="flex items-center justify-between h-16 px-4 lg:px-8">
        <div className="flex items-center gap-4 flex-1 lg:hidden">
          <button
            className="btn btn-ghost btn-sm"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <Link href="/" className="btn btn-ghost text-lg font-heading font-bold text-primary">Pathly</Link>
        </div>

        <div className="hidden lg:flex flex-1 max-w-xl mx-8">
          <form className="relative w-full" role="search">
            <label className="sr-only" htmlFor="search">Search jobs</label>
            <input
              id="search"
              type="search"
              placeholder="Search jobs, companies, skills..."
              className="input input-bordered w-full pl-10 pr-4 bg-base-300/50"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </form>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              className="btn btn-ghost btn-circle relative"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              <span className="absolute top-1 right-1 w-4 h-4 bg-error text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-base-200 border border-border rounded-xl shadow-lg py-2 z-50">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h4 className="font-semibold">Notifications</h4>
                  <button className="text-sm text-primary hover:underline" onClick={() => setNotificationsOpen(false)}>Mark all read</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {activities.map((a, i) => (
                    <button key={i} className="w-full px-4 py-3 text-left hover:bg-base-300/50 flex items-start gap-3" onClick={() => setNotificationsOpen(false)}>
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.type === "success" ? "bg-success" : a.type === "error" ? "bg-error" : "bg-info"}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-base-content">{a.message}</p>
                        <p className="text-xs text-base-content/50 mt-0.5">{a.time}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative ml-4">
            <button
              className="btn btn-ghost btn-circle gap-2"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-label="User menu"
              aria-expanded={userMenuOpen}
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                {session?.user?.name?.[0]?.toUpperCase() || "U"}
              </div>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-base-200 border border-border rounded-xl shadow-lg py-2 z-50">
                <div className="px-4 py-3 border-b border-border">
                  <p className="font-medium text-sm">{session?.user?.name}</p>
                  <p className="text-xs text-base-content/50 capitalize">{session?.user?.role}</p>
                </div>
                <Link
                  href={getDashboardHref(session?.user?.role)}
                  className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                  {getDashboardLabel(session?.user?.role)}
                </Link>
                {session?.user?.role === "seeker" && (
                  <>
                    <Link href="/seeker/saved-jobs" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                      Saved Jobs
                    </Link>
                    <Link href="/seeker/applications" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                      My Applications
                    </Link>
                  </>
                )}
                {session?.user?.role === "recruiter" && (
                  <>
                    <Link href="/recruiter/create-job" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                      Create Job Post
                    </Link>
                    <Link href="/recruiter/my-jobs" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                      My Jobs
                    </Link>
                    <Link href="/recruiter/applicants" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                      Applicants
                    </Link>
                  </>
                )}
                {session?.user?.role === "admin" && (
                  <>
                    <Link href="/admin/jobs" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                      Manage Jobs
                    </Link>
                    <Link href="/admin/users" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                      Manage Users
                    </Link>
                    <Link href="/admin/payments" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>
                      Payments
                    </Link>
                  </>
                )}
                <hr className="my-2 border-border" />
                <button
                  onClick={handleSignOut}
                  className="w-full px-4 py-2 text-sm text-error hover:bg-base-300/50 flex items-center gap-2"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}