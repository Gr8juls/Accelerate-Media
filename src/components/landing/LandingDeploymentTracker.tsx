"use client";

import React from "react";
import { CheckCircle2, Clock, Activity, Rocket, Sparkles } from "lucide-react";

interface Milestone {
  phase: string;
  title: string;
  desc: string;
  status: "completed" | "in-progress" | "upcoming";
  statusText: string;
  badgeColor: string;
  icon: React.ElementType;
}

const MILESTONES: Milestone[] = [
  {
    phase: "Milestone 01",
    title: "1080p Hardware Lab Testing",
    desc: "Commercial high-brightness transit displays shock-tested, vibration-checked, and color-calibrated for passenger cabin visibility.",
    status: "completed",
    statusText: "Completed & Verified",
    badgeColor: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    icon: CheckCircle2,
  },
  {
    phase: "Milestone 02",
    title: "Bus Fleet Concessions & Mounting",
    desc: "Transit cabin integration and eye-level mounting agreements finalized across Kigali's key public transit operators.",
    status: "in-progress",
    statusText: "Finalizing Fleet Mounts",
    badgeColor: "bg-[#FF004F]/10 border-[#FF004F]/30 text-[#FF004F]",
    icon: Clock,
  },
  {
    phase: "Milestone 03",
    title: "GPS Telemetry & Playback Cloud",
    desc: "Real-time automated proof-of-play cloud sync and route geo-fencing road-tested on Nyabugogo and Airport Road corridors.",
    status: "in-progress",
    statusText: "Active Road-Testing",
    badgeColor: "bg-amber-500/10 border-amber-500/30 text-amber-400",
    icon: Activity,
  },
  {
    phase: "Milestone 04",
    title: "Phase 1 Commercial Go-Live",
    desc: "Official network switch-on. Founding brand partners on the waitlist begin scheduled passenger loop broadcast with locked pilot pricing.",
    status: "upcoming",
    statusText: "Phase 1 Launch",
    badgeColor: "bg-white/10 border-white/20 text-slate-300",
    icon: Rocket,
  },
];

export default function LandingDeploymentTracker() {
  return (
    <section className="py-24 md:py-32 bg-[#050810] relative overflow-hidden border-t border-white/[0.08]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[350px] bg-[#FF004F]/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* Section Header — Rushcart Style */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FF004F]" />
            <span>Deployment Roadmap</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[0.94]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Where we stand before day one.
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            A transparent, live look at our Phase 1 hardware deployment, fleet installations, and telemetry road-testing across Kigali.
          </p>
        </div>

        {/* 4 Milestones Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((m, idx) => {
            const Icon = m.icon;
            const isCompleted = m.status === "completed";
            const isCurrent = m.status === "in-progress";

            return (
              <article
                key={m.phase}
                className={`p-7 rounded-[22px] border flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 ${
                  isCurrent
                    ? "bg-[#0A0F1C] border-[#FF004F]/40 shadow-xl shadow-black/60 relative overflow-hidden"
                    : isCompleted
                    ? "bg-[#0A0F1C] border-white/10 hover:border-white/20"
                    : "bg-[#080C16] border-white/[0.06] opacity-80"
                }`}
              >
                {/* Active indicator bar */}
                {isCurrent && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF004F] to-amber-500" />
                )}

                <div className="space-y-4">
                  {/* Top Row: Phase + Status Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {m.phase}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 ${m.badgeColor}`}>
                      <Icon className="w-3 h-3" />
                      <span>{m.statusText}</span>
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white tracking-tight leading-snug"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {m.title}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                {/* Bottom Step Indicator */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Step {idx + 1} of 4</span>
                  {isCompleted && <span className="text-emerald-400 font-bold">100% Ready</span>}
                  {isCurrent && <span className="text-[#FF004F] font-bold">In Progress</span>}
                  {!isCompleted && !isCurrent && <span>Scheduled</span>}
                </div>
              </article>
            );
          })}
        </div>

        {/* Category Exclusivity Notice — Key B2B Differentiator */}
        <div className="p-7 sm:p-8 rounded-[24px] bg-gradient-to-r from-[#0e1424] via-[#0A0F1C] to-[#080C16] border border-[#FF004F]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF004F]">
              <Sparkles className="w-4 h-4" />
              <span>Category Exclusivity Policy</span>
            </div>
            <h4
              className="text-lg sm:text-xl font-bold text-white"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Only 1 exclusive brand per industry sector during Phase 1.
            </h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              To guarantee dominant share of voice, only one major brand per category (e.g. 1 Bank, 1 Telco, 1 FMCG brand) is permitted into the launch broadcast loop. Waitlist order reserves category priority.
            </p>
          </div>

          <a
            href="#join"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-[#FF004F]/30 shrink-0 transition-all cursor-pointer"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Lock Category Priority</span>
          </a>
        </div>

      </div>
    </section>
  );
}
