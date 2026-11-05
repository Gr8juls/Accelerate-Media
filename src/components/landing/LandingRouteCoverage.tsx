"use client";

import React from "react";
import Image from "next/image";
import KigaliRouteMap from "./KigaliRouteMap";
import {
  Globe,
  Target,
  Layers,
  Bus,
  CalendarDays,
  MapPin,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const STRATEGIC_COVERAGE_POINTS = [
  {
    icon: Globe,
    title: "City-Wide Exposure",
    desc: "Build brand visibility across Kigali's busy transport corridors.",
    tag: "Mass Visibility",
  },
  {
    icon: Target,
    title: "Targeted Reach",
    desc: "Focus campaigns on key commercial, residential and high-traffic areas.",
    tag: "High-Intent",
  },
  {
    icon: Layers,
    title: "Multiple Touchpoints",
    desc: "Reinforce brand messaging as commuters travel across the city.",
    tag: "Daily Frequency",
  },
  {
    icon: Bus,
    title: "Flexible Network Coverage",
    desc: "Scale campaigns across 10, 25, 50 or more buses.",
    tag: "Scalable Fleet",
  },
  {
    icon: CalendarDays,
    title: "Strategic Campaign Planning",
    desc: "Select suitable routes and deployment periods to maximise advertising opportunities.",
    tag: "Precision Timing",
  },
];

export default function LandingRouteCoverage() {
  return (
    <section id="route-coverage" className="py-24 md:py-36 bg-[#080D1D] relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">

        {/* ─── Part A: Connecting Brands Across Kigali + Aerial Image Showcase ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left: Client Narrative Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
              Route Coverage
            </div>

            <h2
              className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[0.98]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Connecting Brands<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF80A5]">
                Across Kigali
              </span>
            </h2>

            <div
              className="text-lg sm:text-xl font-bold text-slate-200 italic"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              &ldquo;Your Brand. Across the City.&rdquo;
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                Accelerate Media connects your brand with commuters across Kigali&apos;s
                public transport network, creating valuable opportunities to reach
                audiences throughout their daily journeys.
              </p>
              <p>
                From bustling commercial centres and residential neighbourhoods to
                major transport hubs, our network helps position your message where
                people live, work, shop and travel.
              </p>
              <p className="text-slate-400">
                We work closely with advertisers to develop tailored route coverage
                aligned with their target audiences, campaign objectives and marketing
                priorities.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <a
                href="#get-on-board"
                className="px-8 py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all duration-300 flex items-center gap-2"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Plan Your Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: High-Quality Aerial Image of Kigali (Client explicitly requested) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/15 shadow-2xl group">
              <Image
                src="/kigali-skyline-aerial.jpg"
                alt="Aerial view of Kigali, Rwanda — Accelerate Media Transit Network"
                width={700}
                height={500}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent opacity-90" />
              
              {/* Overlay Glass Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#FF004F] text-xs font-black uppercase tracking-widest">
                    <MapPin className="w-4 h-4" />
                    <span>Kigali Metropolitan Area</span>
                  </div>
                  <div
                    className="text-xl sm:text-2xl font-black text-white uppercase"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    High-Density Urban Corridors
                  </div>
                </div>

                <div className="hidden sm:block px-4 py-2 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 text-right">
                  <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    100%
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Capital Coverage
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Ambient Badge */}
            <div className="absolute -bottom-5 -left-5 p-5 rounded-2xl bg-[#0F172A]/90 border border-white/15 backdrop-blur-md shadow-2xl hidden sm:block">
              <div className="text-2xl font-black text-[#FF004F]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                850,000+
              </div>
              <div className="text-[10px] text-slate-300 uppercase font-bold tracking-wider mt-0.5">
                Daily Commuter Footprint
              </div>
            </div>
          </div>

        </div>

        {/* ─── Part B: Clean, Branded Kigali Route Map (Client explicitly requested) ─── */}
        <div className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Interactive Geography
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Tangible Transit Network Map
            </h3>
            <p className="text-sm text-slate-400">
              Explore real-time route corridors connecting Kigali&apos;s major economic, government, and retail hubs.
            </p>
          </div>

          {/* Interactive Map Component */}
          <KigaliRouteMap />
        </div>

        {/* ─── Part C: Strategic Route Coverage 5 Cards (Exact Client Copy) ─── */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Flighting Capabilities
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Strategic Route Coverage
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATEGIC_COVERAGE_POINTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group p-8 rounded-[2rem] bg-[#0A0F1E] border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(255,0,79,0.12)] space-y-5 flex flex-col justify-between ${
                    idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-13 h-13 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>

                    <h4
                      className="text-lg font-black text-white uppercase group-hover:text-[#FF004F] transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {item.title}
                    </h4>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-white transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#FF004F]" />
                    <span>Certified Kigali Route Inventory</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Part D: Punchline & Disclaimer (Exact Client Copy) ─── */}
        <div className="space-y-4 pt-4 text-center">
          <div
            className="text-2xl sm:text-4xl font-black text-white italic tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            &ldquo;Where Kigali Moves, Your Brand Moves With It.&rdquo;
          </div>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto italic">
            Campaign routes and bus allocations are tailored to advertiser objectives
            and confirmed subject to network availability.
          </p>
        </div>

      </div>
    </section>
  );
}
