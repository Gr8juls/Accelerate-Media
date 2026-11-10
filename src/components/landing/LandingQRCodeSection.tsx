"use client";

import React from "react";
import Image from "next/image";
import {
  Globe,
  Smartphone,
  Users,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const QR_FEATURES = [
  {
    icon: Globe,
    title: "Drive Website Traffic",
    desc: "Route commuters instantly to dedicated promotional landing pages, e-commerce stores, or seasonal campaign microsites while they are seated.",
    color: "#FF0055",
    bg: "rgba(255,0,85,0.12)",
    border: "rgba(255,0,85,0.3)",
  },
  {
    icon: Smartphone,
    title: "Generate App Downloads",
    desc: "Direct commuters straight to Google Play or Apple App Store with zero search friction. Drive verified installs when commuters have time to onboard.",
    color: "#38BDF8",
    bg: "rgba(56,189,248,0.12)",
    border: "rgba(56,189,248,0.3)",
  },
  {
    icon: Users,
    title: "Capture Leads & Signups",
    desc: "Collect high-intent lead submissions, competition entries, loyalty registrations, and event RSVPs with frictionless mobile forms.",
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    border: "rgba(52,211,153,0.3)",
  },
  {
    icon: BarChart3,
    title: "Trackable Attribution & Analytics",
    desc: "Track exact scan times, route-by-route volume, commuter device types, and downstream conversions with custom UTM parameters.",
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    border: "rgba(251,191,36,0.3)",
  },
];

export default function LandingQRCodeSection() {
  return (
    <section
      id="qr-engagement"
      className="relative py-24 sm:py-32 bg-[#080C18] text-slate-100 overflow-hidden"
    >
      {/* ── Background Ambient Radial Glows (Hot-Pink & Cyan) ── */}
      <div
        className="absolute top-1/3 left-1/4 -translate-y-1/2 pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(255,0,85,0.14) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 pointer-events-none"
        style={{
          width: "450px",
          height: "450px",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* ── Section Header ── */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF0055]/10 border border-[#FF0055]/30 text-white text-xs font-black uppercase tracking-[0.25em]">
            <span className="w-2 h-2 rounded-full bg-[#FF0055] animate-pulse" />
            <span>Interactive Engagement</span>
          </div>

          <h2
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.05]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Turn Journeys into Action with{" "}
            <span className="text-[#FF0055]">QR Codes.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Bridge offline transit mobility with immediate online conversions. Seamlessly guide
            over 500,000 daily commuters from digital bus screens directly into your sales funnel.
          </p>
        </div>

        {/* ── Side-by-Side Grid Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ── Left Column (7 cols): Feature Action Cards ── */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QR_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="p-5 sm:p-6 rounded-2xl bg-[#0D1426] border border-white/10 hover:border-[#FF0055]/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg hover:shadow-2xl hover:shadow-[#FF0055]/10 flex flex-col justify-between"
                  >
                    <div>
                      {/* Top-Aligned Custom Icon */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                        style={{
                          backgroundColor: feat.bg,
                          border: `1px solid ${feat.border}`,
                          color: feat.color,
                        }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      <h3
                        className="text-base font-black text-white leading-snug mb-2 group-hover:text-[#FF0055] transition-colors"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {feat.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-[#FF0055] font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Instant Mobile Action</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Callout & CTA Strip */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FF0055]/15 via-white/[0.04] to-transparent border border-[#FF0055]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Ready to launch an interactive QR campaign?
                </div>
                <div className="text-xs text-slate-300">
                  Custom dynamic QR code creation and real-time scan analytics included in all packages.
                </div>
              </div>

              <a
                href="#get-on-board"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FF0055]/30 transition-all hover:scale-105 active:scale-95"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Plan Your Campaign</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ── Right Column (5 cols): In-Bus QR Screen Visual Mockup (Client Visual) ── */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.9)] shadow-[#FF0055]/20 bg-[#0A0E1A] group">
              
              {/* Image Container */}
              <div className="relative w-full aspect-[494/346] overflow-hidden">
                <Image
                  src="/media/qr-scan-engage-convert.jpg"
                  alt="In-Bus QR Code Screen: Scan. Engage. Convert. - Commuter interactive advertising on Accelerate Media Kigali fleet"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 select-none"
                />

                {/* Ambient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-black/30 pointer-events-none" />

                {/* Floating Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>In-Bus Digital Display</span>
                  </div>
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#FF0055]/40 text-[10px] font-black text-[#FF0055] uppercase tracking-wider shadow-lg">
                    <span>Direct Action</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Strip */}
              <div className="p-5 bg-[#090D1A] border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-black text-white uppercase tracking-wide flex items-center gap-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    <span className="w-2 h-2 rounded-full bg-[#FF0055] animate-pulse" />
                    <span>Scan. <span className="text-[#FF0055]">Engage.</span> Convert.</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    100% Smartphone compatible across all Kigali routes
                  </div>
                </div>

                <a
                  href="#get-on-board"
                  className="shrink-0 px-4 py-2 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Launch</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
