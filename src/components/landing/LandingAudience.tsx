"use client";

import React from "react";
import { GraduationCap, Briefcase, Heart, Building2, ArrowRight } from "lucide-react";

const SEGMENTS = [
  {
    id: "students",
    label: "Students",
    desc: "University students and school-going youth commuting daily across Kigali's education corridors.",
    icon: GraduationCap,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "border-cyan-500/25",
  },
  {
    id: "young-professionals",
    label: "Young Professionals",
    desc: "Ambitious early-career individuals travelling between residential areas and Kigali's business hubs.",
    icon: Briefcase,
    color: "text-[#FF004F]",
    glow: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/25",
  },
  {
    id: "families",
    label: "Families",
    desc: "Households commuting for shopping, errands, and leisure — a high-value consumer segment.",
    icon: Heart,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10",
    border: "border-emerald-500/25",
  },
  {
    id: "business-travellers",
    label: "Business Travellers",
    desc: "Decision-makers and corporate travellers using public transit between Kigali's commercial districts.",
    icon: Building2,
    color: "text-amber-400",
    glow: "bg-amber-500/10",
    border: "border-amber-500/25",
  },
];

export default function LandingAudience() {
  return (
    <section id="audience" className="py-24 md:py-32 bg-[#0A0F1C] relative overflow-hidden">
      {/* Glow accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[160px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF004F]/5 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
              Our Audience
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              A Large, Diverse &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
                Engaged Audience
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              A large, diverse and engaged audience of daily commuters across Kigali and beyond.
            </p>
          </div>

          <div className="lg:col-span-7">
            {/* Supporting message callout */}
            <div className="p-7 rounded-2xl bg-gradient-to-br from-[#0D1424] to-[#111B30] border border-[#FF004F]/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#FF004F]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-1 flex-shrink-0 h-full bg-gradient-to-b from-[#FF004F] to-[#FF004F]/10 rounded-full self-stretch min-h-[80px]" />
                  <div className="space-y-3">
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                      Commuters spend meaningful time on board in a focused and distraction-free
                      environment, giving brands the opportunity to{" "}
                      <span className="text-white font-bold">build awareness</span>,{" "}
                      <span className="text-white font-bold">influence decisions</span> and{" "}
                      <span className="text-white font-bold">drive action</span>.
                    </p>
                    <a
                      href="#consultation-form"
                      className="inline-flex items-center gap-2 text-[#FF004F] text-xs font-bold uppercase tracking-wider hover:gap-3 transition-all"
                    >
                      <span>Reach This Audience</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audience segment cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.id}
                className={`group p-6 rounded-2xl bg-[#0D1424] border ${seg.border} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 shadow-lg`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${seg.glow} border ${seg.border} flex items-center justify-center ${seg.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  className="text-base font-black text-white mb-2"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {seg.label}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{seg.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
