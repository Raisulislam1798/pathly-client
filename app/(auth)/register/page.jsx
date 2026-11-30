"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signUp, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ui/ToastProvider";
import { RoleRadioCards } from "@/components/auth/RoleRadioCards";
import { cn } from "@/lib/utils";

const passwordStrength = (password) => {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  return strength;
};

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "seeker",
    companyName: "",
  });
  const [showPassword, setShowPassword] = useState(false);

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

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (formData.role === "recruiter" && !formData.companyName.trim()) newErrors.companyName = "Company name is required for recruiters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        companyName: formData.companyName || undefined,
      });

      if (result.error) {
        setErrors({ form: result.error.message || "Registration failed" });
        toast({ message: result.error.message || "Registration failed", type: "error" });
      } else {
        toast({ message: "Account created successfully!", type: "success" });
      }
    } catch (err) {
      setErrors({ form: "An error occurred. Please try again." });
      toast({ message: "An error occurred. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const strength = passwordStrength(formData.password);

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-700 opacity-90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22none%22 fill-rule%3D%22evenodd%22%3E%3Cg fill%3D%22%23ffffff%22 fill-opacity%3D%220.03%22%3E%3Cpath d%3D%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4v-4h-2v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4v-2h-4v4h-2v-2h4%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-xl">
            <div className="text-5xl font-heading font-bold mb-6">Pathly</div>
            <p className="text-xl mb-8 opacity-90">Find your path. Build your career.</p>
            <div className="space-y-3 text-lg opacity-80">
              <p>🎯 Personalized job matches</p>
              <p>📱 Easy one-click applications</p>
              <p>📊 Track your applications</p>
              <p>💼 Save favorite jobs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-base-100">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/jobs" className="text-3xl font-heading font-bold text-primary">Pathly</Link>
            <h1 className="text-2xl font-heading font-semibold mt-4 text-base-content">Create your account</h1>
            <p className="text-base-content/60 mt-2">Start your career journey today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.form && (
              <div className="alert alert-error">{errors.form}</div>
            )}

            <div>
              <label className="label">I am a... <span className="text-error">*</span></label>
              <RoleRadioCards
                value={formData.role}
                onChange={(value) => setFormData({ ...formData, role: value })}
                error={errors.role}
              />
            </div>

            <div>
              <label className="label">Full Name <span className="text-error">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={cn("input input-bordered w-full", errors.name && "input-error")}
                placeholder="John Doe"
                disabled={loading}
              />
              {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
            </div>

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

            {formData.role === "recruiter" && (
              <div>
                <label className="label">Company Name <span className="text-error">*</span></label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className={cn("input input-bordered w-full", errors.companyName && "input-error")}
                  placeholder="Acme Corporation"
                  disabled={loading}
                />
                {errors.companyName && <p className="text-error text-sm mt-1">{errors.companyName}</p>}
              </div>
            )}

            <div>
              <label className="label">Password <span className="text-error">*</span></label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={cn("input input-bordered w-full pr-10", errors.password && "input-error")}
                  placeholder="••••••••"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-primary"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                  )}
                </button>
              </div>
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1 h-2 mb-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={cn(
                          "flex-1 h-full rounded transition-colors",
                          level <= strength
                            ? level <= 2 ? "bg-error" : level <= 3 ? "bg-warning" : level <= 4 ? "bg-info" : "bg-success"
                            : "bg-base-300"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-base-content/50">
                    {["Very weak", "Weak", "Fair", "Good", "Strong"][strength - 1] || "Very weak"}
                  </p>
                </div>
              )}
              {errors.password && <p className="text-error text-sm mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="label">Confirm Password <span className="text-error">*</span></label>
              <input
                type={showPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={cn("input input-bordered w-full", errors.confirmPassword && "input-error")}
                placeholder="••••••••"
                disabled={loading}
              />
              {errors.confirmPassword && <p className="text-error text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            {errors.form && <p className="text-error text-sm">{errors.form}</p>}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}