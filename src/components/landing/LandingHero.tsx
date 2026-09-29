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
  SlidersHorizontal,
  ChevronDown,
  Bus,
  MapPin,
  Users,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: Bus,
    line1: "IN-BUS",
    line2: "ADVERTISING",
  },
  {
    icon: MapPin,
    line1: "STRATEGIC",
    line2: "ROUTES",
  },
  {
    icon: Users,
    line1: "DIVERSE",
    line2: "AUDIENCE",
  },
  {
    icon: TrendingUp,
    line1: "MEASURABLE",
    line2: "IMPACT",
  },
];

export default function LandingHero() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !companyName.trim() || !jobTitle.trim() || !email.trim() || !interest) {
      setErrorMsg("Please fill in all required fields (*).");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contactName: fullName.trim(),
          companyName: companyName.trim(),
          workEmail: email.trim().toLowerCase(),
          email: email.trim().toLowerCase(),
          phone: phone.trim() || "Not specified",
          industry: "Transit Advertising Commercial",
          notes: `Job Title: ${jobTitle.trim()} | Campaign Interest: ${interest} | Landing Page Hero Lead. Launch Q4 2026.`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit enquiry.");
      setSubmitted(true);
    } catch (err: unknown) {
      console.error("[Hero Lead Form Error]", err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or reach out on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#050810] pt-20 pb-8 sm:pt-24 sm:pb-10"
    >
      {/* ── Fixed Background: Center Aisle + Kigali Convention Centre Dome ── */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <Image
          src="/hero-bus-kigali-dome.jpg"
          alt="Rwanda In-Bus Digital Advertising Network - Accelerate Media"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.85] contrast-[1.08]"
        />
        {/* Gradient: hard left + top-bottom framing to keep headline crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050810]/90 via-[#050810]/30 to-[#050810]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/70" />
      </div>

      {/* ── Main Content ──────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* ── Left: Giant Headline + Tagline + Feature Icons ─────────────── */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left">

            {/* Red Accent Dash */}
            <div className="w-10 sm:w-12 h-0.5 bg-[#FF004F] mb-3.5 shadow-[0_0_12px_#FF004F]" />

            {/* Eyebrow */}
            <p
              className="text-white text-xs sm:text-sm font-black tracking-[0.26em] uppercase mb-3 select-none drop-shadow-md"
              style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
            >
              RWANDA&apos;S FIRST
            </p>

            {/* Main Headline */}
            <h1
              className="text-[44px] leading-[0.92] sm:text-6xl sm:leading-[0.92] md:text-7xl md:leading-[0.92] lg:text-[76px] lg:leading-[0.92] xl:text-[84px] xl:leading-[0.92] font-black uppercase text-white tracking-tight select-none mb-4 drop-shadow-2xl"
              style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
            >
              <span>IN-BUS</span>
              <br />
              <span>DIGITAL</span>
              <br />
              <span className="text-[#FF004F] drop-shadow-[0_0_35px_rgba(255,0,79,0.55)]">
                ADVERTISING
              </span>
              <br />
              <span>NETWORK</span>
            </h1>

            {/* Tagline */}
            <p
              className="text-white/90 text-xs sm:text-sm font-bold tracking-[0.28em] uppercase mb-5 select-none drop-shadow-md"
              style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
            >
              EVERY JOURNEY IS AN OPPORTUNITY
            </p>

            {/* Second Accent Line */}
            <div className="w-16 h-0.5 bg-[#FF004F] mb-8 shadow-[0_0_12px_#FF004F]" />

            {/* 4 Feature Icon Blocks */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-white/20 w-full max-w-xl">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.line1}
                    className="flex flex-col items-start sm:items-center text-left sm:text-center px-0 sm:px-4 first:pl-0 last:pr-0 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#FF004F]/10 border border-[#FF004F]/25 flex items-center justify-center text-[#FF004F] mb-2 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className="text-[10px] sm:text-[11px] font-black text-white uppercase tracking-wider leading-tight"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {feat.line1}
                      <br />
                      {feat.line2}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

          {/* ── Right: Glassmorphism Lead Capture Card ──────────────────────── */}
          <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div
              id="hero-quick-form"
              className="w-full max-w-[420px] rounded-[26px] bg-white/5 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 shadow-[0_8px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300"
            >
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3
                    className="text-xl font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    You&apos;re On Board
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
                    Thank you, <span className="text-white font-bold">{fullName}</span> from{" "}
                    <span className="text-white font-bold">{companyName}</span>. Our commercial team has received your brief and will be in touch.
                  </p>
                  <div className="pt-3 flex flex-col gap-2.5">
                    <a
                      href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20just%20submitted%20an%20enquiry%20for%20the%20In-Bus%20Digital%20Advertising%20Network."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat Directly on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName("");
                        setCompanyName("");
                        setJobTitle("");
                        setEmail("");
                        setPhone("");
                        setInterest("");
                      }}
                      className="text-[11px] text-slate-400 hover:text-white underline underline-offset-4 transition-colors pt-1"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquiry} className="space-y-3">
                  {/* Card Header */}
                  <div className="mb-4">
                    <h2
                      className="text-2xl sm:text-[28px] font-black leading-tight text-white"
                      style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
                    >
                      <span>Be the first</span>
                      <br />
                      <span className="text-[#FF004F]">on board.</span>
                    </h2>
                    <p className="text-xs text-white/60 leading-relaxed mt-1.5">
                      Interested in advertising with Accelerate Media? Leave your details and our team will be in touch.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="relative">
                    <User className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-xs sm:text-sm font-medium transition-all outline-none"
                    />
                  </div>

                  {/* Company Name */}
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Company Name *"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-xs sm:text-sm font-medium transition-all outline-none"
                    />
                  </div>

                  {/* Job Title */}
                  <div className="relative">
                    <Briefcase className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Job Title *"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-xs sm:text-sm font-medium transition-all outline-none"
                    />
                  </div>

                  {/* Company Email */}
                  <div className="relative">
                    <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="Company Email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-xs sm:text-sm font-medium transition-all outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp (optional)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-xs sm:text-sm font-medium transition-all outline-none"
                    />
                  </div>

                  {/* Interest Dropdown */}
                  <div className="relative">
                    <SlidersHorizontal className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full pl-10 pr-9 py-2.5 sm:py-3 bg-white/8 backdrop-blur-sm border border-white/12 hover:border-white/25 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white text-xs sm:text-sm font-medium transition-all outline-none appearance-none cursor-pointer"
                    >
                      <option value="" disabled className="text-slate-500 bg-[#0B0F19]">
                        I&apos;m interested in: *
                      </option>
                      <option value="Network-Wide Campaign (200+ Buses)" className="bg-[#0B0F19]">
                        Network-Wide Campaign (200+ Buses)
                      </option>
                      <option value="Targeted Corridors (CBD / Airport / Nyabugogo)" className="bg-[#0B0F19]">
                        Targeted Corridors (CBD / Airport / Nyabugogo)
                      </option>
                      <option value="Product Launch / High-Impact Reach" className="bg-[#0B0F19]">
                        Product Launch / High-Impact Reach
                      </option>
                      <option value="Exclusive Brand Takeover" className="bg-[#0B0F19]">
                        Exclusive Brand Takeover
                      </option>
                      <option value="Rate Card & Media Kit Download" className="bg-[#0B0F19]">
                        Rate Card &amp; Media Kit Download
                      </option>
                      <option value="Other Commercial Collaboration" className="bg-[#0B0F19]">
                        Other Commercial Collaboration
                      </option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/40 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-[0.99] mt-1"
                    style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Enquire Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
