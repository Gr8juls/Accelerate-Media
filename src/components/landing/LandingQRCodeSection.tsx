"use client";

import React from "react";
import Image from "next/image";
import {
  Globe,
  Smartphone,
  Users,
  BarChart3,
  ArrowRight,
  Sparkles,
  Check,
  QrCode,
  Target,
  Layers,
} from "lucide-react";

const QR_BULLETS = [
  "Drive website traffic",
  "Generate app downloads",
  "Run promotions and offers",
  "Capture valuable customer data",
];

const QR_FEATURES = [
  {
    icon: Globe,
    title: "Drive Website Traffic",
    desc: "Route commuters instantly to dedicated promotional landing pages, e-commerce stores, or seasonal campaign microsites while they are seated.",
    color: "#FF0055",
    bg: "rgba(255,0,85,0.12)",
    border: "rgba(255,0,85,0.3)",
  },
  {
    icon: Smartphone,
    title: "Generate App Downloads",
    desc: "Direct commuters straight to Google Play or Apple App Store with zero search friction. Drive verified installs when commuters have time to onboard.",
    color: "#38BDF8",
    bg: "rgba(56,189,248,0.12)",
    border: "rgba(56,189,248,0.3)",
  },
  {
    icon: Users,
    title: "Capture Leads & Signups",
    desc: "Collect high-intent lead submissions, competition entries, loyalty registrations, and event RSVPs with frictionless mobile forms.",
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    border: "rgba(52,211,153,0.3)",
  },
  {
    icon: BarChart3,
    title: "Trackable Attribution & Analytics",
    desc: "Track exact scan times, route-by-route volume, commuter device types, and downstream conversions with custom UTM parameters.",
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    border: "rgba(251,191,36,0.3)",
  },
];

export default function LandingQRCodeSection() {
  return (
    <div id="qr-engagement" className="relative">
      
      {/* ══════════════════════════════════════════════════════════════════
          PART 1: TURN JOURNEYS INTO ACTION WITH QR CODES (Dark Background)
          ══════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 bg-[#080C18] text-slate-100 overflow-hidden">
        
        {/* Ambient Radial Glows (Hot-Pink & Cyan) */}
        <div
          className="absolute top-1/4 left-1/4 -translate-y-1/2 pointer-events-none"
          style={{
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(255,0,85,0.15) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 pointer-events-none"
          style={{
            width: "450px",
            height: "450px",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          
          {/* ── Top Row: Copy & Checkpoints (Left) + Screen Visual Mockup (Right) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* LEFT COLUMN (6 cols): Direct Copy from Client Mockup */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-[#FF0055]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Drive Measurable Results
                </span>
              </div>

              {/* Main Heading */}
              <h2
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-white leading-[1.05] tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Turn Journeys into Action with{" "}
                <span className="text-[#FF0055]">QR Codes.</span>
              </h2>

              {/* Subhead Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
                Make your campaigns interactive and trackable, bridging awareness with
                real customer action across Kigali&apos;s daily transit routes.
              </p>

              {/* Checklist from Client Mockup */}
              <div className="space-y-3.5 pt-2">
                {QR_BULLETS.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-[#FF0055]/15 border border-[#FF0055]/30 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-[#FF0055] stroke-[3]" />
                    </div>
                    <span
                      className="text-sm sm:text-base font-bold text-slate-100"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick CTA button */}
              <div className="pt-3">
                <a
                  href="#get-on-board"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FF0055]/30 hover:shadow-[#FF0055]/50 transition-all hover:scale-105 active:scale-95"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Launch QR Campaign</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* RIGHT COLUMN (6 cols): In-Bus Digital Screen Mockup Photo (Client Visual) */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.9)] shadow-[#FF0055]/20 bg-[#0A0E1A] group">
                
                {/* Image Container */}
                <div className="relative w-full aspect-[494/346] overflow-hidden">
                  <Image
                    src="/media/qr-scan-engage-convert.jpg"
                    alt="In-Bus QR Code Screen: Scan. Engage. Convert. - Commuter interactive advertising on Accelerate Media Kigali fleet"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 select-none"
                  />

                  {/* Ambient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-black/30 pointer-events-none" />

                  {/* Floating Badges */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>In-Bus Digital Display</span>
                    </div>
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#FF0055]/40 text-[10px] font-black text-[#FF0055] uppercase tracking-wider shadow-lg">
                      <span>Direct Action</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer Strip */}
                <div className="p-4 sm:p-5 bg-[#090D1A] border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <div
                      className="text-sm font-black text-white uppercase tracking-wide flex items-center gap-2"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#FF0055] animate-pulse" />
                      <span>Scan. <span className="text-[#FF0055]">Engage.</span> Convert.</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      100% Smartphone compatible across all Kigali routes
                    </div>
                  </div>

                  <a
                    href="#get-on-board"
                    className="shrink-0 px-4 py-2 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    <span>Scan</span>
                  </a>
                </div>

              </div>
            </div>

          </div>

          {/* ── 4 Detailed Feature Capability Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {QR_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0D1426]/90 border border-white/10 hover:border-[#FF0055]/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg hover:shadow-2xl hover:shadow-[#FF0055]/10 flex flex-col justify-between"
                >
                  <div>
                    {/* Top-Aligned Custom Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: feat.bg,
                        border: `1px solid ${feat.border}`,
                        color: feat.color,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3
                      className="text-base font-black text-white leading-snug mb-2 group-hover:text-[#FF0055] transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {feat.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-[#FF0055] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Commuter Action</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* ── Wave Transition into White Results Banner ── */}
        <div className="relative w-full overflow-hidden leading-none pointer-events-none mt-16 sm:mt-24">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0,25 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35 L1440,70 L0,70 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,25 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35"
              stroke="#FF0055"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="drop-shadow-[0_0_10px_#FF0055]"
            />
          </svg>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PART 2: WHITE BANNER: "A Measurable, Results-Driven Advertising Channel"
          (CLIENT SPEC: CLEAN WHITE BACKGROUND WITH MAGENTA GLOW)
          ══════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-white py-8 sm:py-12 overflow-hidden">
        
        {/* Ambient Subtle Magenta Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "600px",
            height: "200px",
            background:
              "radial-gradient(ellipse, rgba(255,0,85,0.06) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_rgba(0,0,0,0.06)] flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            
            {/* Left: Framed QR Code Graphic (as in mockup) */}
            <div className="flex items-center gap-4 sm:gap-6 w-full lg:w-auto">
              <div className="relative p-3 rounded-2xl bg-[#FF0055]/10 border border-[#FF0055]/30 text-[#FF0055] shrink-0 shadow-sm">
                <QrCode className="w-10 h-10 sm:w-12 sm:h-12 text-[#FF0055]" />
                
                {/* Viewfinder corner brackets */}
                <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#FF0055] rounded-tl-sm" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#FF0055] rounded-tr-sm" />
                <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#FF0055] rounded-bl-sm" />
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#FF0055] rounded-br-sm" />
              </div>

              {/* Title from Client Mockup */}
              <div
                className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight max-w-xs"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                A Measurable,{" "}
                <span className="text-[#FF0055]">Results-Driven</span>{" "}
                Advertising Channel.
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:block w-px h-14 bg-slate-200 shrink-0" />

            {/* Center: 3 Metrics / Badges (Track Engagement | Drive Conversions | Measure ROI) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center w-full lg:w-auto">
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF0055]/10 flex items-center justify-center text-[#FF0055] shadow-sm">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div
                  className="text-xs sm:text-sm font-bold text-slate-800"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Track Engagement
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF0055]/10 flex items-center justify-center text-[#FF0055] shadow-sm">
                  <Target className="w-5 h-5" />
                </div>
                <div
                  className="text-xs sm:text-sm font-bold text-slate-800"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Drive Conversions
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF0055]/10 flex items-center justify-center text-[#FF0055] shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <div
                  className="text-xs sm:text-sm font-bold text-slate-800"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Measure ROI
                </div>
              </div>
            </div>

            {/* Right: Plan Your Campaign Button (Matching Mockup) */}
            <div className="w-full lg:w-auto flex justify-center lg:justify-end">
              <a
                href="#get-on-board"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#FF0055]/30 hover:shadow-[#FF0055]/50 transition-all hover:scale-105 active:scale-95"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Plan Your Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

        {/* ── Wave Transition into Dark Transit Route Map Section ── */}
        <div className="relative w-full overflow-hidden leading-none pointer-events-none mt-8 sm:mt-12">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0,50 C360,10 720,15 1080,45 C1260,60 1380,45 1440,30 L1440,70 L0,70 Z"
              fill="#060913"
            />
            <path
              d="M0,50 C360,10 720,15 1080,45 C1260,60 1380,45 1440,30"
              stroke="#FF0055"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="drop-shadow-[0_0_10px_#FF0055]"
            />
          </svg>
        </div>

      </section>

    </div>
  );
}
