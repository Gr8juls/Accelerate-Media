"use client";

import React from "react";
import {
  Users,
  Clock,
  Smartphone,
  Eye,
  CheckCircle2,
  XCircle,
  Briefcase,
  GraduationCap,
  ShoppingBag,
  Building,
} from "lucide-react";

const AUDIENCE_SEGMENTS = [
  {
    title: "Young Professionals",
    share: "38%",
    desc: "Salaried workforce commuting daily between residential zones and Kigali's financial and business centers.",
    icon: Briefcase,
    color: "text-[#FF004F]",
    bg: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/30",
  },
  {
    title: "University & College Students",
    share: "26%",
    desc: "Tech-savvy youth commuting to campus hubs in Remera, Kicukiro, and Gikondo — prime for digital services.",
    icon: GraduationCap,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
  },
  {
    title: "Everyday Consumers & Shoppers",
    share: "24%",
    desc: "Active households heading to Kimironko, Nyarugenge, and commercial retail malls ready for purchase decisions.",
    icon: ShoppingBag,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
  },
  {
    title: "Entrepreneurs & Business Owners",
    share: "12%",
    desc: "SME operators and business travelers moving between commercial corridors and regional transport terminals.",
    icon: Building,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
  },
];

export default function LandingAudience() {
  return (
    <section id="our-audience" className="py-24 md:py-36 bg-[#060913] relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            Audience Demographics
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Our Audience
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            A captive, mobile-first audience commuting across Kigali every day. 
            Unlike fleeting billboards or skippable social ads, passengers are relaxed, 
            seated, and engaged throughout their journey.
          </p>
        </div>

        {/* ─── Demographic Stat Cards (Global Media Style Rounded-[2rem]) ─ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCE_SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.title}
                className="p-8 rounded-[2rem] bg-[#0A0F1D]/80 border border-white/10 hover:border-white/30 transition-all duration-500 space-y-6 flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-2xl backdrop-blur-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-13 h-13 rounded-2xl ${seg.bg} border ${seg.border} ${seg.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {seg.share}
                    </span>
                  </div>

                  <h3
                    className="text-lg font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {seg.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {seg.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 text-[11px] text-slate-300 font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>High Purchase Receptivity</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── The Captive Advantage: Comparison Grid ─────────────────── */}
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-[#0A0F1D]/90 border border-white/10 space-y-10 backdrop-blur-xl shadow-2xl">
          <div className="text-center space-y-2">
            <span className="text-[#FF004F] text-xs font-black uppercase tracking-widest">
              Performance Benchmark
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              The Captive Audience Advantage
            </h3>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              How in-bus digital screens outperform traditional outdoor and digital marketing channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* In-Bus Digital (Winner) */}
            <div className="p-8 rounded-[2rem] bg-[#FF004F]/15 border-2 border-[#FF004F] space-y-5 relative shadow-[0_15px_40px_rgba(255,0,79,0.2)]">
              <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-[#FF004F] text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                Unmatched Attention
              </div>
              <div className="text-xl font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                In-Bus Digital Screens
              </div>
              <ul className="space-y-3.5 text-xs text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                  <span><strong>45–90 mins</strong> average captive journey</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                  <span><strong>0% Skip Rate:</strong> Non-skippable digital video</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                  <span><strong>84% Recall:</strong> High repetition during commute</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                  <span><strong>Direct Action:</strong> Instant QR code scanning</span>
                </li>
              </ul>
            </div>

            {/* Highway Billboards */}
            <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 space-y-5">
              <div className="text-xl font-black text-slate-400 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Roadside Billboards
              </div>
              <ul className="space-y-3.5 text-xs text-slate-400">
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span><strong>2–3 seconds</strong> glance time at high speed</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Static images only — no video motion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>High production &amp; printing replacement costs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>No direct engagement or verified play logs</span>
                </li>
              </ul>
            </div>

            {/* Social Media Feed Ads */}
            <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 space-y-5">
              <div className="text-xl font-black text-slate-400 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Social Media Feed Ads
              </div>
              <ul className="space-y-3.5 text-xs text-slate-400">
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span><strong>1.2 seconds</strong> average feed scroll dwell time</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span><strong>82% Swiped Away</strong> or blocked by ad-blockers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Rising CPM costs with fierce feed clutter</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Audio muted by default on 85% of devices</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
