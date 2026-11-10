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
  { icon: Users, label: "High Audience Reach", desc: "Thousands of commuters daily" },
  { icon: Clock, label: "Extended Dwell Time", desc: "Uninterrupted 35-55 min journeys" },
  { icon: MapPin, label: "City-Wide Visibility", desc: "Kigali's busiest arterial routes" },
  { icon: BarChart3, label: "Measurable Impact", desc: "Trackable QR & verified telemetry" },
];

// 5 Opportunity Cards (Client Mockup 4)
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
    description: "Build deep familiarity and recall with repeated daily plays across peak hours.",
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
    <section id="why-in-bus" className="relative overflow-hidden bg-[#060913] text-slate-100">
      
      {/* ── Ambient Radial Glows (Hot-Pink) ── */}
      <div
        className="absolute top-1/4 right-0 pointer-events-none"
        style={{
          width: "480px",
          height: "480px",
          background:
            "radial-gradient(circle, rgba(255,0,85,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/3 left-0 pointer-events-none"
        style={{
          width: "420px",
          height: "420px",
          background:
            "radial-gradient(circle, rgba(255,0,85,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════
          PART 1: "Why In-Bus Advertising?" Core Pitch (Client Spec 1)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: Heading */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
              <span
                className="text-xs font-black uppercase tracking-[0.3em] text-[#FF0055]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Why In-Bus Advertising
              </span>
            </div>

            <h2
              style={{ fontFamily: "Montserrat, sans-serif" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
            >
              Your Audience Is Already <span className="text-[#FF0055]">On Board.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              In-bus digital advertising connects your brand with a captive, mobile audience across
              Kigali — turning everyday journeys into powerful, memorable brand moments.
            </p>

            <div className="pt-2">
              <a
                href="#get-on-board"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#FF0055]/30 hover:shadow-[#FF0055]/50 hover:scale-105 active:scale-95"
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

      {/* ══════════════════════════════════════════════════════════════════
          PART 2: THE OPPORTUNITY: Why It Works (Client Spec 4)
          ══════════════════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-28 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
              <span
                className="text-xs font-black uppercase tracking-[0.3em] text-[#FF0055]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                The Opportunity
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why It Works
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg leading-relaxed">
            A high-impact, cost-effective channel that gives your brand visibility,
            engagement and real-world results across Kigali.
          </p>
        </div>

        {/* 5 Opportunity Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {OPPORTUNITY_CARDS.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={title}
              className="p-5 rounded-2xl bg-[#0D1426] border border-white/10 hover:border-[#FF0055]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg hover:shadow-2xl hover:shadow-[#FF0055]/10"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FF0055]/15 border border-[#FF0055]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-[#FF0055]" />
                </div>
                <h3
                  className="text-base font-black text-white leading-snug mb-2 group-hover:text-[#FF0055] transition-colors"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 text-[10px] font-mono text-[#FF0055] font-bold">
                0{idx + 1} // PILLAR
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
