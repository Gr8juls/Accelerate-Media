"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";

type RoleType = "brand" | "agency" | "fleet";

export default function LandingWaitlistForm() {
  const [role, setRole] = useState<RoleType>("brand");
  const [step, setStep] = useState<number>(1); // 1: Role, 2: Details, 3: Contact, 4: Done

  // Form Fields
  const [companyName, setCompanyName] = useState("");
  const [targetRoute, setTargetRoute] = useState("all");
  const [fleetSize, setFleetSize] = useState("15-50");
  const [phone, setPhone] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("kigali");
  const [earlyTester, setEarlyTester] = useState(true);

  // Submission state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleNext = () => {
    setErrorMsg("");
    if (step === 2) {
      if (!companyName.trim()) {
        setErrorMsg(role === "fleet" ? "Please enter your fleet or company name." : "Please enter your brand or company name.");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setErrorMsg("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !contactName.trim()) {
      setErrorMsg("Please provide your name and email address.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: contactName.trim(),
          contactName: contactName.trim(),
          companyName: companyName.trim() || (role === "fleet" ? "Fleet Operator" : "Brand Advertiser"),
          workEmail: email.trim().toLowerCase(),
          email: email.trim().toLowerCase(),
          phone: phone.trim() || "Not specified",
          industry: role === "fleet" ? "Bus Fleet Partner" : role === "agency" ? "Advertising Agency" : "Brand Advertiser",
          notes: `[Pre-Launch Waitlist] Role: ${role.toUpperCase()} | Route/FleetSize: ${role === "fleet" ? fleetSize : targetRoute} | City: ${city} | EarlyTester: ${earlyTester ? "YES" : "NO"}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed. Please try again.");

      setStep(4); // Show success state
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. You can also reach us via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="join" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#FF004F]/[0.05] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10 space-y-10">

        {/* Header — Rushcart Waitlist Copy */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] text-xs font-black uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join the Waitlist</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[0.95]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            You will hear before anyone else.
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            One notification the week screens go live on your routes. Priority scheduling, grandfathered founding partner rates, and zero spam.
          </p>
        </div>

        {/* The Interactive Form Card — Exact Rushcart Multi-Panel System */}
        <div className="p-8 sm:p-10 rounded-[26px] bg-[#0A0F1C] border border-white/[0.1] shadow-2xl shadow-black/80">

          {/* Progress Indicators (3 Bars) */}
          {step < 4 && (
            <div className="flex gap-2 mb-8" aria-hidden="true">
              <span className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? "bg-[#FF004F]" : "bg-white/10"}`} />
              <span className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? "bg-[#FF004F]" : "bg-white/10"}`} />
              <span className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${step >= 3 ? "bg-[#FF004F]" : "bg-white/10"}`} />
            </div>
          )}

          {/* STEP 1: Role Selector (1-Tap Experience) */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <span className="text-xs font-black text-[#FF004F] uppercase tracking-widest">Step 1 of 3</span>
                <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Which of these is you?
                </h3>
                <p className="text-slate-400 text-sm">Tap an option to start with zero typing.</p>
              </div>

              <div className="space-y-3 pt-2">
                {/* Option 1: Direct Advertiser */}
                <button
                  type="button"
                  onClick={() => {
                    setRole("brand");
                    setStep(2);
                  }}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    role === "brand"
                      ? "bg-[#FF004F]/10 border-[#FF004F]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-base font-bold text-white group-hover:text-[#FF004F] transition-colors">
                      A Brand / Direct Advertiser
                    </div>
                    <div className="text-xs text-slate-400">
                      I want to reserve launch ad slots, review media kits &amp; pilot rates
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 group-hover:border-[#FF004F] flex items-center justify-center shrink-0">
                    {role === "brand" && <div className="w-2.5 h-2.5 rounded-full bg-[#FF004F]" />}
                  </div>
                </button>

                {/* Option 2: Agency Planner */}
                <button
                  type="button"
                  onClick={() => {
                    setRole("agency");
                    setStep(2);
                  }}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    role === "agency"
                      ? "bg-[#FF004F]/10 border-[#FF004F]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-base font-bold text-white group-hover:text-[#FF004F] transition-colors">
                      An Advertising / Media Agency
                    </div>
                    <div className="text-xs text-slate-400">
                      I plan client campaigns, need agency rate cards &amp; telemetry specs
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 group-hover:border-[#FF004F] flex items-center justify-center shrink-0">
                    {role === "agency" && <div className="w-2.5 h-2.5 rounded-full bg-[#FF004F]" />}
                  </div>
                </button>

                {/* Option 3: Bus Fleet Operator */}
                <button
                  type="button"
                  onClick={() => {
                    setRole("fleet");
                    setStep(2);
                  }}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    role === "fleet"
                      ? "bg-[#FF004F]/10 border-[#FF004F]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-base font-bold text-white group-hover:text-[#FF004F] transition-colors">
                      A Bus Fleet Operator
                    </div>
                    <div className="text-xs text-slate-400">
                      I operate passenger buses in Kigali/provinces and want screens installed
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 group-hover:border-[#FF004F] flex items-center justify-center shrink-0">
                    {role === "fleet" && <div className="w-2.5 h-2.5 rounded-full bg-[#FF004F]" />}
                  </div>
                </button>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#FF004F]/30 transition-all cursor-pointer"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Contextual Details */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <span className="text-xs font-black text-[#FF004F] uppercase tracking-widest">Step 2 of 3</span>
                <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {role === "fleet" ? "Tell us about your fleet" : "What is your brand or agency called?"}
                </h3>
                <p className="text-slate-400 text-sm">
                  {role === "fleet"
                    ? "We install and service commercial displays on your passenger vehicles."
                    : "So we can customize your pre-launch media kit and route availability."}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label htmlFor="company-name" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    {role === "fleet" ? "Fleet / Company Name *" : "Company / Brand Name *"}
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={role === "fleet" ? "e.g. Volcano Express, KBS, Horizon" : "The name above your door or on your campaign"}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F] text-sm"
                    required
                  />
                </div>

                {role === "fleet" ? (
                  <div>
                    <label htmlFor="fleet-size" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Active Bus Count
                    </label>
                    <select
                      id="fleet-size"
                      value={fleetSize}
                      onChange={(e) => setFleetSize(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080C16] border border-white/10 text-white focus:outline-none focus:border-[#FF004F] text-sm"
                    >
                      <option value="5-15">5 – 15 Buses</option>
                      <option value="15-50">15 – 50 Buses</option>
                      <option value="50+">50+ Buses (Large Fleet Network)</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="target-route" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Primary Target Corridor
                    </label>
                    <select
                      id="target-route"
                      value={targetRoute}
                      onChange={(e) => setTargetRoute(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080C16] border border-white/10 text-white focus:outline-none focus:border-[#FF004F] text-sm"
                    >
                      <option value="all">All Phase 1 Kigali Routes (Highest Exposure)</option>
                      <option value="cbd-nyabugogo">Kigali CBD &lt;—&gt; Nyabugogo Hub</option>
                      <option value="airport-remera">Airport Road &lt;—&gt; Remera &amp; Kimironko</option>
                      <option value="kicukiro-cbd">Kicukiro Centre &lt;—&gt; Downtown</option>
                      <option value="intercity">Intercity / Provincial Corridors</option>
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="phone-number" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Direct Phone / WhatsApp
                  </label>
                  <input
                    id="phone-number"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0788 123 456"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F] text-sm"
                  />
                  <span className="text-[11px] text-slate-500 mt-1 block">Optional. Allows our commercial desk to WhatsApp you directly.</span>
                </div>
              </div>

              {errorMsg && <p className="text-xs font-bold text-[#FF004F]">{errorMsg}</p>}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
                >
                  &larr; Back
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#FF004F]/30 transition-all cursor-pointer"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Contact & Early Access */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <span className="text-xs font-black text-[#FF004F] uppercase tracking-widest">Step 3 of 3</span>
                <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Where should we reach you?
                </h3>
                <p className="text-slate-400 text-sm">We will email you the moment Phase 1 slots and rate cards open.</p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Your Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Jean-Paul Rubagumya"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F] text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="work-email" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Work Email Address *
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.rw"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F] text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="city-select" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Primary City / Location
                  </label>
                  <select
                    id="city-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080C16] border border-white/10 text-white focus:outline-none focus:border-[#FF004F] text-sm"
                  >
                    <option value="kigali">Kigali (Primary Launch Zone)</option>
                    <option value="musanze">Musanze</option>
                    <option value="rubavu">Rubavu</option>
                    <option value="huye">Huye</option>
                    <option value="muhanga">Muhanga</option>
                    <option value="nyagatare">Nyagatare</option>
                    <option value="outside_rw">Regional / Outside Rwanda</option>
                  </select>
                </div>

                {/* Rushcart Early Tester Checkbox */}
                <label className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:border-white/20 transition-all">
                  <input
                    type="checkbox"
                    checked={earlyTester}
                    onChange={(e) => setEarlyTester(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-[#FF004F]"
                  />
                  <div className="space-y-0.5">
                    <span className="block text-xs font-bold text-white">I want early pilot access</span>
                    <span className="block text-[11px] text-slate-400">
                      Include me in the hardware test runs before public broadcast goes live.
                    </span>
                  </div>
                </label>
              </div>

              {errorMsg && <p className="text-xs font-bold text-[#FF004F]">{errorMsg}</p>}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
                >
                  &larr; Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm tracking-wide shadow-lg shadow-[#FF004F]/40 transition-all cursor-pointer disabled:opacity-50"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Join the Waitlist</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success / Done State (Rushcart Style) */}
          {step === 4 && (
            <div className="text-center py-8 space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  You are on the founding list.
                </h3>
                <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                  We have saved your details. Our commercial desk will contact you the moment Phase 1 hardware testing and rate cards open for your corridors.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={`https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20just%20joined%20the%20waitlist%20for%20${encodeURIComponent(companyName || "my company")}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold transition-all"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Chat With Our Team on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
