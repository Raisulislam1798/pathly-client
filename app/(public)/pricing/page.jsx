"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { unstable_noStore } from "next/cache";

unstable_noStore();

const PLANS = {
  free: { name: "Free", price: 0, recruiterLimit: 2, seekerLimit: 3, features: ["2 job posts/month", "Basic analytics", "Email support", "Standard job visibility"] },
  basic: { name: "Basic", price: 9, recruiterLimit: 5, seekerLimit: 6, features: ["5 job posts/month", "Advanced analytics", "Priority email support", "Enhanced job visibility", "Applicant tracking"] },
  pro: { name: "Pro", price: 19, recruiterLimit: 10, seekerLimit: 12, features: ["10 job posts/month", "Advanced analytics + exports", "Priority support (email + chat)", "Premium job visibility", "Applicant tracking + filtering", "Team collaboration (3 seats)", "Custom company profile"] },
  ultra: { name: "Ultra Pro", price: 39, recruiterLimit: 20, seekerLimit: 24, features: ["20 job posts/month", "Full analytics suite + custom reports", "24/7 dedicated support", "Maximum job visibility + featured", "Advanced ATS features", "Team collaboration (10 seats)", "Custom branding", "API access", "White-label options"] },
};

const planOrder = ["free", "basic", "pro", "ultra"];

const USD_TO_BDT = 120;

function formatPrice(price, currency) {
  if (currency === "BDT") {
    return `৳${(price * USD_TO_BDT).toLocaleString()}`;
  }
  return `$${price}`;
}

export default function PricingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState(searchParams.get("role") || "seeker");
  const [currency, setCurrency] = useState("USD");
  const [loading, setLoading] = useState(false);

  const userRole = session?.user?.role;
  const userPlan = session?.user?.plan || "free";
  const userPlanExpiresAt = session?.user?.planExpiresAt;

  const isAuthenticated = !!session;
  const effectiveRole = isAuthenticated ? userRole : role;

  // Only unauthenticated guests can toggle between Job Seeker and Recruiter plans
  const showRoleToggle = !isAuthenticated;

  const isCurrentPlan = (planKey) => userPlan === planKey && userPlanExpiresAt && new Date(userPlanExpiresAt) > new Date();

  const handleChoosePlan = async (planKey) => {
    if (isCurrentPlan(planKey)) return;
    
    if (!session) {
      router.push(`/login?next=/checkout/${planKey}&role=${effectiveRole}`);
      return;
    }

    setLoading(true);
    try {
      const data = await api.post("/create-checkout-session", { plan: planKey, currency });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      alert(err.message || "Failed to create checkout session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-heading font-bold text-base-content">Simple, Transparent Pricing</h1>
        <p className="text-base-content/60 mt-2 max-w-2xl mx-auto">
          Choose the plan that fits your needs. All plans include a 30-day subscription. No auto-renewal.
        </p>
      </div>

      {/* Role Toggle - only shown to unauthenticated guests */}
      {showRoleToggle && (
        <div className="flex justify-center">
          <div className="btn-group bg-base-200 rounded-lg p-1" role="radiogroup">
            <label className="btn btn-sm">
              <input
                type="radio"
                name="role"
                value="seeker"
                checked={role === "seeker"}
                onChange={() => setRole("seeker")}
                className="sr-only"
                aria-label="Job Seeker"
              />
              Job Seeker
            </label>
            <label className="btn btn-sm">
              <input
                type="radio"
                name="role"
                value="recruiter"
                checked={role === "recruiter"}
                onChange={() => setRole("recruiter")}
                className="sr-only"
                aria-label="Recruiter"
              />
              Recruiter
            </label>
          </div>
        </div>
      )}

      {/* Currency Toggle */}
      <div className="flex justify-center">
        <div className="btn-group bg-base-200 rounded-lg p-1" role="radiogroup">
          <label className="btn btn-sm">
            <input
              type="radio"
              name="currency"
              value="USD"
              checked={currency === "USD"}
              onChange={() => setCurrency("USD")}
              className="sr-only"
              aria-label="USD"
            />
            USD
          </label>
          <label className="btn btn-sm">
            <input
              type="radio"
              name="currency"
              value="BDT"
              checked={currency === "BDT"}
              onChange={() => setCurrency("BDT")}
              className="sr-only"
              aria-label="BDT"
            />
            BDT (৳)
          </label>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {planOrder.filter(p => p !== "free").map((planKey) => {
          const plan = PLANS[planKey];
          const isPopular = planKey === "pro";
          const current = isCurrentPlan(planKey);
          const limit = effectiveRole === "recruiter" ? plan.recruiterLimit : plan.seekerLimit;
          const limitLabel = effectiveRole === "recruiter" ? "job posts/month" : "applications/month";

          return (
            <Card
              key={planKey}
              className={`relative flex flex-col ${isPopular ? "border-primary ring-2 ring-primary/20" : ""}`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="badge-primary">Most Popular</Badge>
                </div>
              )}
              {current && (
                <div className="absolute -top-3 right-3">
                  <Badge className="badge-success">Current Plan</Badge>
                </div>
              )}

              <div className="card-body flex flex-col">
                <div className="text-center mb-6">
                  <div className="font-heading font-bold text-2xl text-base-content">{plan.name}</div>
                  <div className="text-sm text-base-content/60 mt-1">{formatPrice(plan.price, currency)}/month</div>
                  <div className="text-xs text-base-content/50 mt-1">30-day subscription · No auto-renewal</div>
                </div>

                <div className="mb-6 p-4 bg-base-200 rounded-lg text-center">
                  <div className="font-mono font-bold text-3xl text-base-content">{limit}</div>
                  <div className="text-sm text-base-content/60">{limitLabel}</div>
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base-content/70">
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={current ? "outline" : isPopular ? "primary" : "secondary"}
                  disabled={current || loading}
                  onClick={() => handleChoosePlan(planKey)}
                >
                  {current ? "Current Plan" : "Choose Plan"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Free Plan Note */}
      <div className="card card-primary">
        <div className="card-body">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-base-200 flex items-center justify-center">
              <svg className="w-6 h-6 text-base-content/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-base-content">Free Plan</h3>
              <p className="text-base-content/60">
                {effectiveRole === "seeker" 
                  ? "3 applications/month, basic profile, standard job visibility"
                  : "2 job posts/month, basic analytics, email support"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}