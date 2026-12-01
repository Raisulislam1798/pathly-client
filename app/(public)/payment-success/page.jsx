"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import Link from "next/link";
import { unstable_noStore } from "next/cache";

unstable_noStore();

const PLANS = {
  basic: { name: "Basic", price: 9 },
  pro: { name: "Pro", price: 19 },
  ultra: { name: "Ultra Pro", price: 39 },
};

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session } = useSession();

  const sessionId = searchParams.get("session_id");
  const mock = searchParams.get("mock");
  const planKey = searchParams.get("plan");
  const currency = searchParams.get("currency") || "USD";

  const [status, setStatus] = useState("verifying");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function verifyPayment() {
      if (!sessionId) {
        setStatus("error");
        setError("Missing session ID");
        return;
      }

      try {
        const data = await api.post("/payment-success", { sessionId });
        if (data.success) {
          setPlan(data.plan);
          setStatus("success");
          router.refresh();
        } else {
          setStatus("error");
          setError(data.message || "Payment verification failed");
        }
      } catch (err) {
        setStatus("error");
        setError(err.message || "Failed to verify payment");
      }
    }

    verifyPayment();
  }, [sessionId, router]);

  if (status === "verifying") {
    return (
      <div className="min-h-screen pt-20 py-12 bg-[#0E0E10] flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-[#16161A] border border-white/10 rounded-xl p-8 text-center">
            <svg className="animate-spin mx-auto h-12 w-12 text-[#6366F1]" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            <h3 className="text-xl font-heading font-bold mt-6 text-white">Verifying Payment</h3>
            <p className="text-[#A1A1AA] mt-2">Please wait while we confirm your payment...</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen pt-20 py-12 bg-[#0E0E10] flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-[#16161A] border border-white/10 rounded-xl p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-[#EF4444]/15 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m-2-2l2 2m-2-2l2-2"/></svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-white">Payment Verification Failed</h3>
            <p className="text-[#A1A1AA] mt-2">{error || "An unknown error occurred"}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/pricing" className="bg-[#16161A] border border-white/10 text-white px-6 py-3 rounded-xl font-medium hover:bg-white/5 transition-colors">Back to Pricing</Link>
              <button onClick={() => router.refresh()} className="bg-[#6366F1] hover:bg-[#5558E6] text-white px-6 py-3 rounded-xl font-medium">Retry</button>
            </div>
            <p className="text-xs text-[#71717A] mt-4">If you believe this is a mistake, please contact support.</p>
          </div>
        </div>
      </div>
    );
  }

  const planData = plan ? PLANS[plan] : null;
  const displayPrice = currency === "BDT" ? `৳${(planData?.price * 120).toFixed(2)}` : `$${planData?.price.toFixed(2)}`;

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#0E0E10]">
      {/* Public Navbar */}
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
              <div className="flex items-center gap-1 bg-[#16161A] border border-white/10 rounded-full px-2 py-1">
                <Link href="/jobs" className="px-4 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-all">Browse Jobs</Link>
                <Link href="/company" className="px-4 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-all">Company</Link>
                <Link href="/pricing" className="px-4 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-all">Pricing</Link>
              </div>
              <div className="flex items-center gap-3 ml-2">
                <Link href="/login" className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors">Sign in</Link>
                <Link href="/register" className="bg-[#6366F1] hover:bg-[#5558E6] text-white px-5 py-2 rounded-lg text-sm font-medium">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Confirmation Card */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="bg-[#16161A] border border-white/10 rounded-xl p-8 text-center">
            {/* Green Checkmark with Glow */}
            <div className="relative mx-auto mb-6">
              <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl animate-pulse" style={{ width: '80px', height: '80px', top: '-10px', left: '-10px' }} />
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center relative z-10">
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* PAYMENT CONFIRMED Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/30 text-sm font-medium mb-5">
              PAYMENT CONFIRMED
            </span>

            {/* Heading */}
            <h2 className="text-2xl font-heading font-bold text-white mb-2">Welcome to Pathly Pro</h2>
            
            {/* Subtitle */}
            <p className="text-[#A1A1AA] mb-1">Your payment of <strong className="text-white">{displayPrice}</strong> was received perfectly.</p>
            <p className="text-[#71717A] text-sm mb-6">Your subscription is now active. You can start using all Pro features immediately.</p>

            {/* Session ID Box */}
            <div className="bg-[#0E0E10] border border-white/10 rounded-xl p-4 mb-6 text-left">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#A1A1AA]">Session ID Verified</span>
                <span className="font-mono text-xs bg-[#16161A] border border-white/10 rounded px-3 py-1.5 text-white">
                  {sessionId?.slice(0, 12)}...{sessionId?.slice(-8)}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <Link 
              href={session?.user?.role === "recruiter" ? "/recruiter/dashboard" : "/seeker/dashboard"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white text-[#0E0E10] font-semibold text-base hover:bg-[#E5E5E5] transition-colors"
            >
              Go to Workspace Dashboard
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}