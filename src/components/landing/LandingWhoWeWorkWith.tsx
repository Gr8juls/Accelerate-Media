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
    desc: "Drive subscriber acquisition, 4G/5G data package adoption, smartphone sales, and mobile money transactions across all commuter brackets.",
  },
  {
    id: "banking",
    label: "Banking & FinTech",
    icon: Landmark,
    brands: ["Commercial Banking Groups", "Digital Banking & Wallets", "Microfinance & SME Lending", "Insurance & Asset Management"],
    desc: "Reach salaried employees and growing SME owners during their daily journey — right when financial planning and spending decisions occur.",
  },
  {
    id: "fmcg",
    label: "FMCG & Consumer Goods",
    icon: ShoppingBag,
    brands: ["Beverages & Breweries", "Dairy & Packaged Foods", "Personal Care & Hygiene", "Retail & Supermarket Chains"],
    desc: "Spark immediate retail demand as commuters travel toward supermarkets, neighborhood trading centers, and weekend social hubs.",
  },
  {
    id: "public",
    label: "Public Sector & Civic",
    icon: Building2,
    brands: ["Government & Civic Agencies", "Tourism & Cultural Initiatives", "Public Health & Safety", "Trade & Economic Development"],
    desc: "Broadcast nationwide public health advisories, civic updates, road safety campaigns, and major cultural festivals with zero waste reach.",
  },
];

export default function LandingWhoWeWorkWith() {
  const [activeSector, setActiveSector] = useState(SECTORS[0].id);
  const current = SECTORS.find((s) => s.id === activeSector) || SECTORS[0];

  return (
    <section id="who-we-work-with" className="py-24 md:py-36 bg-[#080D1D] relative overflow-hidden">
      {/* Glows (Radial gradient, 0 blur) */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(255,0,79,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em]">
            Advertisers &amp; Sectors
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Who We Work With
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            From national telecommunications giants and premier commercial banks to fast-moving
            consumer brands and civic institutions, Rwanda&apos;s leading organizations choose 
            Accelerate Media to move their message across Kigali.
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
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-[#0C1224] border border-white/10 space-y-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                SECTOR FLIGHTING BLUEPRINT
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
                  Verified GPS Broadcast Logs
                </span>
                <span className="flex items-center gap-2 text-white font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Morning &amp; Evening Rush Hour Weighting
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
              100% Verified Playback
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every broadcast is logged electronically with exact timestamps and vehicle route verification.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-[#0A0E1C] border border-white/10 space-y-3 hover:border-white/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
              <Radio className="w-6 h-6" />
            </div>
            <div className="text-base font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Rapid 24-48h Deployment
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Launch time-sensitive campaigns, weekend product promotions, and emergency notices rapidly.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] bg-[#0A0E1C] border border-white/10 space-y-3 hover:border-white/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="text-base font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Tailored Route Allocation
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Target exact demographic zones and corporate corridors aligned with your brand objectives.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
