"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

const demoAccounts = [
  { email: "admin@pathly.com", password: "Admin@123", role: "Admin" },
  { email: "alex@techflow.com", password: "Recruiter@123", role: "Recruiter (Pro)" },
  { email: "julianne@example.com", password: "Seeker@123", role: "Seeker (Pro)" },
  { email: "emma@example.com", password: "Seeker@123", role: "Seeker (Free, 3/3 limit)" },
];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({ email: "", password: "" });

  const next = searchParams.get("next") || "/";

  useEffect(() => {
    if (session) {
      const roleRedirects = {
        seeker: "/seeker/dashboard",
        recruiter: "/recruiter/dashboard",
        admin: "/admin/dashboard",
      };
      router.push(roleRedirects[session.user.role] || next);
    }
  }, [session, router, next]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    if (!formData.email.trim()) {
      setErrors({ email: "Email is required" });
      setLoading(false);
      return;
    }
    if (!formData.password.trim()) {
      setErrors({ password: "Password is required" });
      setLoading(false);
      return;
    }

    try {
      const result = await signIn.email({ email: formData.email, password: formData.password });
      if (result.error) {
        setErrors({ form: result.error.message || "Invalid credentials" });
        toast({ message: result.error.message || "Invalid credentials", type: "error" });
      } else {
        toast({ message: "Welcome back!", type: "success" });
      }
    } catch (err) {
      setErrors({ form: "An error occurred. Please try again." });
      toast({ message: "An error occurred. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (account) => {
    setFormData({ email: account.email, password: account.password });
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-700 opacity-90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22none%22 fill-rule%3D%22evenodd%22%3E%3Cg fill%3D%22%23ffffff%22 fill-opacity%3D%220.03%22%3E%3Cpath d%3D%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4v-4h-2v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-xl">
            <div className="text-5xl font-heading font-bold mb-6">Pathly</div>
            <p className="text-xl mb-8 opacity-90">Find your path. Build your career.</p>
            <div className="space-y-4 text-lg opacity-80">
              <p>✨ 10,000+ jobs posted monthly</p>
              <p>🏢 5,000+ companies hiring</p>
              <p>👥 50,000+ careers launched</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-base-100">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/jobs" className="text-3xl font-heading font-bold text-primary">Pathly</Link>
            <h1 className="text-2xl font-heading font-semibold mt-4 text-base-content">Welcome back</h1>
            <p className="text-base-content/60 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.form && (
              <div className="alert alert-error">{errors.form}</div>
            )}

            <div>
              <label className="label">Email <span className="text-error">*</span></label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={cn("input input-bordered w-full", errors.email && "input-error")}
                placeholder="you@example.com"
                disabled={loading}
              />
              {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="label">Password <span className="text-error">*</span></label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={cn("input input-bordered w-full", errors.password && "input-error")}
                placeholder="••••••••"
                disabled={loading}
              />
              {errors.password && <p className="text-error text-sm mt-1">{errors.password}</p>}
            </div>

            {errors.form && <p className="text-error text-sm">{errors.form}</p>}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base-content/60">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-primary hover:underline font-medium">
                Register
              </Link>
            </p>
          </div>

          <div className="mt-8">
            <div className="divider">Demo Accounts</div>
            <div className="grid gap-2 mt-3">
              {demoAccounts.map((account, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => fillDemo(account)}
                  className="btn btn-outline btn-sm justify-start gap-2 text-left"
                >
                  <span className="badge badge-sm badge-primary">{account.role}</span>
                  <span className="text-sm font-mono">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}