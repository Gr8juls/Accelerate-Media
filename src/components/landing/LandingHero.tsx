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
  Eye,
} from "lucide-react";

const HIGHLIGHTS = [
  { icon: Bus, title: "In-Bus Screens", desc: "Dual HD Displays" },
  { icon: MapPin, title: "Prime Corridors", desc: "CBD & Nyabugogo" },
  { icon: Users, title: "850K+ Daily", desc: "Captive Audience" },
  { icon: TrendingUp, title: "Verified Reach", desc: "GPS Tracking" },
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
          notes: `Job Title: ${jobTitle.trim()} | Campaign Interest: ${interest} | Option 1 Showcase Hero Lead. Launch Q4 2026.`,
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

  const inputClass =
    "w-full pl-10 pr-4 py-3 bg-black/40 hover:bg-black/50 focus:bg-black/60 border border-white/15 hover:border-white/30 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/50 rounded-xl text-white placeholder-white/40 text-sm font-medium transition-all outline-none backdrop-blur-sm";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050810] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-24"
    >
      {/* ── Desktop Cinematic Background (Hidden on mobile to eliminate text collision) ── */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none select-none z-0">
        <Image
          src="/hero-bus-kigali-dome.jpg"
          alt="Rwanda In-Bus Digital Advertising Network - Accelerate Media"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.82] contrast-[1.08]"
        />
        {/* Soft edge masking for desktop left text and right form */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050810]/95 via-[#050810]/40 to-[#050810]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/80" />
      </div>

      {/* ── Main Container ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ── Left Column: Value Proposition & High-Impact Copy ── */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Red Accent Dash + Eyebrow */}
            <div className="flex items-center gap-3 mb-3.5">
              <span className="block w-9 h-0.5 bg-[#FF004F] shadow-[0_0_12px_#FF004F]" />
              <p
                className="text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase select-none drop-shadow-md"
                style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
              >
                RWANDA&apos;S FIRST
              </p>
            </div>

            {/* Responsive Main Headline */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[76px] font-black uppercase text-white tracking-tight leading-[0.98] sm:leading-[0.93] select-none mb-4 drop-shadow-2xl"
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
              className="text-white/90 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-3 select-none drop-shadow-md"
              style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
            >
              EVERY JOURNEY IS AN OPPORTUNITY
            </p>

            {/* Value Statement */}
            <p className="text-slate-300 text-xs sm:text-sm sm:text-base leading-relaxed max-w-xl mb-6 font-medium">
              Captivate <span className="text-white font-bold">850,000+ daily Kigali commuters</span> with high-impact HD digital screens deployed across <span className="text-white font-bold">200+ connected city buses</span>.
            </p>

            {/* Hero Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-8 w-full sm:w-auto">
              <a
                href="#hero-quick-form"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
              >
                <span>Book Q4 2026 Flight</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I'm%20interested%20in%20advertising%20on%20the%20In-Bus%20Digital%20Network."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 backdrop-blur-md active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Media Desk</span>
              </a>
            </div>

            {/* ── OPTION 1: Mobile Dedicated Visual Showcase Card ── */}
            {/* The bus interior and Kigali dome are displayed in 100% clarity with zero text clashing */}
            <div className="block lg:hidden w-full mb-8">
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/20 shadow-[0_16px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(255,0,79,0.15)] bg-[#0B101E] group">
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                  <Image
                    src="/hero-bus-kigali-dome.jpg"
                    alt="Accelerate Media In-Bus Digital Screen facing Kigali Convention Centre Dome"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle inner corner vignettes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-transparent to-[#050810]/40 pointer-events-none" />

                  {/* Overlaid Badge: Fleet Preview */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>In-Bus Screen Preview</span>
                  </div>

                  {/* Overlaid Badge: Launch */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FF004F] text-[10px] font-black text-white uppercase tracking-wider shadow-sm">
                    Q4 2026
                  </div>

                  {/* Bottom Details Bar */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px] font-semibold drop-shadow-md">
                    <span className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                      <MapPin className="w-3.5 h-3.5 text-[#FF004F]" />
                      <span>Kigali Convention Centre Corridor</span>
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 text-white/80 text-[10px]">
                      <Eye className="w-3 h-3 text-emerald-400" />
                      Center Aisle Display
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-white/50 text-center mt-2 font-medium">
                Center aisle view through the windshield facing Kigali Convention Centre
              </p>
            </div>

            {/* Sleek Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-xl">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md group hover:border-[#FF004F]/40 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-[11px] font-black text-white uppercase tracking-wider truncate"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {item.title}
                      </div>
                      <div className="text-[10px] text-white/55 truncate font-medium">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* ── Right Column: Glassmorphic Lead Capture Card ── */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full pt-4 lg:pt-0">
            <div
              id="hero-quick-form"
              className="w-full max-w-[440px] rounded-3xl bg-white/[0.06] backdrop-blur-2xl border border-white/15 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all scroll-mt-24"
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
                    <span className="text-white font-bold">{companyName}</span>. Our commercial media team has received your inquiry and will be in touch.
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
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
                      className={inputClass}
                    />
                  </div>

                  {/* Interest Dropdown */}
                  <div className="relative">
                    <select
                      required
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className={`${inputClass} appearance-none cursor-pointer pr-10`}
                    >
                      <option value="" disabled className="text-slate-400 bg-[#0B0F19]">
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

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-[0.99] mt-2"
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
