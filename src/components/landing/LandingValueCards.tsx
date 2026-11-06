"use client";

import React from "react";
import { Users, MapPin, ShieldCheck, ArrowRight } from "lucide-react";

export default function LandingValueCards() {
  return (
    <section id="network" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* Section Header — Rushcart Style Eyebrow + Large Headline */}
        <div className="max-w-2xl space-y-4">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            What We Broadcast
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[0.94]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Reach commuters where their attention actually lives.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Not a 2-second billboard glance. A seated, uninterrupted commute across Kigali’s busiest economic corridors.
          </p>
        </div>

        {/* 3 Rhythmic Tinted Cards — Direct Rushcart Inspiration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1: Paper White / High Contrast Card */}
          <article className="p-8 sm:p-9 rounded-[24px] bg-white text-[#0F0F0F] flex flex-col justify-between shadow-2xl space-y-8 group transition-all duration-300 hover:-translate-y-1">
            <div className="space-y-4">
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-neutral-500">
                Captive Audience
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-[#0F0F0F]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                45 to 120 minutes with nowhere else to look.
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                A commuter seated in Kigali traffic cannot install an ad-blocker, open a new browser tab, or swipe past your brand in 1.2 seconds. Real, non-skippable dwell time.
              </p>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-neutral-800">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Users className="w-4 h-4 text-[#FF004F]" />
                <span>Zero Skip Rate</span>
              </div>
              <span className="text-xs font-black text-[#FF004F]">01</span>
            </div>
          </article>

          {/* Card 2: Deep Night / Charcoal Card */}
          <article className="p-8 sm:p-9 rounded-[24px] bg-[#0A0F1C] border border-white/[0.1] text-white flex flex-col justify-between shadow-2xl space-y-8 group transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
            <div className="space-y-4">
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-slate-400">
                Prime Kigali Corridors
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                From Nyabugogo to Remera, Airport Road to CBD.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connecting with Kigali&apos;s daily workforce, salaried professionals, university students, and shoppers traveling through the city&apos;s highest-spend commercial corridors.
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-slate-300">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-[#FF004F]" />
                <span>Phase 1 Routes</span>
              </div>
              <span className="text-xs font-black text-[#FF004F]">02</span>
            </div>
          </article>

          {/* Card 3: Brand Red Card */}
          <article className="p-8 sm:p-9 rounded-[24px] bg-[#FF004F] text-white flex flex-col justify-between shadow-2xl shadow-[#FF004F]/20 space-y-8 group transition-all duration-300 hover:-translate-y-1">
            <div className="space-y-4">
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-white/80">
                Transparent Telemetry
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                GPS proof-of-play, not hopeful guesses.
              </h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                Every screen reports automated cloud playback counts, vehicle route timestamps, and verified commuter exposure. Pay with Corporate Mobile Money, Electronic Wire, or direct bank settlement.
              </p>
            </div>

            <div className="pt-4 border-t border-white/20 flex items-center justify-between text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>Verified Logs</span>
              </div>
              <span className="text-xs font-black text-white/90">03</span>
            </div>
          </article>

        </div>

      </div>
    </section>
  );
}
