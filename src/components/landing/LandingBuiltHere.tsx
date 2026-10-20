"use client";

import React from "react";
import { Compass, Eye, Sparkles } from "lucide-react";

export default function LandingBuiltHere() {
  return (
    <section className="py-24 md:py-32 bg-[#030609] relative overflow-hidden border-t border-white/[0.06]">
      {/* Subtle brand glow behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF004F]/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-14">

        {/* Section Header */}
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FF004F]" />
            <span>Built Here</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[0.95]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Made for a city on the move.
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Engineered specifically for Kigali’s daily commuting pulse and public transit topography.
          </p>
        </div>

        {/* 2 Wide Flat Cards — Matching Rushcart's "Built here" section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <article className="p-8 sm:p-10 rounded-[24px] bg-[#0A0F1C] border border-white/[0.08] hover:border-white/20 transition-all duration-300 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 text-[#FF004F] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-slate-400">
                Landmarks, not just GPS pins
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                “Nyabugogo to Kigali Heights, Kicukiro to Remera.”
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                We broadcast your commercial where Kigali&apos;s daily economy actually gathers and traverses. Route-level scheduling lets you deliver contextual messages based on morning rush or evening homeward journeys.
              </p>
            </div>
          </article>

          <article className="p-8 sm:p-10 rounded-[24px] bg-gradient-to-br from-[#0e1424] to-[#0A0F1C] border border-[#FF004F]/30 hover:border-[#FF004F]/60 transition-all duration-300 space-y-6 shadow-xl shadow-black/40">
            <div className="w-12 h-12 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-[#FF004F]">
                Attention that doesn&apos;t scroll away
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Zero skip buttons. Real seated recall.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Outdoor billboards pass in 2 seconds. Over 80% of digital ads are swiped past in under 2 seconds. In-bus high-definition displays turn commute transit time into high-recall brand engagement.
              </p>
            </div>
          </article>

        </div>

      </div>
    </section>
  );
}
