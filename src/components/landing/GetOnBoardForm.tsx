"use client";

import React, { useState, useCallback, memo } from "react";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  User,
  Megaphone,
  Clock,
} from "lucide-react";

const COVERAGE_OPTIONS = [
  { id: "10 Buses", sub: "Starter" },
  { id: "25 Buses", sub: "Growth" },
  { id: "50 Buses", sub: "Network" },
  { id: "Not sure", sub: "Advise me" },
];

const DURATION_OPTIONS = ["1 Month", "3 Months", "6 Months", "Not sure"];

const FIELD_INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#E60050] focus:ring-2 focus:ring-[#E60050]/15 transition-[border-color,background-color] duration-200";

const GetOnBoardForm = memo(function GetOnBoardForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    dialCode: "+250",
    phone: "",
    coverage: "25 Buses",
    duration: "3 Months",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const updateField = useCallback(
    (name: keyof typeof form, value: string) => {
      setForm((prev) => ({ ...prev, [name]: value }));
      if (error) setError("");
    },
    [error]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (loading) return;
      if (!form.firstName.trim() || !form.lastName.trim()) {
        setError("Please enter your first and last name.");
        return;
      }
      if (!form.companyName.trim()) {
        setError("Please enter your company or organisation name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError("Please enter a valid business email address.");
        return;
      }
      if (form.phone.replace(/\D/g, "").length < 6) {
        setError("Please enter a valid phone or WhatsApp number.");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`;
        const fullPhone = `${form.dialCode} ${form.phone.trim()}`;
        const res = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            companyName: form.companyName.trim(),
            email: form.email.trim(),
            phone: fullPhone,
            industry: "Transit Advertising",
            service: `${form.coverage} (${form.duration})`,
            message: `[Preferred coverage: ${form.coverage}, Duration: ${form.duration}] ${
              form.message.trim() || "Requesting tailored in-bus campaign proposal and pricing."
            }`,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            data.error || "Submission failed. Please try again or reach us via WhatsApp."
          );
        }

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
    },
    [form, loading]
  );

  return (
    <div className="lg:col-span-8 light-form-surface rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-5 sm:p-7 lg:p-8 shadow-lg border border-white">
      {success ? (
        <div className="text-center py-14 space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 font-heading">
            Thank You! Campaign Enquiry Received
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Our commercial media team is reviewing your brief and will respond with recommended
            bus coverage, routes, and pricing within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="px-7 py-3 rounded-full bg-[#E60050] hover:bg-[#C20042] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700"
            >
              {error}
            </div>
          )}

          {/* 2-Column Internal Form Grid: Left Details + Right Campaign Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-[0.86fr_1.14fr] md:divide-x md:divide-slate-200 gap-6">
            {/* Left Column: Your Details */}
            <div className="space-y-3.5 md:pr-2">
              <div className="flex items-center gap-2.5 pb-1">
                <User className="w-5 h-5 text-[#E60050] shrink-0" strokeWidth={2} />
                <h3 className="text-base sm:text-lg font-black text-slate-950 font-heading">
                  Your Details
                </h3>
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="gob-first" className="block text-xs font-bold text-slate-800">
                    First name <span className="text-[#E60050]">*</span>
                  </label>
                  <input
                    id="gob-first"
                    type="text"
                    required
                    autoComplete="given-name"
                    placeholder="e.g. Eric"
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    className={FIELD_INPUT_CLASS}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="gob-last" className="block text-xs font-bold text-slate-800">
                    Last name <span className="text-[#E60050]">*</span>
                  </label>
                  <input
                    id="gob-last"
                    type="text"
                    required
                    autoComplete="family-name"
                    placeholder="e.g. Mugisha"
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    className={FIELD_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="gob-company" className="block text-xs font-bold text-slate-800">
                  Company / Organisation <span className="text-[#E60050]">*</span>
                </label>
                <input
                  id="gob-company"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="e.g. Your Company"
                  value={form.companyName}
                  onChange={(e) => updateField("companyName", e.target.value)}
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="gob-email" className="block text-xs font-bold text-slate-800">
                  Business email <span className="text-[#E60050]">*</span>
                </label>
                <input
                  id="gob-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="e.g. name@company.rw"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="gob-phone" className="block text-xs font-bold text-slate-800">
                  Phone / WhatsApp <span className="text-[#E60050]">*</span>
                </label>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <select
                    aria-label="Country code"
                    value={form.dialCode}
                    onChange={(e) => updateField("dialCode", e.target.value)}
                    className="px-1.5 min-[375px]:px-2.5 py-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200 text-slate-900 text-[11px] min-[375px]:text-xs font-bold focus:outline-none focus:border-[#E60050]"
                  >
                    <option value="+250">🇷🇼 +250</option>
                    <option value="+254">🇰🇪 +254</option>
                    <option value="+256">🇺🇬 +256</option>
                    <option value="+255">🇹🇿 +255</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                  </select>
                  <input
                    id="gob-phone"
                    type="tel"
                    required
                    autoComplete="tel-national"
                    placeholder="e.g. 796 883 398"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={`${FIELD_INPUT_CLASS} min-w-0`}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Your Campaign */}
            <div className="space-y-4 md:pl-5">
              <div className="flex items-center gap-2.5 pb-0.5">
                <Megaphone className="w-5 h-5 text-[#E60050] shrink-0" strokeWidth={2} />
                <h3 className="text-base sm:text-lg font-black text-slate-950 font-heading">
                  Your Campaign
                </h3>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-slate-800">
                  Preferred bus coverage <span className="text-[#E60050]">*</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {COVERAGE_OPTIONS.map((opt) => {
                    const selected = form.coverage === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField("coverage", opt.id)}
                        className={`flex items-center gap-1.5 px-2 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          selected
                            ? "border-[#E60050] bg-[#FFF2F6]"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? "border-[#E60050]" : "border-slate-300"
                          }`}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#E60050]" />}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <span
                            className={`block text-[10px] xl:text-[10.5px] font-extrabold whitespace-nowrap ${
                              selected ? "text-[#B8003C]" : "text-slate-900"
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span
                            className={`block text-[9px] xl:text-[9.5px] font-semibold whitespace-nowrap ${
                              selected ? "text-[#E60050]" : "text-slate-500"
                            }`}
                          >
                            {opt.sub}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-slate-800">
                  Campaign duration <span className="text-[#E60050]">*</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {DURATION_OPTIONS.map((dur) => {
                    const selected = form.duration === dur;
                    return (
                      <button
                        key={dur}
                        type="button"
                        onClick={() => updateField("duration", dur)}
                        className={`flex items-center gap-1.5 px-2 py-2 rounded-lg border transition-colors cursor-pointer ${
                          selected
                            ? "border-[#E60050] bg-[#FFF2F6] text-[#B8003C]"
                            : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? "border-[#E60050]" : "border-slate-300"
                          }`}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#E60050]" />}
                        </span>
                        <span className="text-[10px] xl:text-[10.5px] font-bold whitespace-nowrap">
                          {dur}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="gob-msg" className="block text-xs font-bold text-slate-800">
                  Tell us about your campaign (optional)
                </label>
                <textarea
                  id="gob-msg"
                  rows={4}
                  placeholder="Your objectives, target audience, preferred areas, launch date or any questions..."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className={`${FIELD_INPUT_CLASS} resize-none`}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FF0055] via-[#E60050] to-[#C20042] hover:from-[#E60050] hover:to-[#A80036] text-white shadow-[0_10px_22px_-6px_rgba(230,0,80,0.45)] hover:-translate-y-0.5 transition-[transform,background-color] duration-150 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 cursor-pointer disabled:opacity-60"
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider font-heading">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <span>SUBMIT CAMPAIGN ENQUIRY</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </>
              )}
            </span>
            <span className="hidden sm:block h-4 w-px bg-white/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>
                Response within <strong className="font-extrabold">24 hours</strong>
              </span>
            </span>
          </button>
        </form>
      )}
    </div>
  );
});

export default GetOnBoardForm;
