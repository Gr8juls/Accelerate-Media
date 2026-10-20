"use client";

import React from "react";
import { Tv, Play, Zap, Users, ArrowRight } from "lucide-react";

const FORMATS = [
  {
    icon: Tv,
    code: "15s / 30s",
    title: "In-Bus Digital Screens",
    desc: "HD video placed in the front sightline of every seat. Looped throughout the journey — no skip, no scroll.",
  },
  {
    icon: Play,
    code: "30s / 60s",
    title: "Video Campaigns",
    desc: "Broadcast-quality commercials with full stereo audio — telling your brand story to a physically captive audience.",
  },
  {
    icon: Zap,
    code: "14–30 days",
    title: "Product Launch Blitz",
    desc: "Maximum frequency burst during your critical launch window. Saturate all corridors simultaneously.",
  },
  {
    icon: Users,
    code: "Ongoing",
    title: "Public Awareness",
    desc: "Government, health, and civic messaging reaching citizens across all socioeconomic groups and districts.",
  },
];

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27d%20like%20to%20know%20more%20about%20your%20advertising%20formats%20and%20pricing.`;

export default function LandingProduct() {
  return (
    <section id="product" className="py-24 md:py-32 bg-[#080C16] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-[#FF004F]/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* Header */}
        <div className="max-w-2xl space-y-5">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            The Product
          </span>
          <h2
            className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-[0.92]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            One screen.<br />
            <span className="text-[#FF004F]">Every seat.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            HD digital screens installed in the front of every bus — playing your ad on loop, 
            to a captive audience, for the entire journey.
          </p>
        </div>

        {/* Format cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FORMATS.map((fmt) => {
            const Icon = fmt.icon;
            return (
              <div
                key={fmt.title}
                className="group p-7 rounded-3xl bg-[#0A0F1C] border border-white/[0.07] hover:border-[#FF004F]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col space-y-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center group-hover:bg-[#FF004F] group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-2 flex-1">
                  <div className="text-[10px] font-mono font-bold text-[#FF004F] uppercase tracking-widest">{fmt.code}</div>
                  <h3
                    className="text-lg font-black text-white leading-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {fmt.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{fmt.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-white/[0.06]">
          <div>
            <div className="text-base font-bold text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Want rates &amp; availability?
            </div>
            <div className="text-sm text-slate-400 mt-1">We respond with a media pack within one business day.</div>
          </div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.69.46-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
            </svg>
            Request Media Pack
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
