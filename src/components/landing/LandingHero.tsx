"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Download, Bus, Users, MapPin, Clock } from "lucide-react";

const STATS = [
  {
    value: "200+",
    label: "Buses",
    sub: "Across Kigali & beyond",
    icon: Bus,
    color: "text-[#FF004F]",
    glow: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/25",
  },
  {
    value: "1,000s",
    label: "Daily Commuters",
    sub: "Reached every day",
    icon: Users,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "border-cyan-500/25",
  },
  {
    value: "Full",
    label: "Route Coverage",
    sub: "Strategic routes across Kigali",
    icon: MapPin,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10",
    border: "border-emerald-500/25",
  },
  {
    value: "20–45",
    label: "Min Dwell Time",
    sub: "Average per journey",
    icon: Clock,
    color: "text-amber-400",
    glow: "bg-amber-500/10",
    border: "border-amber-500/25",
  },
];

export default function LandingHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fade = (delay: string) =>
    `transition-all duration-700 ${delay} ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050810]"
    >
      {/* ── Layered background glows ──────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary red glow — top left */}
        <div className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full bg-[#FF004F]/10 blur-[160px]" />
        {/* Secondary accent — bottom right */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#FF004F]/6 blur-[140px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ── Route lines SVG decoration ────────────────────────────────────── */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80,550 Q280,180 680,560 T1480,380"
          stroke="#FF004F"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M-40,680 Q360,300 800,670 T1560,310"
          stroke="#FF004F"
          strokeWidth="1.5"
          fill="none"
          opacity="0.55"
        />
        <circle cx="320" cy="400" r="5" fill="#FF004F" />
        <circle cx="680" cy="560" r="7" fill="#FF004F" />
        <circle cx="1060" cy="470" r="5" fill="#FF004F" />
      </svg>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-14 sm:pb-20 md:pt-20 md:pb-28">
        <div className="max-w-4xl mx-auto text-center space-y-8">

          {/* Badge */}
          <div className={fade("delay-0")}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/35 text-[#FF004F] text-[11px] font-black tracking-[0.22em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse" />
              Rwanda&apos;s First In-Bus Digital Advertising Network
            </span>
          </div>

          {/* H1 headline */}
          <div className={fade("delay-75")}>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-white">Rwanda&apos;s First</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF004F] filter drop-shadow-[0_0_24px_rgba(255,0,79,0.45)]">
                In-Bus Digital
              </span>
              <br />
              <span className="text-white">Advertising Network</span>
            </h1>
          </div>

          {/* Sub headline */}
          <div className={fade("delay-100")}>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Reach thousands of daily commuters through strategically placed
              digital screens across Kigali and beyond.
            </p>
          </div>

          {/* Supporting text */}
          <div className={`${fade("delay-150")} border-l-2 border-[#FF004F] pl-4 text-left max-w-xl mx-auto`}>
            <p className="text-sm text-slate-400 leading-relaxed">
              Our in-bus digital advertising network connects brands with thousands of daily
              commuters every day, delivering high-impact messages in a focused and captive
              environment.
            </p>
          </div>

          {/* CTAs */}
          <div className={`${fade("delay-200")} flex flex-col sm:flex-row items-center justify-center gap-4 pt-2`}>
            <a
              href="#consultation-form"
              id="hero-cta-consultation"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white font-black rounded-xl shadow-xl shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all text-sm uppercase tracking-wide"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#consultation-form"
              id="hero-cta-media-kit"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#FF004F]/50 text-white font-bold rounded-xl backdrop-blur-md transition-all text-sm uppercase tracking-wide"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <Download className="w-4 h-4 text-[#FF004F]" />
              <span>Download Media Kit</span>
            </a>
          </div>
        </div>

        {/* ── Statistics grid ──────────────────────────────────────────────── */}
        <div className={`${fade("delay-300")} mt-20 pt-12 border-t border-white/8`}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`group relative p-5 sm:p-6 rounded-2xl ${stat.glow} border ${stat.border} hover:border-opacity-60 bg-[#080D1A]/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 text-center`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${stat.glow} border ${stat.border} flex items-center justify-center mx-auto mb-3 ${stat.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div
                    className={`text-2xl sm:text-3xl font-black ${stat.color}`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                    {stat.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
