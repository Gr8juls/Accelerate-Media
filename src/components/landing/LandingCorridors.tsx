"use client";

import React, { useState } from "react";
import { MapPin, Users, Clock, ArrowRight, Bus } from "lucide-react";

interface Corridor {
  id: string;
  name: string;
  tag: string;
  dailyPassengers: string;
  avgDwell: string;
  profile: string;
  highlights: string[];
}

const CORRIDORS: Corridor[] = [
  {
    id: "cbd-nyabugogo",
    name: "Nyabugogo & CBD Arteries",
    tag: "Highest Density Route",
    dailyPassengers: "135,000+",
    avgDwell: "55 minutes",
    profile: "Salaried workforce, wholesale merchants, traders, and daily commuters connecting Kigali's central transport hub to the Downtown commercial district.",
    highlights: ["Nyabugogo Interchange", "Downtown CBD", "Nyarugenge Market", "City Valley"],
  },
  {
    id: "airport-remera",
    name: "Airport Road & Remera Hub",
    tag: "High-Income / Corporate",
    dailyPassengers: "95,000+",
    avgDwell: "45 minutes",
    profile: "Corporate professionals, financial services personnel, NGO staff, and international travelers traversing the Kigali International Airport and Kigali Arena corridors.",
    highlights: ["Kigali Heights / KBC", "Airport Road", "Remera Bus Park", "Kigali Arena & Stadium"],
  },
  {
    id: "kicukiro-centre",
    name: "Kicukiro Centre & Sonatubes",
    tag: "Residential & Tech Corridor",
    dailyPassengers: "80,000+",
    avgDwell: "50 minutes",
    profile: "Tech specialists, university students, civil service employees, and suburban families traveling between residential Kicukiro and the central business district.",
    highlights: ["Sonatubes Interchange", "Kicukiro Centre", "IPRC Kigali", "Rwandex Commercial Strip"],
  },
  {
    id: "intercity-provinces",
    name: "Kigali to Northern & Western Hubs",
    tag: "Long-Haul Captive Route",
    dailyPassengers: "45,000+",
    avgDwell: "120+ minutes",
    profile: "Inter-district business travelers, cross-border traders, and tourists riding long-distance coaches between Kigali, Musanze, and Rubavu with over 2 hours of seated dwell time.",
    highlights: ["Kigali to Musanze", "Rubavu / Gisenyi Gateway", "Muhanga & Southern Route"],
  },
];

export default function LandingCorridors() {
  const [activeId, setActiveId] = useState<string>("cbd-nyabugogo");
  const active = CORRIDORS.find((c) => c.id === activeId) ?? CORRIDORS[0];

  return (
    <section id="corridors" className="py-24 md:py-32 bg-[#030609] relative overflow-hidden border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* Section Header */}
        <div className="max-w-2xl space-y-4">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase block"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Phase 1 Transit Corridors
          </span>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[0.94]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Where your commercial travels.
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Select a priority Kigali corridor to see verified commuter passenger footfall, average seated dwell times, and audience demographics.
          </p>
        </div>

        {/* Corridor Tabs + Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Corridor Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {CORRIDORS.map((c) => {
              const isSelected = activeId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={`w-full p-5 rounded-[20px] text-left transition-all duration-200 border cursor-pointer flex flex-col space-y-1.5 ${
                    isSelected
                      ? "bg-[#0A0F1C] border-[#FF004F] shadow-lg shadow-[#FF004F]/10 scale-[1.01]"
                      : "bg-white/[0.02] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FF004F]">
                      {c.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{c.avgDwell}</span>
                  </div>

                  <div className="text-base font-bold text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {c.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Corridor Deep-Dive Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-[26px] bg-[#0A0F1C] border border-white/[0.12] shadow-2xl shadow-black/80 space-y-8 animate-fadeIn">

              {/* Title & Badge */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] text-xs font-black uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{active.tag}</span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-black text-white tracking-tight"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {active.name}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
                  {active.profile}
                </p>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Users className="w-4 h-4 text-[#FF004F]" />
                    <span>Daily Passenger Footfall</span>
                  </div>
                  <div
                    className="text-2xl sm:text-3xl font-black text-white pt-1"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {active.dailyPassengers}
                  </div>
                  <div className="text-[11px] text-slate-500">Seated commuter trips daily</div>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Average Dwell Time</span>
                  </div>
                  <div
                    className="text-2xl sm:text-3xl font-black text-white pt-1"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {active.avgDwell}
                  </div>
                  <div className="text-[11px] text-slate-500">Continuous eye-level dwell</div>
                </div>
              </div>

              {/* Key Landmark Stops */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Key Transit Landmarks Traversed:
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-slate-200"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action row */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  <span className="text-white font-bold">Phase 1 Allocation:</span> Limited to 5 loops per hour
                </div>

                <a
                  href="#join"
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FF004F] hover:text-white transition-colors"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Reserve this corridor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
