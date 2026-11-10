"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Radio, Eye } from "lucide-react";

export default function LandingHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    /*
     * Mobile layout: flex-col, content anchored to BOTTOM, image shows in upper half.
     * Desktop layout: items-center (vertically centered), content on left, image right.
     */
    <section
      id="hero"
      className="relative min-h-screen sm:min-h-[92vh] flex flex-col sm:flex-row sm:items-center overflow-hidden bg-[#060913]"
    >
      {/* ── Responsive Background Images ── */}
      <div className="absolute inset-0">
        {/* Mobile portrait: frame from top so branded overhead screen fills upper viewport */}
        <Image
          src="/media/hero-bus-mobile-visualizer.jpg"
          alt="In-Bus Digital Advertising Network – Your Brand On The Move in Kigali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_8%] sm:hidden select-none"
        />
        {/* Desktop landscape: panoramic bus interior + Kigali skyline through windshield */}
        <Image
          src="/media/hero-bus-story-visualizer.jpg"
          alt="In-Bus Digital Advertising Network Visualizer – Your Brand On The Move in Kigali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center hidden sm:block select-none"
        />

        {/*
         * Mobile overlays strategy:
         * - Very light base tint so the bus image is vibrant
         * - Bottom-up gradient: dark from ~50% down (where text lives), transparent above
         * - Thin top bar gradient for navbar readability
         */}
        <div className="absolute inset-0 bg-[#060913]/15 sm:hidden" />
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              "linear-gradient(to top, #060913 0%, #060913 48%, rgba(6,9,19,0.75) 60%, rgba(6,9,19,0.1) 78%, transparent 100%)",
          }}
        />
        {/* Top bar: subtle dark band so navbar text is legible over bright image */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#060913]/80 to-transparent sm:hidden" />

        {/* ── Desktop overlays: left-heavy gradient for crisp text, open right for image ── */}
        <div className="absolute inset-0 bg-[#060913]/45 hidden sm:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913] via-[#060913]/90 md:via-[#060913]/70 to-transparent hidden sm:block" />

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

      {/* ── Live Fleet Broadcast Badge (Top-Right on tablet/desktop only) ── */}
      <div className="absolute top-28 right-6 lg:right-12 z-20 hidden sm:flex items-center gap-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Fleet Broadcast</span>
          <span className="text-white/40">•</span>
          <span className="text-[#FF004F] font-black">100% Captive View</span>
        </div>
      </div>

      {/*
       * ── Content Container ──
       * Mobile: mt-auto pushes content to bottom half, below the visible bus image.
       * Desktop: normal centered layout.
       */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-auto sm:mt-0 pb-10 pt-0 sm:py-32">
        <div
          className={`max-w-2xl space-y-5 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Eyebrow — single compact badge, no clipping */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-white text-[11px] sm:text-xs font-black uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse flex-shrink-0" />
            <span>Rwanda&apos;s First In-Bus Ad Network</span>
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

          {/* Story Paragraph — hidden on smallest screens to keep layout tight */}
          <p className="text-slate-200 text-sm sm:text-lg leading-relaxed max-w-xl hidden xs:block sm:block">
            Get your brand in front of thousands of commuters across
            Kigali&apos;s public transport network. Turn everyday urban journeys
            into high-dwell, unskippable visual experiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all hover:scale-[1.02]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Advertise With Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#why-in-bus"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-full border-2 border-white/20 hover:border-[#FF004F]/60 bg-white/[0.04] hover:bg-white/[0.08] text-white font-bold text-sm uppercase tracking-wider transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Our Services</span>
            </a>
          </div>

          {/* Bottom Proof Metrics Strip */}
          <div className="pt-4 sm:pt-6 border-t border-white/10 grid grid-cols-3 gap-3 max-w-lg">
            <div>
              <div
                className="text-xl sm:text-2xl font-black text-white"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                200+
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 font-medium leading-tight">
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
              <div className="text-[10px] sm:text-[11px] text-slate-400 font-medium leading-tight">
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
              <div className="text-[10px] sm:text-[11px] text-slate-400 font-medium leading-tight">
                Average Dwell Time
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile only: In-Bus Screen indicator at bottom-right ── */}
      <div className="absolute bottom-4 right-4 z-20 sm:hidden">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#FF004F]/40 text-[10px] font-black text-white uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] animate-pulse" />
          <span>In-Bus Screen Network</span>
        </div>
      </div>
    </section>
  );
}
