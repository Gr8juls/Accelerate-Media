"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  QrCode,
  Globe,
  Smartphone,
  Users,
  BarChart3,
  ArrowRight,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Scan,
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
  const [scanned, setScanned] = useState(false);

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

          {/* ── Right Column (5 cols): Live Interactive Mobile Device Preview Mockup ── */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] rounded-[2.75rem] bg-[#0A0E1A] p-3.5 border-4 border-slate-700/80 shadow-[0_25px_60px_rgba(0,0,0,0.9)] shadow-[#FF0055]/15 select-none">
              
              {/* Speaker / Dynamic Island Top Bar */}
              <div className="relative w-full bg-black rounded-[2.25rem] overflow-hidden border border-white/10 pt-3 pb-4 px-4 flex flex-col items-center">
                
                {/* Phone Speaker & Camera Notch */}
                <div className="w-24 h-4 bg-slate-900 rounded-full mb-3 flex items-center justify-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-700" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                </div>

                {/* Viewfinder Header */}
                <div className="w-full flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Scan className="w-3 h-3 text-[#FF0055]" />
                    <span>CAMERA VIEWFINDER</span>
                  </span>
                  <span className="text-emerald-400 font-bold">1080p SCAN</span>
                </div>

                {/* ── Viewfinder Box with Glowing Corner Reticles & Scanning Laser ── */}
                <div className="relative w-full aspect-square bg-[#0D1426] rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center p-6 shadow-inner group">
                  
                  {/* Glowing Hot-Pink Corner Reticles */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#FF0055]" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#FF0055]" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#FF0055]" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#FF0055]" />

                  {/* Animated Scanning Laser Line */}
                  <div
                    className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-[#FF0055] to-transparent shadow-[0_0_12px_#FF0055] pointer-events-none animate-pulse"
                    style={{ top: "45%" }}
                  />

                  {/* QR Code SVG Visual */}
                  <div className="relative w-36 h-36 bg-white p-2.5 rounded-xl shadow-2xl flex flex-col items-center justify-between">
                    {/* Branded QR Pattern SVG */}
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-black">
                      {/* Top-Left Position Corner */}
                      <rect x="0" y="0" width="30" height="30" rx="4" />
                      <rect x="5" y="5" width="20" height="20" fill="white" rx="2" />
                      <rect x="10" y="10" width="10" height="10" fill="#FF0055" rx="1" />

                      {/* Top-Right Position Corner */}
                      <rect x="70" y="0" width="30" height="30" rx="4" />
                      <rect x="75" y="5" width="20" height="20" fill="white" rx="2" />
                      <rect x="80" y="10" width="10" height="10" fill="#FF0055" rx="1" />

                      {/* Bottom-Left Position Corner */}
                      <rect x="0" y="70" width="30" height="30" rx="4" />
                      <rect x="5" y="75" width="20" height="20" fill="white" rx="2" />
                      <rect x="10" y="80" width="10" height="10" fill="#FF0055" rx="1" />

                      {/* Data Dots & Matrix Elements */}
                      <rect x="36" y="4" width="8" height="8" />
                      <rect x="52" y="4" width="6" height="6" />
                      <rect x="40" y="16" width="6" height="6" />
                      <rect x="54" y="16" width="8" height="8" />
                      <rect x="36" y="28" width="6" height="6" />
                      <rect x="46" y="26" width="8" height="8" />

                      <rect x="4" y="38" width="8" height="8" />
                      <rect x="18" y="40" width="6" height="6" />
                      <rect x="4" y="52" width="6" height="6" />
                      <rect x="16" y="50" width="8" height="8" />

                      {/* Center Brand Accent */}
                      <rect x="40" y="40" width="20" height="20" rx="3" fill="#0A0F1D" />
                      <circle cx="50" cy="50" r="5" fill="#FF0055" />

                      <rect x="70" y="38" width="8" height="8" />
                      <rect x="84" y="40" width="8" height="8" />
                      <rect x="68" y="52" width="8" height="8" />
                      <rect x="82" y="50" width="6" height="6" />

                      <rect x="36" y="68" width="8" height="8" />
                      <rect x="50" y="66" width="6" height="6" />
                      <rect x="40" y="80" width="6" height="6" />
                      <rect x="54" y="82" width="8" height="8" />
                      <rect x="72" y="72" width="8" height="8" />
                      <rect x="86" y="76" width="6" height="6" />
                      <rect x="70" y="86" width="8" height="8" />
                    </svg>

                    <div className="text-[7px] font-black tracking-widest text-[#FF0055] uppercase">
                      ACCELERATE MEDIA
                    </div>
                  </div>
                </div>

                {/* ── Pop-Up Scan Detection Notification Pill ── */}
                <div className="w-full mt-3 p-3 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-[#FF0055]/50 shadow-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#FF0055] text-white flex items-center justify-center shrink-0 shadow-md">
                      <QrCode className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-white truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>
                        Special Campaign Offer
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        acceleratemedia.rw/promo
                      </div>
                    </div>
                  </div>

                  <a
                    href="#get-on-board"
                    className="shrink-0 px-2.5 py-1 rounded-full bg-[#FF0055] text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1 shadow-md hover:bg-[#D10030] transition-colors"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>

                {/* ── Scan. Engage. Convert. Badge ── */}
                <div className="mt-3.5 flex items-center justify-center gap-2 text-center">
                  <span className="w-2 h-2 rounded-full bg-[#FF0055] animate-pulse" />
                  <span
                    className="text-xs font-black uppercase tracking-[0.25em] text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Scan. <span className="text-[#FF0055]">Engage.</span> Convert.
                  </span>
                </div>

                <div className="text-[10px] text-slate-500 mt-1">
                  100% Smartphone Compatible Across Kigali Corridors
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
