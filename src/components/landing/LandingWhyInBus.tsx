"use client";

import React from "react";
import {
  Users,
  Clock,
  MapPin,
  BarChart3,
  Repeat,
  TrendingUp,
  ArrowRight,
  Target,
} from "lucide-react";

// 4 Pillar Features (Client Mockup 1)
const CORE_FEATURES = [
  { icon: Users, label: "High Audience Reach", desc: "Thousands of commuters daily across Kigali's key lines." },
  { icon: Clock, label: "Extended Dwell Time", desc: "Uninterrupted 35-55 min journeys for high recall." },
  { icon: MapPin, label: "City-Wide Visibility", desc: "Kigali's busiest arterial routes and business hubs." },
  { icon: BarChart3, label: "Measurable Impact", desc: "Trackable QR engagement and verified telemetry." },
];

// 5 Opportunity Cards (Client Mockup Spec - White Section)
const OPPORTUNITY_CARDS = [
  {
    icon: Users,
    title: "A Captive Audience",
    description: "Reach thousands of commuters every day during their daily routine.",
  },
  {
    icon: Clock,
    title: "Longer Dwell Time",
    description: "More time for your message to be seen, absorbed and remembered.",
  },
  {
    icon: Repeat,
    title: "Frequent Exposure",
    description: "Build deep familiarity with repeated daily plays across peak hours.",
  },
  {
    icon: Target,
    title: "Targeted Coverage",
    description: "Be present on key routes, major commercial areas and residential neighbourhoods.",
  },
  {
    icon: TrendingUp,
    title: "Real Business Impact",
    description: "Drive verifiable brand awareness, customer engagement and immediate action.",
  },
];

export default function LandingWhyInBus() {
  return (
    <div id="why-in-bus" className="relative">
      
      {/* ══════════════════════════════════════════════════════════════════
          PART 1: "Why In-Bus Advertising" Core Pitch (Dark Background)
          ══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#060913] text-slate-100 pt-24 pb-16">
        
        {/* Ambient Radial Glows (Hot-Pink) */}
        <div
          className="absolute top-1/4 right-0 pointer-events-none"
          style={{
            width: "480px",
            height: "480px",
            background:
              "radial-gradient(circle, rgba(255,0,85,0.14) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 pointer-events-none"
          style={{
            width: "420px",
            height: "420px",
            background:
              "radial-gradient(circle, rgba(255,0,85,0.09) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            {/* LEFT: Heading */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-[#FF0055]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Why In-Bus Advertising
                </span>
              </div>

              <h2
                style={{ fontFamily: "Montserrat, sans-serif" }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
              >
                Your Audience Is Already{" "}
                <span className="text-[#FF0055]">On Board.</span>
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                In-bus digital advertising connects your brand with a captive, mobile audience across
                Kigali — turning everyday journeys into powerful, memorable brand moments.
              </p>

              <div className="pt-2">
                <a
                  href="#get-on-board"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FF0055]/30 hover:shadow-[#FF0055]/50 hover:scale-105 active:scale-95"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Get Your Brand On Board</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* RIGHT: 2x2 Feature Cards Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORE_FEATURES.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-6 rounded-2xl bg-[#0D1426]/90 border border-white/10 hover:border-[#FF0055]/60 transition-all duration-300 group hover:-translate-y-1 shadow-xl hover:shadow-2xl hover:shadow-[#FF0055]/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF0055]/15 border border-[#FF0055]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#FF0055]" />
                  </div>
                  <h3
                    className="text-base font-black text-white leading-snug mb-1 group-hover:text-[#FF0055] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {label}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── Wave Transition into White Section (Part 2) ── */}
        <div className="relative w-full overflow-hidden leading-none pointer-events-none mt-16 sm:mt-24">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35 L1440,70 L0,70 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35"
              stroke="#FF0055"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="drop-shadow-[0_0_10px_#FF0055]"
            />
          </svg>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PART 2: THE OPPORTUNITY: Why It Works (CLIENT SPEC - WHITE BACKGROUND)
          ══════════════════════════════════════════════════════════════════ */}
      <section id="why-it-works" className="relative bg-white text-slate-900 pt-12 pb-20 sm:pb-28 overflow-hidden">
        
        {/* Subtle Ambient Radial Glow on White */}
        <div
          className="absolute -top-24 right-1/4 pointer-events-none"
          style={{
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(255,0,85,0.05) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header: Dual Column with Vertical Divider */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 mb-14 border-b border-slate-100 pb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_8px_#FF0055]" />
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-slate-900"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  The Opportunity
                </span>
              </div>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 leading-[1.05] tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Why It <span className="text-[#FF0055]">Works</span>
              </h2>
            </div>

            <div className="hidden lg:block w-px h-16 bg-slate-200 shrink-0" />

            <p className="text-slate-600 text-base sm:text-lg max-w-lg leading-relaxed font-medium">
              A high-impact, cost-effective channel that gives your brand visibility,
              engagement and real-world results across Kigali.
            </p>
          </div>

          {/* 5 Opportunity Cards Row (Pure White Cards with Soft Pink Badges) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
            {OPPORTUNITY_CARDS.map(({ icon: Icon, title, description }, idx) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(255,0,85,0.10)] hover:border-[#FF0055]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  {/* Pink Rounded Icon Box */}
                  <div className="w-12 h-12 rounded-2xl bg-[#FF0055]/10 flex items-center justify-center text-[#FF0055] mb-5 group-hover:scale-110 group-hover:bg-[#FF0055] group-hover:text-white transition-all duration-300 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3
                    className="text-base sm:text-lg font-black text-slate-900 leading-snug mb-2 group-hover:text-[#FF0055] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {title}
                  </h3>
                  
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                    {description}
                  </p>
                </div>

                {/* Subtle verified pillar footer */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-[#FF0055] font-bold">
                  <span>0{idx + 1}</span>
                  <span className="text-slate-400 font-sans uppercase tracking-wider text-[9px] font-semibold">
                    Core Benefit
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ── Wave Transition into Dark QR Section ── */}
        <div className="relative w-full overflow-hidden leading-none pointer-events-none mt-16 sm:mt-24">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0,50 C360,10 720,15 1080,45 C1260,60 1380,45 1440,30 L1440,70 L0,70 Z"
              fill="#080C18"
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
