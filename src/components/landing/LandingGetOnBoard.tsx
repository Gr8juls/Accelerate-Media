"use client";

import React, { useState, useCallback, memo } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  ArrowRight,
  MapPin,
  BusFront,
  Users,
  CalendarDays,
  User,
  Megaphone,
  Clock,
  FileText,
  MonitorPlay,
  CalendarCheck,
  Headphones,
  MessageCircle,
} from "lucide-react";

const COVERAGE_OPTIONS = [
  { id: "10 Buses", sub: "Starter" },
  { id: "25 Buses", sub: "Growth" },
  { id: "50 Buses", sub: "Network" },
  { id: "Not sure", sub: "Advise me" },
];

const DURATION_OPTIONS = ["1 Month", "3 Months", "6 Months", "Not sure"];

const HEADER_STATS = [
  { icon: BusFront, top: "200+", bottom: "Buses" },
  { icon: Users, top: "500,000+", bottom: "Daily Reach" },
  { icon: MapPin, top: "Across", bottom: "Kigali" },
  { icon: CalendarDays, top: "7 Days", bottom: "Per Week" },
];

const NEXT_STEPS = [
  {
    num: "1",
    icon: FileText,
    title: "We review your enquiry",
    desc: "Within 24 hours.",
  },
  {
    num: "2",
    icon: MonitorPlay,
    title: "You receive a tailored proposal",
    desc: "With recommended bus coverage, duration and pricing.",
  },
  {
    num: "3",
    icon: CalendarCheck,
    title: "Let’s plan your campaign",
    desc: "Confirm details, creatives and go live across our in-bus network.",
  },
];

const FIELD_INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#E60050] focus:ring-2 focus:ring-[#E60050]/15 transition-[border-color,background-color] duration-200";

const LandingGetOnBoard = memo(function LandingGetOnBoard() {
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
    [form]
  );

  return (
    <section
      id="get-on-board"
      className="relative py-12 sm:py-16 lg:py-20 bg-[#060308] text-white overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      {/* Ambient crimson glow + non-intrusive bottom border wave (never crosses text or stats) */}
      <div
        className="hidden sm:block absolute top-6 right-0 w-[620px] h-[340px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,0,90,0.2) 0%, rgba(160,0,60,0.07) 52%, transparent 74%)",
        }}
      />
      <svg
        viewBox="0 0 1440 36"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-7 sm:h-9 pointer-events-none opacity-75"
        aria-hidden="true"
      >
        <path
          d="M 0 26 C 460 6, 980 34, 1440 10"
          stroke="#FF0055"
          strokeWidth="2"
          strokeOpacity="0.55"
        />
      </svg>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-8 sm:space-y-10">
        {/* ─── UPPER HEADER SPLIT: Title + 4 Divided KPIs ─── */}
        <div
          id="inquiry-form-container"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <span
                className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FF0055]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                GET ON BOARD
              </span>
              <span className="w-24 sm:w-32 h-[2.5px] rounded-full bg-[#FF0055]" />
            </div>

            <h2
              className="text-[clamp(1.85rem,4.6vw,3.35rem)] font-black tracking-tight leading-[1.06]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span className="text-white">Let&apos;s Put Your Brand </span>
              <span className="text-[#FF0055]">in Motion.</span>
            </h2>

            <div className="flex items-stretch gap-3 max-w-2xl pt-0.5">
              <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal">
                Tell us about your campaign and our team will help you find the right advertising
                solution across Kigali&apos;s in-bus network.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 min-[460px]:grid-cols-4 divide-x divide-white/25 py-1">
              {HEADER_STATS.map(({ icon: StatIcon, top, bottom }) => (
                <div
                  key={top}
                  className="flex flex-col items-center justify-center text-center px-2.5 py-1"
                >
                  <StatIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF0055] mb-1.5" strokeWidth={1.9} />
                  <span
                    className="text-sm sm:text-base font-black text-white leading-none tabular-nums"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {top}
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] font-medium text-slate-300 mt-1">
                    {bottom}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── MAIN SPLIT: Left White 2-Column Campaign Form + Right 3 Info Cards ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT WHITE CARD (8 cols) */}
          <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-5 sm:p-7 lg:p-8 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)] border border-white">
            {success ? (
              <div className="text-center py-14 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-black text-slate-950"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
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
                      <h3
                        className="text-base sm:text-lg font-black text-slate-950"
                        style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                      >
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
                      <div className="grid grid-cols-[auto_1fr] gap-2">
                        <select
                          aria-label="Country code"
                          value={form.dialCode}
                          onChange={(e) => updateField("dialCode", e.target.value)}
                          className="px-2.5 py-2.5 rounded-lg bg-[#F1F5F9] border border-slate-200 text-slate-900 text-xs font-bold focus:outline-none focus:border-[#E60050]"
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
                          className={FIELD_INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Your Campaign */}
                  <div className="space-y-4 md:pl-5">
                    <div className="flex items-center gap-2.5 pb-0.5">
                      <Megaphone className="w-5 h-5 text-[#E60050] shrink-0" strokeWidth={2} />
                      <h3
                        className="text-base sm:text-lg font-black text-slate-950"
                        style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                      >
                        Your Campaign
                      </h3>
                    </div>

                    {/* Preferred bus coverage */}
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

                    {/* Campaign duration */}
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

                    {/* Message */}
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

                {/* Full-Width Crimson Pill Submit Banner */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FF0055] via-[#E60050] to-[#C20042] hover:from-[#E60050] hover:to-[#A80036] text-white shadow-[0_12px_28px_-6px_rgba(230,0,80,0.5)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 cursor-pointer disabled:opacity-60"
                >
                  <span
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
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

          {/* RIGHT SIDEBAR (4 cols): 3 Dark Stacked Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {/* Card 1: What Happens Next? */}
            <div className="rounded-2xl bg-[#0D080F]/95 border border-[#FF0055]/35 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.65)] space-y-4">
              <h3
                className="text-base sm:text-lg font-black text-white"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                What Happens Next?
              </h3>

              <div className="relative space-y-4">
                <div
                  className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-[#FF0055]/60 pointer-events-none"
                  aria-hidden="true"
                />
                {NEXT_STEPS.map(({ num, icon: StepIcon, title, desc }) => (
                  <div key={num} className="relative z-10 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FF0055] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {num}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#1A0812] border border-[#FF0055]/45 flex items-center justify-center text-[#FF2E79] shrink-0">
                      <StepIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                        {title}
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Prefer to Speak With Us? */}
            <div className="rounded-2xl bg-[#0D080F]/95 border border-white/20 p-5 shadow-[0_12px_28px_rgba(0,0,0,0.65)] space-y-3.5">
              <div className="flex items-center justify-center gap-2.5">
                <Headphones className="w-5 h-5 text-[#FF0055]" />
                <h3
                  className="text-sm sm:text-base font-black text-white"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  Prefer to Speak With Us?
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%20Rwanda%2C%20I%20would%20like%20to%20discuss%20advertising%20across%20Kigali%20buses."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1DB954] text-slate-950 font-bold text-xs shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="mailto:info@acceleratemedia.rw"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#14070D] hover:bg-[#220916] border border-[#FF0055]/60 text-white font-bold text-xs transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF0055]" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Card 3: Follow Our Journey */}
            <div className="rounded-2xl bg-[#0D080F]/95 border border-white/20 p-5 shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex items-center justify-between gap-4">
              <div className="flex items-stretch gap-2.5 min-w-0">
                <span className="w-1 shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
                <div>
                  <h3
                    className="text-sm sm:text-base font-black text-white leading-tight"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    Follow Our Journey
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-snug mt-1">
                    Follow us for campaign launches, network updates and what&apos;s next.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="https://instagram.com/acceleratemedia.rw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Accelerate Media Instagram"
                  className="w-10 h-10 rounded-xl bg-[#14070E] border border-[#FF0055]/65 hover:bg-[#FF0055] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/accelerate-media-rwanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Accelerate Media LinkedIn"
                  className="w-10 h-10 rounded-xl bg-[#14070E] border border-[#FF0055]/65 hover:bg-[#FF0055] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default LandingGetOnBoard;
