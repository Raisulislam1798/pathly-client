"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { useModal } from "@/components/ui/Modal";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonStatCard } from "@/components/ui/Skeletons";

const PLANS = {
  free: { name: "Free", price: 0, recruiterLimit: 2, seekerLimit: 3, features: ["2 job posts/month", "Basic analytics", "Email support", "Standard job visibility"] },
  basic: { name: "Basic", price: 9, recruiterLimit: 5, seekerLimit: 6, features: ["5 job posts/month", "Advanced analytics", "Priority email support", "Enhanced job visibility", "Applicant tracking"] },
  pro: { name: "Pro", price: 19, recruiterLimit: 10, seekerLimit: 12, features: ["10 job posts/month", "Advanced analytics + exports", "Priority support (email + chat)", "Premium job visibility", "Applicant tracking + filtering", "Team collaboration (3 seats)", "Custom company profile"] },
  ultra: { name: "Ultra Pro", price: 39, recruiterLimit: 20, seekerLimit: 24, features: ["20 job posts/month", "Full analytics suite + custom reports", "24/7 dedicated support", "Maximum job visibility + featured", "Advanced ATS features", "Team collaboration (10 seats)", "Custom branding", "API access", "White-label options"] },
};

const planOrder = ["free", "basic", "pro", "ultra"];

function BillingContent() {
  const { data: session } = useSession();
  const { openModal } = useModal();
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const currentPlan = session?.user?.plan || "free";
  const planData = PLANS[currentPlan];
  const currentPlanIndex = planOrder.indexOf(currentPlan);
  const isUpgrade = planData.price > 0;

  useEffect(() => {
    async function fetchUsage() {
      const token = session?.accessToken || session?.token;
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/recruiter/usage`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setUsage(data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsage();
  }, [session]);

  const usagePercent = usage ? Math.min(100, Math.round((usage.used / usage.limit) * 100)) : 0;
  const resetsAt = usage ? new Date(usage.resetsAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "December 1, 2026";

  const handleUpgrade = (targetPlan) => {
    openModal({
      title: `Upgrade to ${PLANS[targetPlan].name}`,
      children: (
        <div className="space-y-4">
          <p className="text-base-content/70">
            You&apos;re upgrading from <strong>{planData.name}</strong> to <strong>${PLANS[targetPlan].name}</strong>.
          </p>
          <div className="bg-base-200 rounded-lg p-4">
            <div className="flex justify-between">
              <span>Monthly price</span>
              <span className="font-bold">$${PLANS[targetPlan].price}/mo</span>
            </div>
            <div className="flex justify-between mt-2">
              <span>Job posts/month</span>
              <span className="font-bold">{PLANS[targetPlan].recruiterLimit}</span>
            </div>
          </div>
          <p className="text-sm text-base-content/50">
            Stripe Checkout will open in a new window. Your subscription will be updated immediately upon successful payment.
          </p>
        </div>
      ),
      action: {
        label: "Continue to Checkout",
        onClick: async () => {
          setPaymentProcessing(true);
          try {
            const token = session?.accessToken || session?.token;
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/billing/create-checkout`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ plan: targetPlan }),
            });

            const data = await res.json();
            if (data.url) {
              window.location.href = data.url;
            } else {
              throw new Error(data.error || "Failed to create checkout session");
            }
          } catch (err) {
            alert(err.message);
          } finally {
            setPaymentProcessing(false);
          }
        },
      },
    });
  };

  const handleManageBilling = () => {
    openModal({
      title: "Manage Billing",
      children: (
        <div className="space-y-4">
          <p className="text-base-content/70">
            You&apos;ll be redirected to the Stripe Customer Portal to manage your subscription, update payment methods, and view invoices.
          </p>
        </div>
      ),
      action: {
        label: "Open Customer Portal",
        onClick: async () => {
          setPaymentProcessing(true);
          try {
            const token = session?.accessToken || session?.token;
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/billing/customer-portal`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            });

            const data = await res.json();
            if (data.url) {
              window.location.href = data.url;
            } else {
              throw new Error(data.error || "Failed to open customer portal");
            }
          } catch (err) {
            alert(err.message);
          } finally {
            setPaymentProcessing(false);
          }
        },
      },
    });
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-base-content">Billing</h1>
          <p className="text-base-content/60 mt-1">Manage your recruiter plan and billing</p>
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Billing</h1>
        <p className="text-base-content/60 mt-1">Manage your recruiter plan and billing</p>
      </div>

      {/* Current Plan & Usage */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Current Plan"
          value={planData.name}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>}
          color={isUpgrade ? "success" : "neutral"}
        />
        <StatCard
          title="Monthly Limit"
          value={`${usage?.used ?? 0} / ${usage?.limit ?? 0}`}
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
      <div className="card card-primary">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg">Monthly Job Posts Usage</h3>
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
            <span className="text-base-content/60">Used: {usage?.used ?? 0} of {usage?.limit ?? 0}</span>
            <span className="font-medium">{usagePercent}%</span>
          </div>
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="card card-primary">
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
                        ${PLANS[planKey].price}/mo
                      </div>
                      {currentPlan === planKey && <span className="badge badge-primary badge-xs mt-1">Current</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">Job posts/month</td>
                  {planOrder.map(planKey => (
                    <td key={planKey} className="text-center font-mono font-bold">{PLANS[planKey].recruiterLimit}</td>
                  ))}
                </tr>
                <tr>
                  <td className="font-medium">Applications/month</td>
                  {planOrder.map(planKey => (
                    <td key={planKey} className="text-center font-mono font-bold">{PLANS[planKey].seekerLimit}</td>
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
      </div>

      {/* Upgrade/Downgrade Actions */}
      <div className="card card-primary">
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Change Plan</h3>
          <div className="grid gap-4 md:grid-cols-4">
            {planOrder.map(planKey => {
              const plan = PLANS[planKey];
              const isCurrent = currentPlan === planKey;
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
                    <div className="text-sm text-base-content/60">${plan.price}/month</div>
                    {isCurrent && <span className="badge badge-primary badge-sm mt-1">Current Plan</span>}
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
                      onClick={handleManageBilling}
                      disabled={paymentProcessing}
                    >
                      Manage Billing
                    </button>
                  ) : isHigher ? (
                    <button
                      className="btn btn-primary w-full"
                      onClick={() => handleUpgrade(planKey)}
                      disabled={paymentProcessing}
                    >
                      Upgrade
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline w-full"
                      onClick={() => handleUpgrade(planKey)}
                      disabled={paymentProcessing}
                    >
                      Downgrade
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Payment History Placeholder */}
      <div className="card card-primary">
        <div className="card-body">
          <h3 className="font-heading font-semibold text-lg mb-4">Payment History</h3>
          <EmptyState
            icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>}
            title="No payment history yet"
            description="Your invoices and payment receipts will appear here after your first subscription payment."
          />
        </div>
      </div>
    </div>
  );
}

export default function RecruiterBillingPage() {
  return <BillingContent />;
}