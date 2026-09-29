"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  User,
  Building2,
  Briefcase,
  Mail,
  Phone,
  ChevronDown,
  Bus,
  MapPin,
  Users,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

const FEATURES = [
  { icon: Bus,        label: "IN-BUS ADVERTISING" },
  { icon: MapPin,     label: "STRATEGIC ROUTES"   },
  { icon: Users,      label: "DIVERSE AUDIENCE"   },
  { icon: TrendingUp, label: "MEASURABLE IMPACT"  },
];

export default function LandingHero() {
  const [fullName,    setFullName]    = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle,    setJobTitle]    = useState("");
  const [email,       setEmail]       = useState("");
  const [phone,       setPhone]       = useState("");
  const [interest,    setInterest]    = useState("");
  const [submitting,  setSubmitting]  = useState(false);
  const [submitted,   setSubmitted]   = useState(false);
  const [errorMsg,    setErrorMsg]    = useState("");

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !companyName.trim() || !jobTitle.trim() || !email.trim() || !interest) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName:    fullName.trim(),
          contactName: fullName.trim(),
          companyName: companyName.trim(),
          workEmail:   email.trim().toLowerCase(),
          email:       email.trim().toLowerCase(),
          phone:       phone.trim() || "Not provided",
          industry:    "Transit Advertising",
          notes:       `Job Title: ${jobTitle.trim()} | Interest: ${interest}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ─── Shared input class ──────────────────────────────────────────────── */
  const inputCls =
    "w-full pl-10 pr-4 py-3 rounded-xl " +
    "bg-white/8 border border-white/15 " +
    "hover:border-white/30 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/40 " +
    "text-white placeholder-white/45 text-sm font-medium " +
    "transition-all outline-none backdrop-blur-sm";

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          HERO SECTION  –  Full-viewport, image-backed
          ════════════════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative w-full overflow-hidden bg-[#050810]"
        style={{ minHeight: "100dvh" }}
      >
        {/* Background image */}
        <Image
          src="/hero-bus-kigali-dome.jpg"
          alt="Accelerate Media Rwanda — In-Bus Digital Advertising"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Gradient veil — heavier on mobile (left+bottom), lighter mid-right on desktop */}
        <div className="absolute inset-0 bg-gradient-to-b  from-[#050810]/80 via-[#050810]/50 to-[#050810]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050810]/85 via-transparent  to-[#050810]/50" />

        {/* ── Content ──────────────────────────────────────────────────────── */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col h-full pt-24 pb-10 sm:pt-28 sm:pb-14">

          {/* Desktop: two-column. Mobile: single column (headline first, form second) */}
          <div className="flex-1 flex items-center">
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

              {/* ── LEFT: Headline block ────────────────────────────────────── */}
              <div className="flex flex-col">

                {/* Accent bar + eyebrow */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-8 h-[2px] bg-[#FF004F] shadow-[0_0_10px_#FF004F]" />
                  <p
                    className="text-[11px] sm:text-xs font-black tracking-[0.28em] text-white/85 uppercase"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    RWANDA&apos;S FIRST
                  </p>
                </div>

                {/* Main headline */}
                <h1
                  className="font-black uppercase leading-[0.9] tracking-tight text-white drop-shadow-2xl mb-5"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(2.6rem, 9vw, 5.25rem)",
                  }}
                >
                  IN-BUS<br />
                  DIGITAL<br />
                  <span className="text-[#FF004F] drop-shadow-[0_0_30px_rgba(255,0,79,0.5)]">
                    ADVERTISING
                  </span><br />
                  NETWORK
                </h1>

                {/* Tagline */}
                <p
                  className="text-[11px] sm:text-xs font-bold tracking-[0.24em] text-white/75 uppercase mb-8"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  EVERY JOURNEY IS AN OPPORTUNITY
                </p>

                {/* 4 Feature pills — horizontal single row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {FEATURES.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-black/25 border border-white/10 backdrop-blur-sm"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className="text-[9px] sm:text-[10px] font-black text-white text-center leading-tight uppercase tracking-wide"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── RIGHT: Glass Lead Form ──────────────────────────────────── */}
              <div id="hero-quick-form" className="flex justify-center lg:justify-end">
                <div className="w-full max-w-[440px] rounded-2xl bg-white/8 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">

                  {submitted ? (
                    /* ── Success State ── */
                    <div className="text-center py-4 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3
                        className="text-lg font-black text-white uppercase"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        You&apos;re On Board
                      </h3>
                      <p className="text-xs text-white/60 leading-relaxed">
                        Thank you, <strong className="text-white">{fullName}</strong>. Our team will be in touch shortly.
                      </p>
                      <a
                        href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20just%20submitted%20an%20enquiry."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/25 transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Follow up on WhatsApp
                      </a>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquiry} className="space-y-3">

                      {/* Card header */}
                      <div className="mb-5">
                        <h2
                          className="text-2xl sm:text-[26px] font-black leading-tight text-white"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          Be the first<br />
                          <span className="text-[#FF004F]">on board.</span>
                        </h2>
                        <p className="text-xs text-white/50 mt-1.5 leading-relaxed">
                          Leave your details and our team will be in touch.
                        </p>
                      </div>

                      {errorMsg && (
                        <p className="px-3 py-2 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                          {errorMsg}
                        </p>
                      )}

                      {/* Full Name */}
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <input type="text" required placeholder="Full Name *" value={fullName}
                          onChange={(e) => setFullName(e.target.value)} className={inputCls} />
                      </div>

                      {/* Company Name */}
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <input type="text" required placeholder="Company Name *" value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)} className={inputCls} />
                      </div>

                      {/* Job Title */}
                      <div className="relative">
                        <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <input type="text" required placeholder="Job Title *" value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)} className={inputCls} />
                      </div>

                      {/* Company Email */}
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <input type="email" required placeholder="Company Email *" value={email}
                          onChange={(e) => setEmail(e.target.value)} className={inputCls} />
                      </div>

                      {/* Phone */}
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <input type="tel" placeholder="Phone / WhatsApp (optional)" value={phone}
                          onChange={(e) => setPhone(e.target.value)} className={inputCls} />
                      </div>

                      {/* Interest dropdown */}
                      <div className="relative">
                        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                        <select required value={interest} onChange={(e) => setInterest(e.target.value)}
                          className={`${inputCls} pl-4 pr-10 appearance-none cursor-pointer`}
                        >
                          <option value="" disabled className="bg-[#0B0F19] text-slate-400">I&apos;m interested in: *</option>
                          <option value="Network-Wide Campaign"      className="bg-[#0B0F19]">Network-Wide Campaign (200+ Buses)</option>
                          <option value="Targeted Corridors"         className="bg-[#0B0F19]">Targeted Corridors</option>
                          <option value="Product Launch"             className="bg-[#0B0F19]">Product Launch</option>
                          <option value="Exclusive Brand Takeover"   className="bg-[#0B0F19]">Exclusive Brand Takeover</option>
                          <option value="Rate Card & Media Kit"      className="bg-[#0B0F19]">Rate Card &amp; Media Kit</option>
                          <option value="Other"                      className="bg-[#0B0F19]">Other</option>
                        </select>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-white text-sm font-black uppercase tracking-wider shadow-lg shadow-[#FF004F]/35 hover:shadow-[#FF004F]/50 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {submitting ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                        ) : (
                          <><span>Enquire Now</span><ArrowRight className="w-4 h-4" /></>
                        )}
                      </button>

                    </form>
                  )}
                </div>
              </div>
              {/* END right column */}

            </div>
          </div>
          {/* END flex items-center */}

        </div>
        {/* END content */}

      </section>
      {/* END hero section */}
    </>
  );
}
