"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const SECTORS = [
  {
    id: "finance",
    tag: "Finance & FinTech",
    title: "Banks & Financial Services",
    desc: "Reach salaried workers and SME owners during their daily commute — at the moment they think about money.",
    bullets: ["Mobile banking adoption", "SME loan campaigns", "Mobile money awareness"],
    primaryImage: "/industry/banking.jpg",
    secondaryImage: "/industry/finance-commuter.jpg",
    accentColor: "from-blue-500/20",
    tagColor: "bg-blue-500/10 border-blue-500/25 text-blue-300",
  },
  {
    id: "telecoms",
    tag: "Telco & Mobile",
    title: "Telecoms & Digital Services",
    desc: "Drive subscriptions for data packages, mobile money, and smartphone promotions across all income levels.",
    bullets: ["Data package upsells", "Smartphone launches", "Digital service onboarding"],
    primaryImage: "/industry/telecoms.jpg",
    secondaryImage: "/bus-interior-screen.jpg",
    accentColor: "from-cyan-500/20",
    tagColor: "bg-cyan-500/10 border-cyan-500/25 text-cyan-300",
  },
  {
    id: "fmcg",
    tag: "Consumer Goods",
    title: "FMCG & Retail Brands",
    desc: "Build purchase intent as passengers travel toward shopping hubs, markets, and commercial districts.",
    bullets: ["New product launches", "Retail pull campaigns", "Brand awareness at scale"],
    primaryImage: "/industry/retail.jpg",
    secondaryImage: "/kigali-bus-fleet.jpg",
    accentColor: "from-amber-500/20",
    tagColor: "bg-amber-500/10 border-amber-500/25 text-amber-300",
  },
  {
    id: "civic",
    tag: "Civic & NGOs",
    title: "Government & Public Awareness",
    desc: "Deliver public health, road safety, and civic messaging with mass reach and verified broadcast logs.",
    bullets: ["Public health campaigns", "Road safety messaging", "Community awareness"],
    primaryImage: "/industry/civic.jpg",
    secondaryImage: "/kigali-skyline-aerial.jpg",
    accentColor: "from-emerald-500/20",
    tagColor: "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
  },
];

export default function LandingBrands() {
  const [activeId, setActiveId] = useState<string>(SECTORS[0].id);
  const active = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0];

  return (
    <section id="industries" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF004F]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-14">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-5 max-w-xl">
            <span
              className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Target Sectors
            </span>
            <h2
              className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-[0.92]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Built for<br />
              <span className="text-[#FF004F]">every industry.</span>
            </h2>
          </div>
          <a
            href="#enquire"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-white/20 hover:border-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:text-[#FF004F] transition-all shrink-0"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Discuss Your Sector
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap gap-2">
          {SECTORS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                activeId === s.id
                  ? "bg-[#FF004F] border-[#FF004F] text-white shadow-lg shadow-[#FF004F]/25"
                  : "bg-white/[0.04] border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {s.tag}
            </button>
          ))}
        </div>

        {/* Active sector panel */}
        <div
          key={active.id}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
        >
          {/* Image mosaic */}
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[420px]">
            {/* Primary image — tall left */}
            <div className="row-span-2 rounded-2xl overflow-hidden relative border border-white/[0.07]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.primaryImage}
                alt={active.title}
                className="w-full h-full object-cover object-top"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${active.accentColor} via-transparent to-transparent`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
            </div>

            {/* Secondary image — top right */}
            <div className="rounded-2xl overflow-hidden relative border border-white/[0.07]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.secondaryImage}
                alt={`${active.title} — in-bus context`}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Stat tile — bottom right */}
            <div className="rounded-2xl bg-[#0A0F1C] border border-white/[0.07] p-5 flex flex-col justify-between">
              <span className={`self-start px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${active.tagColor}`}>
                {active.tag}
              </span>
              <div>
                <div
                  className="text-3xl font-black text-white leading-none"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  500+
                </div>
                <div className="text-xs text-slate-400 mt-1">Contracted buses reaching this audience daily</div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="flex flex-col space-y-7 lg:pt-2">
            <span className={`self-start px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider ${active.tagColor}`}>
              {active.tag}
            </span>

            <div className="space-y-4">
              <h3
                className="text-3xl sm:text-4xl font-black text-white leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {active.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {active.desc}
              </p>
            </div>

            {/* Bullet points */}
            <ul className="space-y-3">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm text-slate-300">
                  <ChevronRight className="w-4 h-4 text-[#FF004F] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            {/* All-sectors mini-grid */}
            <div className="pt-4 border-t border-white/[0.06]">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">
                All Sectors We Serve
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SECTORS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveId(s.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold border transition-all cursor-pointer ${
                      activeId === s.id
                        ? "bg-[#FF004F]/10 border-[#FF004F]/40 text-[#FF004F]"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeId === s.id ? "bg-[#FF004F]" : "bg-slate-600"}`} />
                    {s.tag}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#enquire"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#FF004F] hover:bg-[#e0003f] text-white text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-[#FF004F]/25 w-fit"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Enquire for This Sector
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

