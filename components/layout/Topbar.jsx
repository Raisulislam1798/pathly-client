"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export function Topbar() {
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
    router.push("/");
  };

  return (
    <header className="topbar bg-base-200/80 backdrop-blur-sm border-b border-border sticky top-0 z-30 lg:z-20">
      <div className="flex items-center justify-between h-16 px-4 lg:px-8">
        <div className="flex items-center gap-4 flex-1 lg:hidden">
          <button className="btn btn-ghost btn-sm" aria-label="Open menu">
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
              <div className="absolute right-0 mt-2 w-48 bg-base-200 border border-border rounded-xl shadow-lg py-2 z-50">
                <div className="px-4 py-3 border-b border-border">
                  <p className="font-medium text-sm">{session?.user?.name}</p>
                  <p className="text-xs text-base-content/50 capitalize">{session?.user?.role}</p>
                </div>
                <Link href="/seeker/settings" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">Settings</Link>
                <Link href="/pricing" className="px-4 py-2 text-sm hover:bg-base-300/50 flex items-center gap-2">Billing</Link>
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