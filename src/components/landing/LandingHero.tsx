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

const HIGHLIGHTS = [
  { icon: Bus,        title: "In-Bus Screens",  desc: "Dual HD Displays"  },
  { icon: MapPin,     title: "Prime Corridors", desc: "CBD & Nyabugogo"   },
  { icon: Users,      title: "850K+ Daily",     desc: "Captive Audience"  },
  { icon: TrendingUp, title: "Verified Reach",  desc: "GPS Tracking"      },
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
          fullName:    fullName.trim(),
          contactName: fullName.trim(),
          companyName: companyName.trim(),
          workEmail:   email.trim().toLowerCase(),
          email:       email.trim().toLowerCase(),
          phone:       phone.trim() || "Not specified",
          industry:    "Transit Advertising Commercial",
          notes:       `Job Title: ${jobTitle.trim()} | Campaign Interest: ${interest} | Launch Q4 2026.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit enquiry.");
      setSubmitted(true);
    } catch (err: unknown) {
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
    "w-full pl-10 pr-4 py-3 bg-black/30 hover:bg-black/40 focus:bg-black/55 border border-white/20 hover:border-white/35 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/60 rounded-xl text-white placeholder-white/50 text-sm font-medium transition-all outline-none backdrop-blur-md shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)]";

  const FormBody = (
    <form onSubmit={handleEnquiry} className="space-y-3">
      <div className="mb-3">
        <h2 className="text-xl font-black text-white leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
          Be the first <span className="text-[#FF004F]">on board.</span>
        </h2>
        <p className="text-xs text-white/55 mt-1 leading-relaxed">
          Interested in advertising? Leave your details and we&apos;ll be in touch.
        </p>
      </div>
      {errorMsg && (
        <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium">{errorMsg}</div>
      )}
      <div className="relative"><User className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Full Name *" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} /></div>
      <div className="relative"><Building2 className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Company Name *" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} /></div>
      <div className="relative"><Briefcase className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Job Title *" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className={inputClass} /></div>
      <div className="relative"><Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="email" required placeholder="Company Email *" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} /></div>
      <div className="relative"><Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="tel" placeholder="Phone / WhatsApp (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} /></div>
      <div className="relative">
        <select required value={interest} onChange={(e) => setInterest(e.target.value)} className={`${inputClass} appearance-none cursor-pointer pr-10`}>
          <option value="" disabled className="text-slate-400 bg-[#0B0F19]">I&apos;m interested in: *</option>
          <option value="Network-Wide Campaign (200+ Buses)" className="bg-[#0B0F19]">Network-Wide Campaign (200+ Buses)</option>
          <option value="Targeted Corridors (CBD / Airport / Nyabugogo)" className="bg-[#0B0F19]">Targeted Corridors</option>
          <option value="Product Launch / High-Impact Reach" className="bg-[#0B0F19]">Product Launch</option>
          <option value="Exclusive Brand Takeover" className="bg-[#0B0F19]">Exclusive Brand Takeover</option>
          <option value="Rate Card & Media Kit Download" className="bg-[#0B0F19]">Rate Card &amp; Media Kit</option>
          <option value="Other Commercial Collaboration" className="bg-[#0B0F19]">Other Collaboration</option>
        </select>
        <ChevronDown className="w-4 h-4 text-white/40 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      <button type="submit" disabled={submitting}
        className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-[0.99] mt-1"
        style={{ fontFamily: "Montserrat, sans-serif" }}>
        {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></> : <><span>Enquire Now</span><ArrowRight className="w-4 h-4" /></>}
      </button>
    </form>
  );

  const SuccessCard = (
    <div className="text-center py-4 space-y-4">
      <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-black text-white uppercase tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
        You&apos;re On Board
      </h3>
      <p className="text-xs text-slate-300 leading-relaxed">
        Thank you, <span className="text-white font-bold">{fullName}</span> from{" "}
        <span className="text-white font-bold">{companyName}</span>. Our team will be in touch shortly.
      </p>
      <a href="https://wa.me/250796883398" target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all">
        <MessageCircle className="w-4 h-4" /><span>Chat on WhatsApp</span>
      </a>
    </div>
  );

  return (
    <section id="hero" className="relative flex flex-col overflow-hidden bg-[#050810]">

      {/* ══ MOBILE LAYOUT (< lg) ══ */}
      <div className="lg:hidden flex flex-col">

        {/* Spacer for fixed navbar */}
        <div className="h-16 sm:h-20 shrink-0" />

        {/* Portrait Bus Photo Showcase */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4/5" }}>
          <Image
            src="/hero-bus-mobile-v2.jpg"
            alt="In-Bus Digital Advertising - Kigali Rwanda - Accelerate Media"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050810] to-transparent pointer-events-none" />
        </div>

        {/* Content below image */}
        <div className="px-5 pt-3 pb-14 bg-[#050810] flex flex-col gap-5">

          <div className="flex items-center gap-2.5">
            <span className="block w-7 h-[2px] bg-[#FF004F] shadow-[0_0_10px_#FF004F]" />
            <p className="text-white/90 text-xs font-black tracking-[0.22em] uppercase select-none" style={{ fontFamily: "Montserrat, sans-serif" }}>
              RWANDA&apos;S FIRST
            </p>
          </div>

          <h1 className="text-[38px] sm:text-[44px] font-black uppercase text-white tracking-tight leading-[0.93] -mt-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <span>IN-BUS</span><br />
            <span>DIGITAL</span><br />
            <span className="text-[#FF004F]">ADVERTISING</span><br />
            <span>NETWORK</span>
          </h1>

          <p className="text-slate-300 text-sm leading-relaxed font-medium -mt-1">
            Captivate <span className="text-white font-bold">850,000+ daily Kigali commuters</span> with HD digital screens across <span className="text-white font-bold">200+ city buses</span>.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.05] border border-white/10">
                  <div className="w-7 h-7 rounded-lg bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-black text-white uppercase tracking-wider truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>{item.title}</div>
                    <div className="text-[9px] text-white/50 truncate font-medium">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5">
            <a href="#hero-form-mobile" className="w-full px-6 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-white text-sm font-black uppercase tracking-wider shadow-lg shadow-[#FF004F]/40 transition-all flex items-center justify-center gap-2 active:scale-[0.98]" style={{ fontFamily: "Montserrat, sans-serif" }}>
              <span>Book Q4 2026 Flight</span><ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I'm%20interested%20in%20advertising%20on%20the%20In-Bus%20Digital%20Network." target="_blank" rel="noopener noreferrer"
              className="w-full px-5 py-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-bold transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
              <MessageCircle className="w-4 h-4 text-emerald-400" /><span>WhatsApp Media Desk</span>
            </a>
          </div>

          <div id="hero-form-mobile" className="w-full rounded-3xl bg-black/25 backdrop-blur-xl border border-[#FF004F]/60 p-5 shadow-[0_0_35px_rgba(255,0,79,0.25),0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] scroll-mt-24">
            {submitted ? SuccessCard : FormBody}
          </div>

        </div>
      </div>

      {/* ══ DESKTOP LAYOUT (>= lg) ══ */}
      <div className="hidden lg:flex relative min-h-screen flex-col justify-center py-20 overflow-hidden">

        {/* Cinematic In-Bus Background with Authentic Centered Digital Display */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/hero-bus-kigali-dome-v2.jpg"
            alt="Rwanda In-Bus Digital Advertising Network - Accelerate Media"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top brightness-[0.95] contrast-[1.04]"
          />
          {/* Subtle directional vignette on left to ensure high text contrast */}
          <div className="absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-[#050810]/95 via-[#050810]/75 to-transparent pointer-events-none" />
          {/* Delicate soft tint on right so bus interior, seats & sunset remain clearly visible through the glass */}
          <div className="absolute inset-y-0 right-0 w-[32%] bg-gradient-to-l from-[#050810]/30 to-transparent pointer-events-none" />
          {/* Bottom section gradient blend */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050810] to-transparent pointer-events-none" />
        </div>

        {/* Foreground Content: 3-Zone Architecture ensuring Center Digital Screen has ample breathing space */}
        <div className="relative z-10 max-w-[1560px] mx-auto px-6 xl:px-12 w-full flex items-center justify-between gap-6 xl:gap-10">

          {/* Left Zone: Punchy Headline & Value Prop */}
          <div className="w-[38%] max-w-[480px] shrink-0 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-9 h-0.5 bg-[#FF004F] shadow-[0_0_12px_#FF004F]" />
              <p className="text-white text-xs font-black tracking-[0.25em] uppercase select-none" style={{ fontFamily: "Montserrat, sans-serif" }}>
                RWANDA&apos;S FIRST
              </p>
            </div>

            <h1 className="text-[40px] xl:text-[46px] 2xl:text-[50px] font-black uppercase text-white tracking-tight leading-[0.93] mb-3 drop-shadow-2xl" style={{ fontFamily: "Montserrat, sans-serif" }}>
              <span>IN-BUS</span><br />
              <span>DIGITAL</span><br />
              <span className="text-[#FF004F] drop-shadow-[0_0_35px_rgba(255,0,79,0.55)]">ADVERTISING</span><br />
              <span>NETWORK</span>
            </h1>

            <p className="text-white/85 text-xs font-bold tracking-[0.22em] uppercase mb-2 select-none" style={{ fontFamily: "Montserrat, sans-serif" }}>
              EVERY JOURNEY IS AN OPPORTUNITY
            </p>
            <p className="text-slate-300 text-sm xl:text-base leading-relaxed max-w-sm mb-6 font-medium">
              Captivate <span className="text-white font-bold">850,000+ daily Kigali commuters</span> with high-impact HD digital screens deployed across <span className="text-white font-bold">200+ connected city buses</span>.
            </p>

            <div className="flex items-center gap-3 mb-8 w-full">
              <a href="#hero-quick-form" className="px-6 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center gap-2 active:scale-[0.98] shrink-0" style={{ fontFamily: "Montserrat, sans-serif" }}>
                <span>Book Q4 2026 Flight</span><ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I'm%20interested%20in%20advertising%20on%20the%20In-Bus%20Digital%20Network." target="_blank" rel="noopener noreferrer"
                className="px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all flex items-center gap-2 backdrop-blur-md active:scale-[0.98] truncate">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" /><span className="truncate">WhatsApp Media Desk</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5 w-full max-w-md">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md group hover:border-[#FF004F]/40 transition-colors">
                    <div className="w-7 h-7 rounded-lg bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-black text-white uppercase tracking-wider truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>{item.title}</div>
                      <div className="text-[9px] text-white/55 truncate font-medium">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Zone: Completely Clear View of Bus Screen Overhead, Windshield & Kigali Dome */}
          <div className="flex-1 min-w-[220px] pointer-events-none self-stretch" aria-hidden="true" />

          {/* Right Zone: Client-Approved Glowing Lead Capture Form */}
          <div className="w-[33%] max-w-[420px] shrink-0 flex justify-end">
            <div id="hero-quick-form" className="w-full rounded-3xl bg-black/25 backdrop-blur-xl border border-[#FF004F]/60 p-6 xl:p-7 shadow-[0_0_45px_rgba(255,0,79,0.32),0_25px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.25)] scroll-mt-24">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20"><CheckCircle2 className="w-7 h-7" /></div>
                  <h3 className="text-xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>You&apos;re On Board</h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">Thank you, <span className="text-white font-bold">{fullName}</span> from <span className="text-white font-bold">{companyName}</span>. Our commercial team will be in touch shortly.</p>
                  <div className="pt-3 flex flex-col gap-2.5">
                    <a href="https://wa.me/250796883398" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all">
                      <MessageCircle className="w-4 h-4" /><span>Chat Directly on WhatsApp</span>
                    </a>
                    <button type="button" onClick={() => { setSubmitted(false); setFullName(""); setCompanyName(""); setJobTitle(""); setEmail(""); setPhone(""); setInterest(""); }}
                      className="text-[11px] text-slate-400 hover:text-white underline underline-offset-4 transition-colors pt-1">
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquiry} className="space-y-3">
                  <div className="mb-3">
                    <h2 className="text-[26px] xl:text-[28px] font-black leading-tight text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      <span>Be the first</span><br /><span className="text-[#FF004F]">on board.</span>
                    </h2>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">Interested in advertising with Accelerate Media? Leave your details and our team will be in touch.</p>
                  </div>
                  {errorMsg && <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium">{errorMsg}</div>}
                  <div className="relative"><User className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Full Name *" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} /></div>
                  <div className="relative"><Building2 className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Company Name *" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} /></div>
                  <div className="relative"><Briefcase className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="text" required placeholder="Job Title *" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className={inputClass} /></div>
                  <div className="relative"><Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="email" required placeholder="Company Email *" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} /></div>
                  <div className="relative"><Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" /><input type="tel" placeholder="Phone / WhatsApp (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} /></div>
                  <div className="relative">
                    <select required value={interest} onChange={(e) => setInterest(e.target.value)} className={`${inputClass} appearance-none cursor-pointer pr-10`}>
                      <option value="" disabled className="text-slate-400 bg-[#0B0F19]">I&apos;m interested in: *</option>
                      <option value="Network-Wide Campaign (200+ Buses)" className="bg-[#0B0F19]">Network-Wide Campaign (200+ Buses)</option>
                      <option value="Targeted Corridors (CBD / Airport / Nyabugogo)" className="bg-[#0B0F19]">Targeted Corridors (CBD / Airport / Nyabugogo)</option>
                      <option value="Product Launch / High-Impact Reach" className="bg-[#0B0F19]">Product Launch / High-Impact Reach</option>
                      <option value="Exclusive Brand Takeover" className="bg-[#0B0F19]">Exclusive Brand Takeover</option>
                      <option value="Rate Card & Media Kit Download" className="bg-[#0B0F19]">Rate Card &amp; Media Kit Download</option>
                      <option value="Other Commercial Collaboration" className="bg-[#0B0F19]">Other Commercial Collaboration</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/40 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-[0.99] mt-2"
                    style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></> : <><span>Enquire Now</span><ArrowRight className="w-4 h-4" /></>}
                  </button>

                  <div className="pt-2 text-center">
                    <p className="text-[10px] font-black tracking-[0.25em] text-white/40 uppercase">
                      LAUNCHING Q4 2026
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}