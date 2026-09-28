"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Loader2,
  Building2,
  User,
  Mail,
  Phone,
  Briefcase,
  Target,
  CalendarDays,
  DollarSign,
  MessageSquare,
  ShieldCheck,
  MessageCircle,
  Clock,
  Sparkles,
} from "lucide-react";

// ── Form field helpers ──────────────────────────────────────────────────────

const INDUSTRIES = [
  "SME / Small Business",
  "Corporate / Enterprise",
  "Banking & Financial Services",
  "Telecom",
  "FMCG / Consumer Goods",
  "Educational Institution",
  "NGO / Non-Profit",
  "Government / Public Sector",
  "Event / Entertainment",
  "Healthcare",
  "Technology",
  "Real Estate",
  "Other",
];

const CAMPAIGN_OBJECTIVES = [
  "Brand Awareness",
  "Product Launch",
  "Event Promotion",
  "Public Awareness Campaign",
  "Drive Store / App Traffic",
  "Lead Generation",
  "Customer Retention",
  "Seasonal Promotion",
  "Other",
];

const BUDGET_RANGES = [
  "Under RWF 500,000",
  "RWF 500,000 – 1,000,000",
  "RWF 1,000,000 – 2,500,000",
  "RWF 2,500,000 – 5,000,000",
  "RWF 5,000,000 – 10,000,000",
  "Above RWF 10,000,000",
  "Prefer to discuss",
];

// ── Field wrapper ───────────────────────────────────────────────────────────
function FieldLabel({
  icon: Icon,
  label,
  color = "text-[#FF004F]",
}: {
  icon: React.ElementType;
  label: string;
  color?: string;
}) {
  return (
    <label className="flex items-center gap-1.5 text-[11px] font-black text-slate-300 uppercase tracking-[0.15em]">
      <Icon className={`w-3.5 h-3.5 ${color} shrink-0`} />
      {label}
    </label>
  );
}

const INPUT =
  "w-full px-4 py-3 rounded-xl bg-[#06090F] border border-[#1E273D] text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/30 transition-all";
const SELECT =
  "w-full px-4 py-3 rounded-xl bg-[#06090F] border border-[#1E273D] text-white text-sm focus:outline-none focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/30 transition-all cursor-pointer appearance-none";

// ── Main component ──────────────────────────────────────────────────────────
export default function LandingInquiryForm() {
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    industry: "",
    service: "",       // campaign objective
    campaignStartDate: "",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const set = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Submission failed. Please try again.");

      setSuccess(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or reach out on WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setForm({
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      industry: "",
      service: "",
      campaignStartDate: "",
      budget: "",
      message: "",
    });
  };

  return (
    <section
      id="consultation-form"
      className="py-24 md:py-32 bg-[#080C17] relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#FF004F]/8 rounded-full blur-[160px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF004F]/4 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* ── Left column: pitch ────────────────────────────────────────── */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Request a Consultation
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-white leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Ready to Reach Thousands of Commuters?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mt-4">
                Tell us about your brand and campaign goals. Our team will come back to you
                within 24 hours with a tailored proposal for your advertising campaign.
              </p>
            </div>

            {/* Trust points */}
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#1E273D] space-y-5">
              {[
                {
                  icon: Clock,
                  color: "text-[#FF004F]",
                  title: "24-Hour Response",
                  body: "Every consultation request is reviewed by our commercial team. We respond with a tailored proposal within 24 business hours.",
                },
                {
                  icon: ShieldCheck,
                  color: "text-emerald-400",
                  title: "Client Confidentiality",
                  body: "Your campaign briefs, brand strategies, and budget information are handled under strict confidentiality.",
                },
              ].map(({ icon: Icon, color, title, body }) => (
                <div key={title} className="flex items-start gap-3 first:pb-5 first:border-b first:border-[#1E273D]">
                  <Icon className={`w-5 h-5 ${color} shrink-0 mt-0.5`} />
                  <div>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-0.5">
                      {title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp direct line */}
            <div className="p-5 rounded-2xl bg-emerald-500/8 border border-emerald-500/20 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black text-emerald-400 block">
                  Need an Immediate Response?
                </span>
                <span className="text-[11px] text-slate-300 block mt-0.5">
                  Reach us directly on WhatsApp — quick, easy, no waiting.
                </span>
              </div>
              <a
                href="https://wa.me/250796883398"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Now</span>
              </a>
            </div>
          </div>

          {/* ── Right column: form ────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            {success ? (
              /* Success state */
              <div className="rounded-2xl bg-[#0D1424] border border-emerald-500/30 p-10 sm:p-14 text-center space-y-6 shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Consultation Request Received!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{form.fullName}</strong>. Your
                    request from{" "}
                    <strong className="text-[#FF004F]">{form.companyName}</strong> has been
                    received and logged in our system.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#141A2A] border border-[#232F46] max-w-md mx-auto text-left space-y-1.5">
                  <p className="text-xs text-slate-400">
                    • Confirmation sent to:{" "}
                    <span className="text-cyan-400">{form.email}</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    • Assigned to:{" "}
                    <span className="text-slate-200">Accelerate Media Commercial Desk</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    • Response ETA:{" "}
                    <span className="text-emerald-400">Within 24 business hours</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#182032] hover:bg-[#202B44] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <a
                    href="https://wa.me/250796883398"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-black transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Follow Up via WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              /* Form */
              <form
                onSubmit={handleSubmit}
                id="lead-form"
                className="rounded-2xl bg-[#0D1424] border border-[#1E273D] p-7 sm:p-10 shadow-2xl space-y-6"
              >
                {/* Form header */}
                <div className="pb-5 border-b border-[#1E273D]">
                  <h3
                    className="text-xl font-black text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Advertising Consultation Brief
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill in the details below and we will prepare a personalised campaign proposal for you.
                  </p>
                </div>

                {/* Error message */}
                {error && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                    {error}
                  </div>
                )}

                {/* ── 1. Full Name + Company ────────────────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <FieldLabel icon={User} label="Full Name *" />
                    <input
                      id="field-full-name"
                      type="text"
                      required
                      placeholder="e.g. Jean-Luc Nkurunziza"
                      value={form.fullName}
                      onChange={set("fullName")}
                      className={INPUT}
                    />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel icon={Building2} label="Company Name *" />
                    <input
                      id="field-company-name"
                      type="text"
                      required
                      placeholder="e.g. Rwanda Horizon Group"
                      value={form.companyName}
                      onChange={set("companyName")}
                      className={INPUT}
                    />
                  </div>
                </div>

                {/* ── 2. Email + Phone ──────────────────────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <FieldLabel icon={Mail} label="Email Address *" color="text-cyan-400" />
                    <input
                      id="field-email"
                      type="email"
                      required
                      placeholder="name@company.rw"
                      value={form.email}
                      onChange={set("email")}
                      className={INPUT}
                    />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel icon={Phone} label="Phone Number *" color="text-emerald-400" />
                    <input
                      id="field-phone"
                      type="tel"
                      required
                      placeholder="+250 78X XXX XXX"
                      value={form.phone}
                      onChange={set("phone")}
                      className={INPUT}
                    />
                  </div>
                </div>

                {/* ── 3. Industry ───────────────────────────────────────── */}
                <div className="space-y-2">
                  <FieldLabel icon={Briefcase} label="Industry *" color="text-purple-400" />
                  <div className="relative">
                    <select
                      id="field-industry"
                      required
                      value={form.industry}
                      onChange={set("industry")}
                      className={SELECT}
                    >
                      <option value="" disabled>
                        Select your industry…
                      </option>
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* ── 4. Campaign Objective ─────────────────────────────── */}
                <div className="space-y-2">
                  <FieldLabel icon={Target} label="Campaign Objective *" color="text-amber-400" />
                  <div className="relative">
                    <select
                      id="field-campaign-objective"
                      required
                      value={form.service}
                      onChange={set("service")}
                      className={SELECT}
                    >
                      <option value="" disabled>
                        Select your campaign objective…
                      </option>
                      {CAMPAIGN_OBJECTIVES.map((obj) => (
                        <option key={obj} value={obj}>
                          {obj}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* ── 5. Campaign Start Date + Budget ──────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <FieldLabel icon={CalendarDays} label="Desired Campaign Start Date" color="text-rose-400" />
                    <input
                      id="field-start-date"
                      type="date"
                      value={form.campaignStartDate}
                      onChange={set("campaignStartDate")}
                      min={new Date().toISOString().split("T")[0]}
                      className={`${INPUT} [color-scheme:dark]`}
                    />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel icon={DollarSign} label="Monthly Advertising Budget" color="text-teal-400" />
                    <div className="relative">
                      <select
                        id="field-budget"
                        value={form.budget}
                        onChange={set("budget")}
                        className={SELECT}
                      >
                        <option value="">Select budget range…</option>
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                        <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── 6. Additional Notes ───────────────────────────────── */}
                <div className="space-y-2">
                  <FieldLabel icon={MessageSquare} label="Additional Notes" color="text-slate-400" />
                  <textarea
                    id="field-message"
                    rows={4}
                    placeholder="Tell us about your target audience, preferred routes, creative assets, or any specific requirements…"
                    value={form.message}
                    onChange={set("message")}
                    className={`${INPUT} resize-none`}
                  />
                </div>

                {/* ── Submit ────────────────────────────────────────────── */}
                <button
                  type="submit"
                  id="form-submit-button"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] disabled:opacity-60 text-white font-black rounded-xl shadow-xl shadow-[#FF004F]/35 hover:shadow-[#FF004F]/55 transition-all text-sm flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-wide"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Your Request…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request a Consultation</span>
                    </>
                  )}
                </button>

                <p className="text-[10px] text-slate-600 text-center">
                  By submitting this form you agree to be contacted by the Accelerate Media commercial team.
                  Your information is kept confidential and never shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
