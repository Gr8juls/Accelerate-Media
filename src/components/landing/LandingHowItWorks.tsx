"use client";

import React from "react";
import { Search, MapPin, Wand2, Rocket, BarChart2, TrendingUp, ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    desc: "Understanding campaign objectives, audience and requirements. We take the time to understand your brand, goals, and target commuter segments.",
    icon: Search,
    color: "text-[#FF004F]",
    glow: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/30",
  },
  {
    number: "02",
    title: "Route Planning",
    desc: "Selecting the most relevant routes and coverage zones based on your audience profile, campaign objective, and geographic priorities.",
    icon: MapPin,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "border-cyan-500/25",
  },
  {
    number: "03",
    title: "Creative Optimisation",
    desc: "Preparing content for in-bus digital screens. We help optimise your creative assets for maximum impact in the in-bus environment.",
    icon: Wand2,
    color: "text-purple-400",
    glow: "bg-purple-500/10",
    border: "border-purple-500/25",
  },
  {
    number: "04",
    title: "Launch",
    desc: "Campaign goes live across selected routes. Your brand message begins broadcasting to thousands of daily commuters on day one.",
    icon: Rocket,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10",
    border: "border-emerald-500/25",
  },
  {
    number: "05",
    title: "Monitor & Report",
    desc: "Performance reporting and campaign insights. We provide transparent data on reach, dwell time, and campaign delivery across all routes.",
    icon: BarChart2,
    color: "text-amber-400",
    glow: "bg-amber-500/10",
    border: "border-amber-500/25",
  },
  {
    number: "06",
    title: "Flex & Scale",
    desc: "Extend or optimise campaigns based on results. We continuously refine your campaign, adding routes or adjusting creative to maximise performance.",
    icon: TrendingUp,
    color: "text-rose-400",
    glow: "bg-rose-500/10",
    border: "border-rose-500/25",
  },
];

export default function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#0A0F1C] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-[#FF004F]/4 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/4 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
            How It Works
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            From Brief to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
              Live Campaign
            </span>{" "}
            in 6 Steps
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A simple, structured process designed to get your brand in front of
            thousands of commuters — quickly and effectively.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === STEPS.length - 1;
            return (
              <div
                key={step.number}
                className={`group relative p-7 rounded-2xl bg-[#0D1424] border ${step.border} hover:border-opacity-70 hover:bg-[#111B30] transition-all duration-300 shadow-lg hover:-translate-y-1 overflow-hidden`}
              >
                {/* Background glow on hover */}
                <div
                  className={`absolute -top-8 -right-8 w-32 h-32 ${step.glow} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 space-y-4">
                  {/* Number + icon row */}
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-mono font-black text-slate-600 tracking-wider"
                    >
                      {step.number}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-xl ${step.glow} border ${step.border} flex items-center justify-center ${step.color} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg font-black text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{step.desc}</p>

                  {/* Connector arrow (not on last) */}
                  {!isLast && (
                    <div className={`pt-2 flex items-center gap-1.5 ${step.color} text-[10px] font-bold uppercase tracking-wider opacity-50 group-hover:opacity-100 transition-opacity`}>
                      <span>Next</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href="#consultation-form"
            id="how-it-works-cta"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white font-black rounded-xl shadow-xl shadow-[#FF004F]/35 hover:shadow-[#FF004F]/55 transition-all text-sm uppercase tracking-wide"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Start Your Campaign</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
