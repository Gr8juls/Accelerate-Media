"use client";

import React from "react";
import { Eye, RotateCcw, MapPin, Zap } from "lucide-react";

const FEATURES = [
  {
    id: "high-attention",
    title: "High Attention",
    desc: "Captures audiences during their daily journeys. Passengers are seated, relaxed, and receptive — giving your brand their undivided focus for the entire ride.",
    icon: Eye,
    color: "text-[#FF004F]",
    glow: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/30",
    hoverBorder: "hover:border-[#FF004F]/60",
    number: "01",
  },
  {
    id: "repeated-exposure",
    title: "Repeated Exposure",
    desc: "Builds brand recognition through multiple impressions. Daily commuters encounter your message on every journey, creating powerful brand recall over time.",
    icon: RotateCcw,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "border-cyan-500/25",
    hoverBorder: "hover:border-cyan-500/50",
    number: "02",
  },
  {
    id: "targeted-coverage",
    title: "Targeted Coverage",
    desc: "Reach the right audiences across selected routes and areas. Choose the corridors that align with your audience profile and campaign objectives.",
    icon: MapPin,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    hoverBorder: "hover:border-emerald-500/50",
    number: "03",
  },
  {
    id: "built-for-action",
    title: "Built for Action",
    desc: "Drive measurable engagement with clear calls to action. Our network is engineered to convert attention into real business outcomes for your brand.",
    icon: Zap,
    color: "text-amber-400",
    glow: "bg-amber-500/10",
    border: "border-amber-500/25",
    hoverBorder: "hover:border-amber-500/50",
    number: "04",
  },
];

export default function LandingWhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#080C17] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF004F]/5 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
            Why Accelerate Media
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Four Reasons Brands{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
              Choose Us
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Accelerate Media delivers a unique combination of reach, attention, and measurable
            impact that no other advertising channel in Rwanda can match.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                className={`group relative p-8 rounded-2xl bg-[#0D1424] border ${f.border} ${f.hoverBorder} hover:bg-[#111B30] transition-all duration-300 overflow-hidden shadow-lg hover:-translate-y-1`}
              >
                {/* Background glow on hover */}
                <div
                  className={`absolute top-0 right-0 w-48 h-48 ${f.glow} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 space-y-5">
                  {/* Icon + number */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-xl ${f.glow} border ${f.border} flex items-center justify-center ${f.color} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono font-black text-slate-600">
                      {f.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-xl font-black text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {f.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
