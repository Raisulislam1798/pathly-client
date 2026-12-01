"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard } from "@/components/ui/Skeletons";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

const PLANS = {
  free: { name: "Free", price: 0, recruiterLimit: 2, seekerLimit: 3, features: ["3 applications/month", "Basic profile", "Standard job visibility", "Email support"] },
  basic: { name: "Basic", price: 9, recruiterLimit: 5, seekerLimit: 6, features: ["6 applications/month", "Advanced profile", "Enhanced job visibility", "Priority email support", "Application tracking"] },
  pro: { name: "Pro", price: 19, recruiterLimit: 10, seekerLimit: 12, features: ["12 applications/month", "Advanced profile + portfolio", "Premium job visibility", "Priority support (email + chat)", "Application tracking + insights", "Salary insights", "Interview preparation"] },
  ultra: { name: "Ultra Pro", price: 39, recruiterLimit: 20, seekerLimit: 24, features: ["24 applications/month", "Full profile suite", "Maximum job visibility + featured", "24/7 dedicated support", "Advanced analytics + custom reports", "Salary insights + negotiation", "Interview coaching", "Career coaching (monthly)", "API access"] },
};

const planOrder = ["free", "basic", "pro", "ultra"];

function formatPrice(price, currency) {
  const USD_TO_BDT = 120;
  if (currency === "BDT") {
    return `৳${(price * USD_TO_BDT).toLocaleString()}`;
  }
  return `$${price}`;
}

export default function BillingPage() {
  const { data: session, refresh } = useSession();
  const user = session?.user;
  const [usage, setUsage] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currency, setCurrency] = useState("USD");
  const [error, setError] = useState(null);

  const currentPlan = user?.plan || "free";
  const planData = PLANS[currentPlan];
  const currentPlanIndex = planOrder.indexOf(currentPlan);
  const isUpgrade = planData.price > 0;
  const planExpiresAt = user?.planExpiresAt ? new Date(user.planExpiresAt) : null;
  const isPlanActive = planExpiresAt && planExpiresAt > new Date();

  // Refresh session on payment success return
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("session_id") || params.get("mock") === "1") {
      refresh();
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [refresh]);

  useEffect(() => {
    async function fetchData() {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const [usageRes, paymentsRes] = await Promise.all([
          api.get("/my-subscription"),
          api.get("/my-payments"),
        ]);
        setUsage(usageRes.usage);
        setPayments(paymentsRes.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  const usageUsed = usage?.used ?? 0;
  const usageLimit = usage?.limit ?? (currentPlan === "free" ? 3 : planData?.seekerLimit ?? 0);
  const usagePercent = usageLimit === 0 ? 0 : Math.min(100, Math.round((usageUsed / usageLimit) * 100));
  const resetsAt = usage?.resetsAt ? new Date(usage.resetsAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "December 1, 2026";

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Billing & Subscription</h1>
          <p className="text-base-content/60 mt-1">Manage your plan and billing</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <SkeletonStatCard />
          <SkeletonStatCard />
          <SkeletonStatCard />
          <SkeletonStatCard />
        </div>
      </div>
    );
  }

  const handleUpgrade = async (targetPlan) => {
    try {
      const data = await api.post("/create-checkout-session", { plan: targetPlan, currency });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      alert(err.message || "Failed to create checkout session");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Billing & Subscription</h1>
        <p className="text-base-content/60 mt-1">Manage your plan and billing</p>
      </div>

      {/* Currency Toggle */}
      <div className="flex justify-end">
        <div className="btn-group bg-base-200 rounded-lg p-1" role="radiogroup">
          <label className="btn btn-sm">
            <input
              type="radio"
              name="currency"
              value="USD"
              checked={currency === "USD"}
              onChange={() => setCurrency("USD")}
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
              aria-label="BDT"
            />
            BDT (৳)
          </label>
        </div>
      </div>

      {/* Current Plan & Usage */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Current Plan"
          value={planData.name}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>}
          color={isPlanActive && isUpgrade ? "success" : "neutral"}
        />
        <StatCard
          title="Monthly Limit"
          value={`${usageUsed} / ${usageLimit === 0 ? "∞" : usageLimit}`}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>}
          color="primary"
        />
        <StatCard
          title="Usage"
          value={`${usagePercent}%`}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>}
          color={usagePercent >= 80 ? "warning" : usagePercent >= 100 ? "error" : "success"}
        />
        <StatCard
          title="Resets On"
          value={resetsAt}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>}
          color="info"
        />
      </div>

      {/* Usage Progress */}
      <Card>
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg">Monthly Applications Usage</h3>
            <span className="text-sm text-base-content/60">Resets on {resetsAt}</span>
          </div>
          <div className="h-4 bg-base-300 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full rounded-full transition-all ${
                usagePercent >= 100 ? "bg-error" : usagePercent >= 80 ? "bg-warning" : "bg-primary"
              }`}
              style={{ width: `${usagePercent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-base-content/60">Used: {usageUsed} of {usageLimit === 0 ? "∞" : usageLimit}</span>
            <span className="font-medium">{usagePercent}%</span>
          </div>
        </div>
      </Card>

      {/* Plan Comparison */}
      <Card>
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-6">Available Plans</h3>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Feature</th>
                  {planOrder.map(planKey => (
                    <th key={planKey} className={`text-center ${currentPlan === planKey ? "bg-primary/10" : ""}`}>
                      <div className={`font-heading font-bold ${currentPlan === planKey ? "text-primary" : ""}`}>
                        {PLANS[planKey].name}
                      </div>
                      <div className={`text-sm ${currentPlan === planKey ? "text-primary" : "text-base-content/60"}`}>
                        {formatPrice(PLANS[planKey].price, currency)}/mo
                      </div>
                      {currentPlan === planKey && <span className="badge badge-primary badge-xs mt-1">Current</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">Applications/month</td>
                  {planOrder.map(planKey => (
                    <td key={planKey} className="text-center font-mono font-bold">{PLANS[planKey].seekerLimit}</td>
                  ))}
                </tr>
                <tr>
                  <td className="font-medium">Job posts/month (if recruiter)</td>
                  {planOrder.map(planKey => (
                    <td key={planKey} className="text-center font-mono font-bold">{PLANS[planKey].recruiterLimit}</td>
                  ))}
                </tr>
                {PLANS.free.features.map((_, idx) => (
                  <tr key={idx}>
                    <td>{PLANS.free.features[idx] || PLANS.basic.features[idx] || PLANS.pro.features[idx] || PLANS.ultra.features[idx]}</td>
                    {planOrder.map(planKey => {
                      const features = PLANS[planKey].features;
                      const hasFeature = features[idx] !== undefined;
                      return (
                        <td key={planKey} className="text-center">
                          {hasFeature ? (
                            <svg className="w-5 h-5 mx-auto text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                          ) : (
                            <svg className="w-5 h-5 mx-auto text-base-content/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Upgrade/Downgrade Actions */}
      <Card>
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Change Plan</h3>
          <div className="grid gap-4 md:grid-cols-4">
            {planOrder.map(planKey => {
              const plan = PLANS[planKey];
              const isCurrent = currentPlan === planKey && isPlanActive;
              const isHigher = planOrder.indexOf(planKey) > currentPlanIndex;
              const isLower = planOrder.indexOf(planKey) < currentPlanIndex;

              return (
                <div
                  key={planKey}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isCurrent
                      ? "border-primary bg-primary/5"
                      : "border-base-300 hover:border-primary/50"
                  }`}
                >
                  <div className="text-center mb-3">
                    <div className="font-heading font-bold text-xl">{plan.name}</div>
                    <div className="text-sm text-base-content/60">{formatPrice(plan.price, currency)}/month</div>
                    {isCurrent && <span className="badge badge-primary badge-sm mt-1">Current Plan</span>}
                    {!isPlanActive && currentPlan === planKey && <span className="badge badge-warning badge-sm mt-1">Expired</span>}
                  </div>
                  <ul className="space-y-2 mb-4 text-sm">
                    {plan.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-base-content/70">
                        <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                        {feature}
                      </li>
                    ))}
                    {plan.features.length > 3 && (
                      <li className="text-center text-base-content/50">+{plan.features.length - 3} more features</li>
                    )}
                  </ul>
                  {isCurrent ? (
                    <button
                      className="btn btn-outline btn-primary w-full"
                      onClick={() => window.location.href = "/pricing?role=seeker"}
                    >
                      Manage Billing
                    </button>
                  ) : isHigher ? (
                    <button
                      className="btn btn-primary w-full"
                      onClick={() => handleUpgrade(planKey)}
                    >
                      Upgrade
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline w-full"
                      onClick={() => handleUpgrade(planKey)}
                    >
                      Downgrade
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Payment History */}
      <Card className="min-w-0">
        <div className="card-body min-w-0">
          <h3 className="font-heading font-semibold text-lg mb-4">Payment History</h3>
          {payments.length === 0 ? (
            <EmptyState
              icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>}
              title="No payment history yet"
              description="Your invoices and payment receipts will appear here after your first subscription payment."
            />
          ) : (
            <div className="overflow-x-auto w-full">
              <table className="table w-full min-w-[600px]">
                <thead>
                  <tr>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm">Plan</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm">Amount</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm">Date</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm">Status</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm">Mode</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(payment => (
                    <tr key={payment.id}>
                      <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-medium text-base-content text-xs sm:text-sm whitespace-nowrap">{payment.plan?.toUpperCase() || payment.plan}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-base-content text-xs sm:text-sm whitespace-nowrap">{formatPrice(payment.amount, payment.currency || "USD")}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-base-content/60 text-xs sm:text-sm whitespace-nowrap">{payment.createdAt ? new Date(payment.createdAt).toLocaleDateString() : "-"}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap">
                        <Badge className={payment.status === "paid" ? "badge-success badge-sm" : "badge-error badge-sm"}>
                          {payment.status}
                        </Badge>
                      </td>
                      <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-base-content/60 capitalize text-xs sm:text-sm whitespace-nowrap">{payment.mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}