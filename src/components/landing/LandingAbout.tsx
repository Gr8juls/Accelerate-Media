"use client";

import React from "react";
import { Bus, Monitor, ArrowRight, CheckCircle2 } from "lucide-react";

const VALUE_PROPS = [
  "Connect with daily commuters in a captive, distraction-free environment",
  "Increase brand visibility through repeated daily exposure",
  "Target strategic routes and audience segments",
  "Drive measurable engagement with clear calls to action",
  "Build brand recall through high-dwell-time screen placements",
];

export default function LandingAbout() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#080C17] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-[#FF004F]/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/4 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Story */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
              <Bus className="w-3.5 h-3.5" />
              About Accelerate Media
            </span>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Rwanda&apos;s First In-Bus{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
                Digital Advertising
              </span>{" "}
              Network
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Accelerate Media operates digital advertising screens inside public transport
              buses across Kigali and surrounding areas, enabling brands to reach thousands of
              commuters daily in a captive and distraction-free environment.
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We help businesses of all sizes — from local SMEs to national corporates — connect
              with their target audience on the move, building lasting brand recognition through
              consistent, high-quality exposure.
            </p>

            {/* Value props checklist */}
            <div className="space-y-3 pt-2">
              {VALUE_PROPS.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#consultation-form"
                className="inline-flex items-center gap-2 text-[#FF004F] text-sm font-black uppercase tracking-wider hover:gap-3 transition-all"
              >
                <span>Start Advertising Today</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#FF004F]/20 bg-gradient-to-br from-[#0D1424] to-[#111B30] p-8 shadow-2xl shadow-[#FF004F]/10">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF004F]/8 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                {/* Network stats */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "200+", label: "Buses in Network", color: "text-[#FF004F]" },
                    { value: "0%", label: "Skip Rate", color: "text-emerald-400" },
                    { value: "20–45", label: "Min Avg Dwell", color: "text-cyan-400" },
                    { value: "Daily", label: "Campaign Reach", color: "text-amber-400" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-xl bg-[#06090F]/80 border border-white/8 text-center"
                    >
                      <div
                        className={`text-2xl font-black ${stat.color}`}
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Feature highlight */}
                <div className="p-5 rounded-xl bg-[#FF004F]/8 border border-[#FF004F]/20 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white uppercase tracking-wider mb-1">
                      High-Definition Digital Screens
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Strategically positioned screens inside buses ensure every passenger
                      has a clear, unobstructed view of your brand message throughout
                      their journey.
                    </p>
                  </div>
                </div>

                {/* Live status */}
                <div className="flex items-center justify-between border-t border-white/8 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      NETWORK LIVE
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Kigali & Surrounding Areas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
