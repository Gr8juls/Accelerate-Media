"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

export default function LandingHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#060913]"
    >
      {/* ── Background Image: Desktop Full-Bleed Panoramic View ── */}
      <div className="absolute inset-0 hidden sm:block">
        <Image
          src="/media/hero-bus-story-visualizer.jpg"
          alt="In-Bus Digital Advertising Network Visualizer – Your Brand On The Move in Kigali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center select-none"
        />

        {/* Desktop overlays: left-heavy gradient for crisp text, open right for bus visualizer */}
        <div className="absolute inset-0 bg-[#060913]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913] via-[#060913]/90 md:via-[#060913]/70 to-transparent" />

        {/* Bottom vignette blending cleanly into next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060913] to-transparent pointer-events-none" />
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

      {/* Subtle ambient glow highlighting the digital display (desktop) */}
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

      {/* ── Desktop Live Fleet Broadcast Badge (Top-Right) ── */}
      <div className="absolute top-28 right-6 lg:right-12 z-20 hidden sm:flex items-center gap-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Fleet Broadcast</span>
          <span className="text-white/40">•</span>
          <span className="text-[#FF004F] font-black">100% Captive View</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE VIEWPORT: Single, Unified Card Container (< sm)
          Consolidates: Headings + Media Visualizer + Text + CTAs + Stats + Location
          ══════════════════════════════════════════════════════════════ */}
      <div className="sm:hidden w-full px-3.5 pt-20 pb-8">
        <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#0D1426] via-[#0A0F1D] to-[#070B16] border border-white/[0.12] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden">
          
          {/* Ambient Magenta Glow inside the card */}
          <div
            className="absolute -top-20 -right-20 pointer-events-none"
            style={{
              width: "240px",
              height: "240px",
              background: "radial-gradient(circle, rgba(255,0,79,0.22) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
          <div
            className="absolute -bottom-20 -left-20 pointer-events-none"
            style={{
              width: "240px",
              height: "240px",
              background: "radial-gradient(circle, rgba(255,0,79,0.15) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />

          <div className="relative z-10 space-y-4">
            
            {/* 1. Header Badges Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-white text-[11px] font-black uppercase tracking-[0.2em]">
                <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse flex-shrink-0" />
                <span>Rwanda&apos;s First</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Broadcast</span>
              </div>
            </div>

            {/* 2. Main Heading */}
            <div className="space-y-1.5">
              <h1
                className="text-3xl xs:text-4xl font-black leading-[1.04] tracking-tight text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span className="text-[#FF0055]">In-Bus</span> Digital
                <br />
                Advertising Network
              </h1>
              <p
                className="text-sm font-extrabold text-[#FF0055] uppercase tracking-wider"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Your Audience Is Already On Board.
              </p>
            </div>

            <div className="w-16 h-1 bg-[#FF0055] rounded-full shadow-[0_0_12px_#FF0055]" />

            {/* 3. Media / Visualizer: Seamlessly Integrated Inside This Single Card */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-xl group">
              <Image
                src="/media/hero-bus-mobile-card.jpg"
                alt="Inside Kigali Bus: Digital advertising screen displaying Your Brand On The Move with view of Kigali Convention Centre dome"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-top select-none"
              />
              {/* Clean gradient mask ensuring badges and visual hierarchy are crisp */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

              {/* Floating badges on media */}
              <div className="absolute top-2.5 left-2.5 z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>100% Captive View</span>
                </span>
              </div>

              <div className="absolute bottom-2.5 right-2.5 z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#FF004F]/40 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] animate-pulse" />
                  <span>Kigali Fleet</span>
                </span>
              </div>
            </div>

            {/* 4. Text Story Block */}
            <p className="text-slate-200 text-sm leading-relaxed">
              Get your brand in front of thousands of commuters across Kigali&apos;s
              public transport network. Turn everyday journeys into high-dwell,
              unskippable visual experiences.
            </p>

            {/* 5. CTAs */}
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href="#get-on-board"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-[#FF004F]/30 active:scale-[0.98] transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Advertise With Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#why-in-bus"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.08] text-white font-bold text-sm uppercase tracking-wider active:scale-[0.98] transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Our Services</span>
              </a>
            </div>

            {/* 6. Proof Metrics Strip */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>200+</div>
                <div className="text-[10px] text-slate-400 font-medium">Buses</div>
              </div>
              <div>
                <div className="text-xl font-black text-[#FF004F]" style={{ fontFamily: "Montserrat, sans-serif" }}>500K+</div>
                <div className="text-[10px] text-slate-400 font-medium">Daily Reach</div>
              </div>
              <div>
                <div className="text-xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>35–55m</div>
                <div className="text-[10px] text-slate-400 font-medium">Avg Dwell</div>
              </div>
            </div>

            {/* 7. Office Location */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
              <MapPin className="w-3.5 h-3.5 text-[#FF004F] shrink-0" />
              <span>Kigali Heights, 4th Floor, West Wing, Kimihurura</span>
            </div>

          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          DESKTOP CONTENT CONTAINER (sm+)
          ══════════════════════════════════════════════════════════════ */}
      <div className="hidden sm:block relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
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
          <div className="space-y-2">
            <h1
              className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black leading-[1.02] tracking-tight text-white"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-[#FF0055]">In-Bus</span> Digital
              <br />
              Advertising
              <br />
              Network
            </h1>
            <p
              className="text-lg sm:text-xl font-extrabold text-[#FF0055] uppercase tracking-wider"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Your Audience Is Already On Board.
            </p>
          </div>

          {/* Pink Accent Divider */}
          <div className="w-20 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_12px_#FF0055]" />

          {/* Story Paragraph */}
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl">
            Get your brand in front of thousands of commuters across
            Kigali&apos;s public transport network. Turn everyday urban journeys
            into high-dwell, unskippable visual experiences.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-3.5 pt-2">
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
                className="text-2xl font-black text-white"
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
                className="text-2xl font-black text-[#FF004F]"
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
                className="text-2xl font-black text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                35–55m
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                Average Dwell Time
              </div>
            </div>
          </div>

          {/* Office Location Badge (Desktop) */}
          <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-4 h-4 text-[#FF004F] shrink-0" />
            <span>Commercial Headquarters: Kigali Heights, 4th Floor, West Wing, Kimihurura</span>
          </div>

        </div>
      </div>
    </section>
  );
}
