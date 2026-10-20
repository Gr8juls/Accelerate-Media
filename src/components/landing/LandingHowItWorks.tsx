"use client";

import React from "react";
import { MessageSquare, Target, Palette, Send, FileCheck } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: Target,
    title: "Reserve Your Corridor",
    desc: "Select your priority routes across Kigali and lock in introductory founding partner rates before public slots release.",
  },
  {
    num: "02",
    icon: Palette,
    title: "Hardware Simulation",
    desc: "Preview and optimize your 1080p video commercial on physical screen hardware in our Kigali demonstration room.",
  },
  {
    num: "03",
    icon: Send,
    title: "Broadcast On Day One",
    desc: "Your campaign airs across the bus fleet the moment Phase 1 launches, with audit-ready GPS proof-of-play.",
  },
];

export default function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#080C16] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FF004F]/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* Header */}
        <div className="max-w-xl space-y-5">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            How It Works
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[0.92]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Three steps from<br />
            <span className="text-[#FF004F]">waitlist to broadcast.</span>
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            How founding brand partners secure launch loop frequency before day one.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-[52px] left-[15%] right-[15%] h-px bg-white/[0.08]" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="group flex flex-col items-center text-center space-y-5"
                >
                  {/* Circle */}
                  <div className="relative">
                    <div className="w-[104px] h-[104px] rounded-full bg-[#0A0F1C] border border-white/[0.08] group-hover:border-[#FF004F]/60 group-hover:bg-[#FF004F]/5 flex flex-col items-center justify-center transition-all duration-300 shadow-lg">
                      <div className="text-[10px] font-mono font-bold text-[#FF004F] uppercase tracking-wider mb-1">
                        {step.num}
                      </div>
                      <Icon className="w-5 h-5 text-slate-400 group-hover:text-[#FF004F] transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3
                      className="text-sm font-black text-white group-hover:text-[#FF004F] transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-[160px] mx-auto">
                      {step.desc}
                    </p>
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
