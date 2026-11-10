"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Radio, Eye } from "lucide-react";

export default function LandingHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#060913]"
    >
      {/* ── Responsive Background Images ── */}
      <div className="absolute inset-0">
        {/* Mobile portrait image: overhead screen is centered and immediately visible */}
        <Image
          src="/media/hero-bus-mobile-visualizer.jpg"
          alt="In-Bus Digital Advertising Network – Your Brand On The Move in Kigali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top sm:hidden select-none"
        />
        {/* Desktop landscape image: full bus interior + Kigali skyline through windshield */}
        <Image
          src="/media/hero-bus-story-visualizer.jpg"
          alt="In-Bus Digital Advertising Network Visualizer – Your Brand On The Move in Kigali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center hidden sm:block select-none"
        />

        {/* ── Mobile overlays: softer tint so the branded screen shines through ── */}
        {/* Semi-transparent base */}
        <div className="absolute inset-0 bg-[#060913]/40 sm:hidden" />
        {/* Top dark band → text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/85 via-transparent to-[#060913]/80 sm:hidden" />

        {/* ── Desktop overlays: left-heavy gradient for crisp text, open right for image ── */}
        <div className="absolute inset-0 bg-[#060913]/45 hidden sm:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913] via-[#060913]/90 md:via-[#060913]/70 to-transparent hidden sm:block" />

        {/* Bottom vignette blending cleanly into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060913] to-transparent pointer-events-none" />
      </div>

      {/* ── Brand Magenta Ribbon / Ambient Glow Accents ── */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: "360px",
          height: "360px",
          background:
            "radial-gradient(ellipse at 20% 85%, rgba(255,0,79,0.55) 0%, rgba(180,0,55,0.25) 35%, transparent 70%)",
          borderRadius: "58% 80% 48% 72% / 62% 48% 78% 68%",
          filter: "blur(6px)",
          transform: "translate(-25%, 30%)",
        }}
      />

      {/* Subtle ambient glow highlighting the digital display */}
      <div
        className="absolute top-1/4 right-1/4 pointer-events-none hidden lg:block"
        style={{
          width: "420px",
          height: "420px",
          background:
            "radial-gradient(circle, rgba(255,0,79,0.18) 0%, transparent 65%)",
          filter: "blur(30px)",
        }}
      />

      {/* ── Live Fleet Broadcast Badge (Top-Right on tablet/desktop) ── */}
      <div className="absolute top-28 right-6 lg:right-12 z-20 hidden sm:flex items-center gap-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Fleet Broadcast</span>
          <span className="text-white/40">•</span>
          <span className="text-[#FF004F] font-black">100% Captive View</span>
        </div>
      </div>

      {/* ── Single Card Content Container ─────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div
          className={`max-w-2xl space-y-6 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-white text-xs font-black uppercase tracking-[0.25em]">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse" />
            <span>Rwanda&apos;s First</span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black leading-[1.02] tracking-tight text-white"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span className="text-[#FF004F]">In-Bus</span> Digital
            <br />
            Advertising
            <br />
            Network
          </h1>

          {/* Pink Accent Divider */}
          <div className="w-20 h-1.5 bg-[#FF004F] rounded-full shadow-[0_0_12px_#FF004F]" />

          {/* Story Paragraph */}
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl">
            Get your brand in front of thousands of commuters across
            Kigali&apos;s public transport network. Turn everyday urban journeys
            into high-dwell, unskippable visual experiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all hover:scale-[1.02]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Advertise With Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#why-in-bus"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white/20 hover:border-[#FF004F]/60 bg-white/[0.04] hover:bg-white/[0.08] text-white font-bold text-sm uppercase tracking-wider transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Our Services</span>
            </a>
          </div>

          {/* Bottom Proof Metrics Strip */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 max-w-lg">
            <div>
              <div
                className="text-xl sm:text-2xl font-black text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                200+
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                Screen-Equipped Buses
              </div>
            </div>
            <div>
              <div
                className="text-xl sm:text-2xl font-black text-[#FF004F]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                500K+
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                Daily Captive Reach
              </div>
            </div>
            <div>
              <div
                className="text-xl sm:text-2xl font-black text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                35–55m
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                Average Dwell Time
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Mobile: Live badge + In-Bus indicator ── */}
      <div className="absolute top-24 right-3 z-20 sm:hidden flex flex-col items-end gap-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Fleet</span>
          <span className="text-white/40">•</span>
          <span className="text-[#FF004F]">Captive View</span>
        </div>
      </div>
      <div className="absolute bottom-4 right-4 z-20 sm:hidden">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#FF004F]/30 text-[10px] font-black text-white uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] animate-pulse" />
          <span>In-Bus Screen Network</span>
        </div>
      </div>
    </section>
  );
}
