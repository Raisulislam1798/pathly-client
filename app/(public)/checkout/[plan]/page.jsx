"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import Link from "next/link";
import { unstable_noStore } from "next/cache";

unstable_noStore();

const PLANS = {
  basic: { name: "Basic", price: 9, stripePriceId: "price_basic_monthly" },
  pro: { name: "Pro", price: 19, stripePriceId: "price_pro_monthly" },
  ultra: { name: "Ultra Pro", price: 39, stripePriceId: "price_ultra_monthly" },
};

const USD_TO_BDT = 120;

function formatPrice(price, currency) {
  if (currency === "BDT") {
    return `৳${(price * USD_TO_BDT).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${price.toFixed(2)}`;
}

function formatPriceCompact(price, currency) {
  if (currency === "BDT") {
    return `৳${(price * USD_TO_BDT).toLocaleString()}`;
  }
  return `$${price}`;
}

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const planKey = params.plan;
  const plan = PLANS[planKey];

  const [currency, setCurrency] = useState(searchParams.get("currency") || "USD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [saveInfo, setSaveInfo] = useState(false);

  if (!plan) {
    return (
      <div className="min-h-screen pt-20 py-12 bg-[#0E0E10] flex items-center justify-center">
        <div className="max-w-md w-full mx-4 text-center">
          <h1 className="text-3xl font-heading font-bold text-white">Invalid Plan</h1>
          <p className="text-[#A1A1AA] mt-2">The selected plan does not exist.</p>
          <Link href="/pricing" className="bg-[#6366F1] hover:bg-[#5558E6] text-white px-6 py-3 rounded-lg font-medium inline-block mt-6">Back to Pricing</Link>
        </div>
      </div>
    );
  }

  const handlePay = async (e) => {
    e.preventDefault();
    if (!session) {
      router.push(`/login?next=/checkout/${planKey}&currency=${currency}`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await api.post("/create-checkout-session", { plan: planKey, currency });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError(err.message || "Failed to create checkout session");
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "");
    const groups = digits.match(/.{1,4}/g) || [];
    return groups.join(" ");
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
    }
    return digits;
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#0E0E10]">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="bg-[#16161A] border border-white/10 rounded-lg p-2 text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors" onClick={() => router.back()}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
          </button>
          <Link href="/" className="flex items-center gap-2">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 16C10 12.686 12.686 10 16 10C19.314 10 22 12.686 22 16" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 16C22 19.314 19.314 22 16 22C12.686 22 10 19.314 10 16" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 10V16" stroke="#F5B83D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="2" fill="#6366F1"/>
            </svg>
            <span className="font-heading font-bold text-xl text-white">Pathly</span>
          </Link>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#6366F1]/15 text-[#6366F1] border border-[#6366F1]/30 text-xs font-medium">TEST MODE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column - Order Summary */}
          <div className="space-y-6">
            <div className="bg-[#16161A] border border-white/10 rounded-xl p-6">
              <h3 className="font-heading font-semibold text-white mb-6">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#0E0E10] border border-white/10 rounded-xl">
                  <div>
                    <div className="font-heading font-bold text-white">{plan.name} Plan</div>
                    <div className="text-sm text-[#71717A]">Billed monthly &middot; No auto-renewal</div>
                  </div>
                  <div className="text-right">
                    <div className="font-heading font-bold text-xl text-white">{formatPrice(plan.price, currency)}</div>
                    <div className="text-sm text-[#71717A]">per month</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="bg-[#16161A] border border-white/10 rounded-xl p-6">
              <label className="block text-xs font-medium text-[#71717A] uppercase tracking-wide mb-4">CHOOSE A CURRENCY</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { code: "USD", label: "USD", price: formatPriceCompact(plan.price, "USD"), flag: "🇺🇸" },
                  { code: "BDT", label: "BDT", price: formatPriceCompact(plan.price, "BDT"), flag: "🇧🇩" },
                ].map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => setCurrency(curr.code)}
                    className={`relative p-4 rounded-xl text-left transition-all border-2 ${
                      currency === curr.code
                        ? "border-white bg-[#0E0E10]"
                        : "border-white/10 hover:border-[#6366F1]/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{curr.flag}</span>
                      <span className="font-semibold text-white">{curr.label}</span>
                    </div>
                    <div className="font-heading font-bold text-xl text-white">{curr.price}</div>
                    {currency === curr.code && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#6366F1] flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div>
            <div className="bg-[#16161A] border border-white/10 rounded-xl p-6 sticky top-24">
              <h3 className="font-heading font-semibold text-white mb-6">Payment</h3>

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] text-sm">
                  {error}
                </div>
              )}

              {!session && (
                <div className="mb-6 p-4 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-sm">
                  Sign in to complete your purchase
                </div>
              )}

              {/* Express Checkout - Link */}
              <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 font-medium hover:bg-green-500/20 transition-all mb-6">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.27z"/></svg>
                <span>Pay with Link</span>
              </button>

              {/* OR Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-[#16161A] text-[#71717A]">OR</span>
                </div>
              </div>

              <form onSubmit={handlePay} className="space-y-5">
                {/* Contact Information */}
                <div>
                  <label className="block text-xs font-medium text-[#71717A] uppercase tracking-wide mb-3">Contact information</label>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="email" className="sr-only">Email</label>
                      <input
                        type="email"
                        id="email"
                        placeholder="email@example.com"
                        className="w-full bg-[#0E0E10] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all"
                        defaultValue={session?.user?.email || ""}
                        disabled={!!session?.user?.email}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-xs font-medium text-[#71717A] uppercase tracking-wide mb-3">Payment method</label>
                  <div className="bg-[#0E0E10] border border-white/10 rounded-xl p-4 space-y-4">
                    {/* Card Header */}
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white">Card</span>
                      <div className="flex items-center gap-2">
                        <svg className="w-8 h-5 text-[#71717A]" viewBox="0 0 60 38"><path fill="#006FCF" d="M0 0h60v38H0z"/><path fill="#FFF" d="M0 0h18v38H0z"/><circle fill="#006FCF" cx="18" cy="19" r="11"/></svg>
                        <svg className="w-8 h-5 text-[#71717A]" viewBox="0 0 60 38"><rect fill="#EB001B" width="60" height="38"/><path fill="#FFF" d="M3 6h14v26H3z"/><path fill="#EB001B" d="M7 10h6v18H7z"/><g fill="#FFF"><rect x="17" y="10" width="2" height="6"/><rect x="17" y="22" width="2" height="6"/></g></svg>
                        <svg className="w-8 h-5 text-[#71717A]" viewBox="0 0 60 38"><rect fill="#1A1F71" width="60" height="38"/><circle fill="#F6B800" cx="30" cy="19" r="13"/></svg>
                      </div>
                    </div>

                    {/* Card Number */}
                    <div>
                      <label htmlFor="cardNumber" className="sr-only">Card number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        placeholder="1234 1234 1234 1234"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        maxLength={19}
                        className="w-full bg-[#16161A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all font-mono text-base"
                      />
                    </div>

                    {/* Expiry and CVC */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="cardExpiry" className="sr-only">Expiry</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          placeholder="MM / YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          maxLength={5}
                          className="w-full bg-[#16161A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all font-mono text-base"
                        />
                      </div>
                      <div>
                        <label htmlFor="cardCvc" className="sr-only">CVC</label>
                        <input
                          type="text"
                          id="cardCvc"
                          placeholder="CVC"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                          maxLength={4}
                          className="w-full bg-[#16161A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all font-mono text-base"
                        />
                      </div>
                    </div>

                    {/* Cardholder Name */}
                    <div>
                      <label htmlFor="cardName" className="sr-only">Cardholder name</label>
                      <input
                        type="text"
                        id="cardName"
                        placeholder="Full name on card"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-[#16161A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#71717A] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all"
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <label htmlFor="country" className="sr-only">Country or region</label>
                      <select
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-[#16161A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all appearance-none"
                      >
                        <option value="Bangladesh">Bangladesh</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Germany">Germany</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Save Info Checkbox */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-[#0E0E10] text-[#6366F1] focus:ring-[#6366F1] focus:ring-2"
                  />
                  <span className="text-sm text-[#A1A1AA]">Save my information for faster checkout</span>
                </label>

                {/* Pay Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#6366F1] hover:bg-[#5558E6] text-white font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                      Processing...
                    </>
                  ) : (
                    `Pay ${formatPrice(plan.price, currency)}`
                  )}
                </button>
              </form>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#71717A]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
                <span>Powered by Stripe</span>
                <span>|</span>
                <Link href="#" className="hover:text-[#6366F1] transition-colors">Terms</Link>
                <span>|</span>
                <Link href="#" className="hover:text-[#6366F1] transition-colors">Privacy</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}