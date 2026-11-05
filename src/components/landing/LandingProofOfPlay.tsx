"use client";

import React from "react";
import {
  ShieldCheck,
  Server,
  FileCheck,
  Radio,
  Clock,
  MapPin,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const VERIFICATION_PILLARS = [
  {
    icon: <Radio className="w-6 h-6 text-[#FF004F]" />,
    title: "GPS-Tagged Playback Logs",
    description:
      "Every single broadcast impression is logged with microsecond precision, vehicle route ID, and real-time transit telemetry.",
    badge: "100% Real-Time",
  },
  {
    icon: <FileCheck className="w-6 h-6 text-[#FF004F]" />,
    title: "Executive Audit Reports",
    description:
      "Weekly and monthly post-campaign performance statements delivered directly to your media agency or marketing director.",
    badge: "Audit-Ready PDF",
  },
  {
    icon: <Server className="w-6 h-6 text-[#FF004F]" />,
    title: "Cloud OTA Deployment",
    description:
      "Schedule promotional swaps, time-sensitive offers, or daypart variations remotely over our encrypted 4G/5G transit cloud.",
    badge: "< 2h Creative Swap",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#FF004F]" />,
    title: "Commercial-Grade Hardware",
    description:
      "Automotive-grade 21.5\" FHD displays with anti-glare coatings, wide-angle viewing, and vibration-proof stabilization.",
    badge: "99.8% Fleet Uptime",
  },
];

export default function LandingProofOfPlay() {
  return (
    <section id="proof-of-play" className="py-24 md:py-32 bg-[#050812] relative overflow-hidden border-t border-white/[0.08]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF004F]/08 rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header ─── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF004F]" />
            Enterprise Verification
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Verified Playback. Zero Guesswork.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Unlike static outdoor billboards where viewing is estimated, every commercial on the Accelerate Media network is digitally tracked, timestamped, and verified by automated cloud telemetry.
          </p>
        </div>

        {/* ─── 4 Pillars Grid ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VERIFICATION_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 rounded-[2.5rem] bg-[#0A0E1D] border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-white/[0.06] border border-white/10 w-fit group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
                    {pillar.badge}
                  </span>
                </div>

                <h3
                  className="text-lg font-black text-white uppercase leading-snug"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {pillar.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 text-[10px] font-bold text-[#FF004F] uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3" />
                <span>Verified Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* ─── Reassurance Banner ─── */}
        <div className="p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-r from-white/[0.05] via-white/[0.08] to-white/[0.03] border border-white/15 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h4
              className="text-xl font-black text-white uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Need a live physical hardware demonstration?
            </h4>
            <p className="text-xs text-slate-300 max-w-xl">
              We invite brand marketing teams, media planners, and agency directors to test video spots on our physical transit displays before campaign launch.
            </p>
          </div>

          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%20Rwanda%2C%20I%20would%20like%20to%20request%20a%20hardware%20screen%20demonstration%20for%20our%20brand."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer shadow-lg"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Request Screen Demo
          </a>
        </div>

      </div>
    </section>
  );
}
