"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  const navLinks = [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/pricing", label: "Pricing" },
  ];

  const dashboardLinks = {
    seeker: [
      { href: "/seeker/dashboard", label: "Dashboard" },
      { href: "/seeker/saved-jobs", label: "Saved Jobs" },
      { href: "/seeker/applications", label: "My Applications" },
      { href: "/seeker/billing", label: "Billing" },
      { href: "/seeker/settings", label: "Settings" },
    ],
    recruiter: [
      { href: "/recruiter/dashboard", label: "Dashboard" },
      { href: "/recruiter/create-job", label: "Create Job Post" },
      { href: "/recruiter/my-jobs", label: "My Jobs" },
      { href: "/recruiter/applicants", label: "Applicants" },
      { href: "/recruiter/billing", label: "Billing" },
    ],
    admin: [
      { href: "/admin/dashboard", label: "Dashboard" },
      { href: "/admin/jobs", label: "Manage Jobs" },
      { href: "/admin/users", label: "Manage Users" },
      { href: "/admin/payments", label: "Payments" },
    ],
  };

  const isActive = (href) => pathname === href || (href !== "/jobs" && pathname.startsWith(href));

  return (
    <nav className="navbar bg-base-200/80 backdrop-blur-sm border-b border-border sticky top-0 z-40">
      <div className="navbar-start">
        <Link href="/jobs" className="btn btn-ghost text-xl font-heading font-bold text-primary">
          Pathly
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "btn btn-ghost rounded-lg",
                  isActive(link.href) && "btn-primary text-primary-content"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {session ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                {session.user.name?.[0]?.toUpperCase() || "U"}
              </div>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-3 w-52 p-2 shadow-lg">
              <li><Link href={dashboardLinks[session.user.role]?.[0]?.href || "/seeker/dashboard"} className="btn btn-ghost w-full justify-start">Dashboard</Link></li>
              <li><Link href="/pricing" className="btn btn-ghost w-full justify-start">Billing</Link></li>
              <li className="divider"></li>
              <li>
                <button onClick={handleSignOut} className="btn btn-ghost w-full justify-start text-error">Sign Out</button>
              </li>
            </ul>
          </div>
        ) : (
          <>
            <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
            <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}