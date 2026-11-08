"use client";

import React, { useState } from "react";
import {
  Building2,
  Radio,
  ShoppingBag,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const SECTORS = [
  {
    id: "telecom",
    label: "Telecom & Tech",
    icon: Radio,
    brands: ["Mobile Network Operators", "Fiber & Broadband Providers", "FinTech & Digital Payments", "Consumer Tech & Devices"],
    desc: "If your subscribers ride buses — and most of them do — you're not reaching them on a billboard they drive past at 60km/h. You reach them sitting down, phone in hand, inside the bus.",
  },
  {
    id: "banking",
    label: "Banking & FinTech",
    icon: Landmark,
    brands: ["Commercial Banking Groups", "Digital Banking & Wallets", "Microfinance & SME Lending", "Insurance & Asset Management"],
    desc: "The morning commute is when people think about money. Rent. Savings. That loan they've been putting off. You have 45 minutes of that headspace — use it.",
  },
  {
    id: "fmcg",
    label: "FMCG & Consumer Goods",
    icon: ShoppingBag,
    brands: ["Beverages & Breweries", "Dairy & Packaged Foods", "Personal Care & Hygiene", "Retail & Supermarket Chains"],
    desc: "Commuters heading toward Kimironko or Nyabugogo market pass your competitors every day. Make sure your brand is the one they're thinking about when they arrive.",
  },
  {
    id: "public",
    label: "Public Sector & Civic",
    icon: Building2,
    brands: ["Government & Civic Agencies", "Tourism & Cultural Initiatives", "Public Health & Safety", "Trade & Economic Development"],
    desc: "Public health messages, road safety campaigns, national events — there's no faster way to reach ordinary Kigali residents than the bus they take every single morning.",
  },
];

export default function LandingWhoWeWorkWith() {
  const [activeSector, setActiveSector] = useState(SECTORS[0].id);
  const current = SECTORS.find((s) => s.id === activeSector) || SECTORS[0];

  return (
    <section id="who-we-work-with" className="py-24 md:py-36 bg-[#080D1D] relative overflow-hidden">
      {/* Glows */}
      <div className="perf-blur-orb absolute bottom-0 right-1/4 w-96 h-96 bg-[#FF004F]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            Advertisers &amp; Sectors
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Built for brands<br />that move Kigali.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Telecom, banking, FMCG, government — the organizations that shape everyday life in Rwanda 
            are exactly who this network was designed for. If your customers take the bus, you belong here.
          </p>
        </div>

        {/* ─── Interactive Industry Pill Selector (Global Media Style) ─── */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SECTORS.map((sec) => {
            const Icon = sec.icon;
            const isActive = sec.id === activeSector;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSector(sec.id)}
                className={`px-6 py-3 min-h-[44px] rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-white text-black shadow-2xl scale-105"
                    : "bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border border-white/15"
                }`}
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <Icon className="w-4 h-4" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* ─── Active Sector Spotlight Card ───────────────────────────── */}
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-[#0C1224] border border-white/10 space-y-8 backdrop-blur-xl shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                What This Means For Your Sector
              </span>
              <h3
                className="text-3xl sm:text-4xl font-black text-white uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {current.label}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {current.desc}
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-5 text-xs text-slate-400">
                <span className="flex items-center gap-2 text-white font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  GPS-logged plays, every route
                </span>
                <span className="flex items-center gap-2 text-white font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Peak hour slots available
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {current.brands.map((brand) => (
                <div
                  key={brand}
                  className="group p-6 rounded-2xl bg-[#080D1A] border border-white/10 flex items-center justify-center text-center hover:border-[#FF004F]/60 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  <span
                    className="text-xs sm:text-sm font-black text-white uppercase tracking-wider group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {brand}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ─── Certified Flighting Guarantee ──────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          <div className="p-8 rounded-[2rem] bg-[#0A0E1C] border border-white/10 space-y-3 hover:border-white/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-base font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Every Play Logged
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              GPS timestamps, vehicle ID, route number. You&apos;ll know exactly when and where your ad ran.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-[#0A0E1C] border border-white/10 space-y-3 hover:border-white/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
              <Radio className="w-6 h-6" />
            </div>
            <div className="text-base font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Fast Turnaround
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload approved assets today, go live within 24–48 hours. No printing, no installation crew.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-[#0A0E1C] border border-white/10 space-y-3 hover:border-white/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="text-base font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Your Routes, Your Call
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              You choose which corridors to run. We&apos;ll tell you honestly which ones reach who you&apos;re after.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
