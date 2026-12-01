"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const handleSignOut = async () => {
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

  const navLinks = [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/company", label: "Company" },
    { href: "/pricing", label: "Pricing" },
  ];

  const isActive = (href) => pathname === href || (href !== "/jobs" && pathname.startsWith(href));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0E10]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2" aria-label="Pathly Home">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 16C10 12.686 12.686 10 16 10C19.314 10 22 12.686 22 16" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 16C22 19.314 19.314 22 16 22C12.686 22 10 19.314 10 16" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 10V16" stroke="#F5B83D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="2" fill="#6366F1"/>
            </svg>
            <span className="font-heading font-bold text-xl text-white">Pathly</span>
          </Link>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-1 bg-[#16161A] border border-white/10 rounded-full px-5 py-2">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    isActive(link.href)
                      ? "text-white bg-white/5"
                      : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-2">
              {session ? (
                <>
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#16161A] border border-white/10 rounded-full">
                    <Link
                      href={getDashboardHref(session.user.role)}
                      className="text-sm font-medium text-[#6366F1] hover:text-white transition-colors"
                    >
                      Dashboard
                    </Link>
                    <span className="w-px h-5 bg-white/10 mx-1" />
                    <span className="text-sm font-medium text-white">
                      {session.user.name}
                    </span>
                    <span className="text-xs text-[#A1A1AA] capitalize ml-1">
                      {session.user.role}
                    </span>
                  </div>
                  <div className="dropdown dropdown-end">
                    <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                      <div className="w-8 h-8 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] font-medium ring-1 ring-[#6366F1]/20">
                        {session.user.name?.[0]?.toUpperCase() || "U"}
                      </div>
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-[#16161A] border border-white/10 rounded-xl z-50 mt-3 w-56 p-2 shadow-2xl">
                      <li>
                        <Link
                          href={getDashboardHref(session.user.role)}
                          className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                          Dashboard
                        </Link>
                      </li>
                      {session.user.role === "seeker" && (
                        <>
                          <li><Link href="/seeker/saved-jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg> Saved Jobs</Link></li>
                          <li><Link href="/seeker/applications" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> My Applications</Link></li>
                        </>
                      )}
                      {session.user.role === "recruiter" && (
                        <>
                          <li><Link href="/recruiter/create-job" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg> Create Job Post</Link></li>
                          <li><Link href="/recruiter/my-jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg> My Jobs</Link></li>
                          <li><Link href="/recruiter/applicants" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg> Applicants</Link></li>
                        </>
                      )}
                      {session.user.role === "admin" && (
                        <>
                          <li><Link href="/admin/jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg> Manage Jobs</Link></li>
                          <li><Link href="/admin/users" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg> Manage Users</Link></li>
                          <li><Link href="/admin/payments" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg> Payments</Link></li>
                        </>
                      )}
                      <li className="divider border-white/10"></li>
                      <li>
                        <button onClick={handleSignOut} className="btn btn-ghost w-full justify-start gap-2 text-[#EF4444] hover:bg-[#1E1E1E] rounded-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                          Sign Out
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors">Sign in</Link>
                  <Link href="/register" className="bg-[#6366F1] hover:bg-[#5558E6] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors">Get Started</Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            {session ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div className="w-8 h-8 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] font-medium ring-1 ring-[#6366F1]/20">
                    {session.user.name?.[0]?.toUpperCase() || "U"}
                  </div>
                </label>
                <ul tabIndex={0} className="menu menu-sm dropdown-content bg-[#16161A] border border-white/10 rounded-xl z-50 mt-3 w-56 p-2 shadow-2xl">
                  <li>
                    <Link
                      href={getDashboardHref(session.user.role)}
                      className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                      Dashboard
                    </Link>
                  </li>
                  {session.user.role === "seeker" && (
                    <>
                      <li><Link href="/seeker/saved-jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg> Saved Jobs</Link></li>
                      <li><Link href="/seeker/applications" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> My Applications</Link></li>
                    </>
                  )}
                  {session.user.role === "recruiter" && (
                    <>
                      <li><Link href="/recruiter/create-job" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg> Create Job Post</Link></li>
                      <li><Link href="/recruiter/my-jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg> My Jobs</Link></li>
                      <li><Link href="/recruiter/applicants" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg> Applicants</Link></li>
                    </>
                  )}
                  {session.user.role === "admin" && (
                    <>
                      <li><Link href="/admin/jobs" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg> Manage Jobs</Link></li>
                      <li><Link href="/admin/users" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg> Manage Users</Link></li>
                      <li><Link href="/admin/payments" className="btn btn-ghost w-full justify-start gap-2 text-white hover:bg-[#1E1E1E] rounded-lg"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg> Payments</Link></li>
                    </>
                  )}
                  <li className="divider border-white/10"></li>
                  <li>
                    <button onClick={handleSignOut} className="btn btn-ghost w-full justify-start gap-2 text-[#EF4444] hover:bg-[#1E1E1E] rounded-lg">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link href="/register" className="bg-[#6366F1] hover:bg-[#5558E6] text-white px-4 py-2 text-sm font-medium rounded-lg">Get Started</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}