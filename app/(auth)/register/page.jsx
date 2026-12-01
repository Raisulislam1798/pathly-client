"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signUp, signIn, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ui/ToastProvider";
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

function RoleSelector({ value, onChange, error }) {
  const roles = [
    { value: "seeker", label: "I'm looking for a job", desc: "Find your dream role", icon: "briefcase" },
    { value: "recruiter", label: "I want to hire", desc: "Discover top talent", icon: "users" },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {roles.map((role) => (
        <button
          key={role.value}
          type="button"
          onClick={() => onChange(role.value)}
          className={`relative p-3 sm:p-4 rounded-xl text-left transition-all border-2 min-w-0 ${
            value === role.value
              ? "border-[#6366F1] bg-[#1E1E24]"
              : "border-white/10 bg-[#0E0E10] hover:border-[#6366F1]/30 hover:bg-white/5"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#6366F1]/10 flex items-center justify-center flex-shrink-0 text-[#6366F1]">
              {role.icon === "briefcase" && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              )}
              {role.icon === "users" && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              )}
            </div>
            <div className="min-w-0">
              <p className="font-medium text-white text-sm sm:text-base truncate">{role.label}</p>
              <p className="text-xs text-[#A1A1AA] truncate">{role.desc}</p>
            </div>
          </div>
          {value === role.value && (
            <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#6366F1] flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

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

  const next = searchParams.get("next");

  useEffect(() => {
    if (session) {
      const roleRedirects = {
        seeker: "/seeker/dashboard",
        recruiter: "/recruiter/dashboard",
        admin: "/admin/dashboard",
      };
      const defaultRedirect = roleRedirects[session.user.role?.toLowerCase()] || "/seeker/dashboard";
      const target = next && isValidNext(next, session.user.role) ? next : defaultRedirect;
      router.push(target);
      router.refresh();
    }
  }, [session, router, next]);

  const isValidNext = (nextPath, role) => {
    const validPaths = {
      seeker: ["/seeker/dashboard", "/seeker/", "/jobs", "/pricing", "/payment-success", "/checkout"],
      recruiter: ["/recruiter/dashboard", "/recruiter/", "/jobs", "/pricing", "/payment-success", "/checkout"],
      admin: ["/admin/dashboard", "/admin/"],
    };
    const allowed = validPaths[role?.toLowerCase()] || [];
    return allowed.some((path) => nextPath.startsWith(path));
  };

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
        // Sign in automatically after registration to establish session
        const signInResult = await signIn.email({
          email: formData.email,
          password: formData.password,
        });
        if (signInResult.error) {
          // If auto sign-in fails, redirect to login with next param
          const roleRedirects = {
            seeker: "/seeker/dashboard",
            recruiter: "/recruiter/dashboard",
            admin: "/admin/dashboard",
          };
          const defaultRedirect = roleRedirects[formData.role?.toLowerCase()] || "/seeker/dashboard";
          const target = next && isValidNext(next, formData.role?.toLowerCase()) ? next : defaultRedirect;
          router.push(`/login?next=${encodeURIComponent(target)}`);
          router.refresh();
        } else {
          // Redirect based on the role selected during registration
          const roleRedirects = {
            seeker: "/seeker/dashboard",
            recruiter: "/recruiter/dashboard",
            admin: "/admin/dashboard",
          };
          const defaultRedirect = roleRedirects[formData.role?.toLowerCase()] || "/seeker/dashboard";
          const target = next && isValidNext(next, formData.role?.toLowerCase()) ? next : defaultRedirect;
          router.push(target);
          router.refresh();
        }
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
    <div className="min-h-screen bg-[#0E0E10] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[90vw] sm:max-w-md min-w-0">
        <div className="bg-[#16161A] border border-white/10 rounded-2xl p-5 sm:p-8 shadow-2xl min-w-0">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 16C10 12.686 12.686 10 16 10C19.314 10 22 12.686 22 16" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 16C22 19.314 19.314 22 16 22C12.686 22 10 19.314 10 16" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 10V16" stroke="#F5B83D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="2" fill="#6366F1"/>
            </svg>
            <span className="font-heading font-bold text-xl text-white">Pathly</span>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-heading font-semibold text-white">Create your account</h1>
            <p className="text-[#A1A1AA] mt-2">Start your career journey today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {errors.form && (
              <div className="p-3 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] text-sm">
                {errors.form}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#A1A1AA]">I am a... <span className="text-[#EF4444]">*</span></label>
              <RoleSelector
                value={formData.role}
                onChange={(value) => setFormData({ ...formData, role: value })}
                error={errors.role}
              />
              {errors.role && <p className="text-[#EF4444] text-sm">{errors.role}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#A1A1AA]">Full Name <span className="text-[#EF4444]">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={cn("w-full bg-[#0E0E10] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all", errors.name && "border-[#EF4444]")}
                placeholder="John Doe"
                disabled={loading}
                autoComplete="name"
              />
              {errors.name && <p className="text-[#EF4444] text-sm">{errors.name}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#A1A1AA]">Email <span className="text-[#EF4444]">*</span></label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={cn("w-full bg-[#0E0E10] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all", errors.email && "border-[#EF4444]")}
                placeholder="you@example.com"
                disabled={loading}
                autoComplete="email"
              />
              {errors.email && <p className="text-[#EF4444] text-sm">{errors.email}</p>}
            </div>

            {formData.role === "recruiter" && (
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#A1A1AA]">Company Name <span className="text-[#EF4444]">*</span></label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className={cn("w-full bg-[#0E0E10] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all", errors.companyName && "border-[#EF4444]")}
                  placeholder="Acme Corporation"
                  disabled={loading}
                  autoComplete="organization"
                />
                {errors.companyName && <p className="text-[#EF4444] text-sm">{errors.companyName}</p>}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#A1A1AA]">Password <span className="text-[#EF4444]">*</span></label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={cn("w-full bg-[#0E0E10] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all pr-10", errors.password && "border-[#EF4444]")}
                  placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  disabled={loading}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
                            ? level <= 2 ? "bg-[#EF4444]" : level <= 3 ? "bg-[#F5B83D]" : level <= 4 ? "bg-[#3B82F6]" : "bg-[#22C55E]"
                            : "bg-white/10"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#71717A]">
                    {["Very weak", "Weak", "Fair", "Good", "Strong"][strength - 1] || "Very weak"}
                  </p>
                </div>
              )}
              {errors.password && <p className="text-[#EF4444] text-sm">{errors.password}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[#A1A1AA]">Confirm Password <span className="text-[#EF4444]">*</span></label>
              <input
                type={showPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={cn("w-full bg-[#0E0E10] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all", errors.confirmPassword && "border-[#EF4444]")}
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                disabled={loading}
                autoComplete="new-password"
              />
              {errors.confirmPassword && <p className="text-[#EF4444] text-sm">{errors.confirmPassword}</p>}
            </div>

            <button type="submit" className="w-full bg-[#6366F1] hover:bg-[#5558E6] text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" disabled={loading}>
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#16161A] text-[#71717A]">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button type="button" className="w-full bg-[#0E0E10] border border-white/10 text-white py-2.5 sm:py-3 rounded-lg hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base" disabled={loading}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button type="button" className="w-full bg-[#0E0E10] border border-white/10 text-white py-2.5 sm:py-3 rounded-lg hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base" disabled={loading}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-[#A1A1AA]">
              Already have an account?{" "}
              <Link href="/login" className="text-[#6366F1] hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}