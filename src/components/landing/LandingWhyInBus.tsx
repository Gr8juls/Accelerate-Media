"use client";

import React from "react";
import Image from "next/image";
import {
  Clock,
  Eye,
  Repeat,
  Sparkles,
  MapPin,
  TrendingUp,
  QrCode,
  ArrowRight,
} from "lucide-react";

export default function LandingWhyInBus() {
  return (
    <section id="why-in-bus" className="relative pt-24 sm:pt-28 pb-24 md:pb-36 bg-[#060913] overflow-hidden">
      
      {/* ─── Ambient Glow Accents Across Canvas ─── */}
      <div className="absolute top-12 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 -left-20 w-[600px] h-[600px] bg-[#FF004F]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      {/* ════════════════════════════════════════════════════════════════════════
          STAGE 1: Global Media Style Rounded Ambient Video Card
          (Minimalist, punchy headline over looping video with neon light trails)
          ════════════════════════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-16 sm:mb-24">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden border border-white/15 shadow-2xl bg-[#090D1A] min-h-[440px] sm:min-h-[520px] lg:min-h-[600px] flex flex-col justify-end p-6 sm:p-12 lg:p-16 group">
          
          {/* Looping Kigali Transit Video Reel Background */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/media/video-thumbnail.png"
              className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-105"
            >
              <source src="/media/hero-reel.mp4" type="video/mp4" />
            </video>
            {/* Cinematic Vignette Overlays: ensures text readability while preserving video luminosity */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/30 to-black/40" />
            <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,rgba(6,9,19,0.6)_100%]" />
          </div>

          {/* Global Media Signature: Long-Exposure Neon Transit Light Trails */}
          <div className="absolute -bottom-16 left-0 right-0 h-72 pointer-events-none z-10 overflow-hidden">
            <div className="absolute bottom-6 -left-20 w-[900px] h-32 bg-gradient-to-r from-transparent via-[#7928CA]/50 to-transparent blur-3xl transform -rotate-3" />
            <div className="absolute bottom-2 left-1/4 w-[800px] h-24 bg-gradient-to-r from-[#FF007A]/50 via-[#FF004F]/70 to-transparent blur-2xl transform rotate-1" />
            <div className="absolute bottom-10 right-0 w-[600px] h-20 bg-gradient-to-l from-cyan-400/40 via-blue-500/30 to-transparent blur-2xl" />
          </div>

          {/* Stage 1 Content: Minimalist, Bold & Iconic (Just like "The UK's No.1 Billboard Network") */}
          <div className="relative z-20 max-w-4xl space-y-4 sm:space-y-6">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-black/50 border border-white/20 backdrop-blur-xl shadow-xl max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping shrink-0" />
              <span
                className="text-[10px] min-[380px]:text-xs font-black text-white uppercase tracking-[0.15em] sm:tracking-[0.2em]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Rwanda&apos;s First In-Bus Digital Network
              </span>
            </div>

            {/* Hero Headline */}
            <h1
              className="text-4xl min-[380px]:text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[1.0] sm:leading-[0.95] tracking-tight sm:tracking-tighter break-words"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Advertising That Moves With{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF80A5]">
                Your Audience
              </span>
            </h1>
          </div>

          {/* Stage 1 Bottom-Right Live Fleet Marker (Subtle telemetry accent) */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[11px] font-mono text-white/90">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE KIGALI FLEET REEL</span>
          </div>

        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          STAGE 2: Editorial Narrative ("Bigger Stage, Captive Reach") 
          + Dedicated 16:9 Showcase Video Card + Stats Bar
          ════════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">

        {/* Editorial 2-Column Intro (Global Media "Bigger stage, better outcomes" layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column (5 cols): Bold Section Heading */}
          <div className="lg:col-span-5 space-y-3">
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Strategic Media Advantage
            </span>
            <h2
              className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Bigger stage,
              <br />
              captive reach.
            </h2>
          </div>

          {/* Right Column (7 cols): Narrative Copy & Action CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              <p className="font-semibold text-white text-lg sm:text-xl">
                Accelerate Media connects brands with high-intent urban consumers across
                Kigali&apos;s premier public transport fleet.
              </p>
              <p className="text-slate-400 text-sm sm:text-base">
                With commuters spending 45 to 90 minutes captive on board daily, our high-definition in-bus
                screens command 100% natural seated eye-level attention that no ad blocker, swipe or scroll can skip.
              </p>
            </div>

            {/* Pill Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#get-on-board"
                className="group px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-2xl hover:shadow-[#FF004F]/40 transition-all duration-300 flex items-center justify-center gap-3 min-h-[44px]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Book A Campaign</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#route-coverage"
                className="px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider backdrop-blur-xl transition-all duration-300 text-center min-h-[44px] flex items-center justify-center"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Explore Route Network
              </a>
            </div>
          </div>

        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/10">
          <div className="p-4 sm:p-5 rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <div className="text-2xl sm:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              850K+
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1">
              Monthly Impressions
            </div>
          </div>
          <div className="p-4 sm:p-5 rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <div className="text-2xl sm:text-4xl font-black text-[#FF004F] tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              45–90m
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1">
              Captive Journey Time
            </div>
          </div>
          <div className="p-4 sm:p-5 rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <div className="text-2xl sm:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              100%
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1">
              Sound &amp; Vision Captive
            </div>
          </div>
          <div className="p-4 sm:p-5 rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <div className="text-2xl sm:text-4xl font-black text-emerald-400 tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              0%
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1">
              Non-Skippable Video
            </div>
          </div>
        </div>

        {/* ─── Why In-Bus Digital? Option 3: Two-Column Editorial Layout (Global Media Style) ─── */}
        <div className="pt-8 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
            
            {/* ══════════════════════════════════════════════════════════
                Left Column (5 cols): Sticky Headline, Narrative & CTAs
                ══════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 sm:space-y-8">
              
              <div className="space-y-4">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/20 backdrop-blur-xl">
                  <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping shrink-0" />
                  <span
                    className="text-[10px] min-[380px]:text-xs font-black text-white uppercase tracking-[0.2em]"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Strategic Advantage
                  </span>
                </div>

                {/* Editorial Headline */}
                <h2
                  className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.02]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Why Brands
                  <br />
                  Choose
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF80A5]">
                    In-Bus Digital.
                  </span>
                </h2>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal pt-2">
                  Transform passive transit minutes into high-recall brand engagement across Kigali&apos;s public transport network.
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  In-bus digital out-of-home combines the unskippable physical presence of public transit with the high-definition motion and trackable attribution of modern digital media.
                </p>
              </div>

              {/* Quick Strategic Takeaways */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>100% Captive Seated Environment</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-[#FF004F] shrink-0" />
                  <span>0% Ad-Blocker or Phone Scroll Risk</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                  <span>Direct QR Mobile Attribution</span>
                </div>
              </div>

              {/* Pill Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="#get-on-board"
                  className="group px-7 py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl hover:shadow-[#FF004F]/40 transition-all duration-300 flex items-center justify-center gap-2.5 min-h-[44px]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>Book A Campaign</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#route-coverage"
                  className="px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider backdrop-blur-xl transition-all duration-300 text-center min-h-[44px] flex items-center justify-center"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Explore Corridors
                </a>
              </div>

            </div>

            {/* ══════════════════════════════════════════════════════════
                Right Column (7 cols): Vertical Stack of Numbered Cards
                ══════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              
              {/* Card 01: Captive Dwell Time */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      01
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <Clock className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 bg-white/[0.06] px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider font-mono">
                    45–90 MIN COMMUTE
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Captive Dwell Time
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Kigali commuters spend 45 to 90 minutes seated on board per trip. Unlike roadside billboards glanced at for only 3 seconds through a moving car window, your brand message commands sustained, uninterrupted attention throughout the entire journey.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium text-[11px] sm:text-xs">Uninterrupted passenger journey</span>
                  <span className="text-emerald-400 font-bold font-mono text-[11px] sm:text-xs">15× Roadside Retention</span>
                </div>
              </div>

              {/* Card 02: Seated Eye-Level View */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      02
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 bg-white/[0.06] px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider font-mono">
                    0% OBSTRUCTION
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Seated Eye-Level View
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Screens are mounted directly at seated eye level inside the passenger cabin. Zero physical obstacles, zero background noise, and 100% immune to digital ad blockers or phone swipes.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium text-[11px] sm:text-xs">Natural passenger sightline</span>
                  <span className="text-[#FF004F] font-bold font-mono text-[11px] sm:text-xs">100% In-Cabin View</span>
                </div>
              </div>

              {/* Card 03: Repeated Daily Exposure */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      03
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <Repeat className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider font-mono">
                    HIGH RECALL
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Repeated Daily Exposure
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Reinforce brand messaging across daily commuter journeys morning and evening, building compound brand recall among upwardly mobile consumers.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px] sm:text-xs">Morning commute + evening return</span>
                  <span className="text-white font-bold text-[11px] sm:text-xs">2× Daily Frequency</span>
                </div>
              </div>

              {/* Card 04: Dynamic Full HD Motion */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      04
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <Sparkles className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider font-mono">
                    FULL HD 1080P
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Dynamic Full HD Motion
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Capture attention through rich video, motion graphics, and synchronized digital creatives that bring brand stories to life beyond static print billboards.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px] sm:text-xs">Sound &amp; motion synchronized</span>
                  <span className="text-cyan-400 font-bold text-[11px] sm:text-xs">Full HD Motion</span>
                </div>
              </div>

              {/* Card 05: Targeted Corridor Coverage */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      05
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <MapPin className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider font-mono">
                    9 KEY CORRIDORS
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Targeted Corridor Coverage
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Target selected transit lines and commercial sectors across Kigali—from Nyabugogo's commercial trading hub to Kacyiru's offices and Kanombe Airport.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px] sm:text-xs">Demographic fleet segmentation</span>
                  <span className="text-white font-bold text-[11px] sm:text-xs">Citywide Precision</span>
                </div>
              </div>

              {/* Card 06: Cost-Effective Reach */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,0,79,0.16)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      06
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 bg-white/[0.06] px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider font-mono">
                    SCALABLE PLANS
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Cost-Effective Reach
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Flexible digital advertising packages designed around your campaign objectives and budget. Zero printing lead times, zero poster damage, and instant creative flighting.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px] sm:text-xs">Zero print waste &amp; fast setup</span>
                  <span className="text-emerald-400 font-bold text-[11px] sm:text-xs">High CPM Efficiency</span>
                </div>
              </div>

              {/* Card 07: Measurable Digital Attribution */}
              <div className="group relative p-6 sm:p-7 rounded-[2rem] bg-gradient-to-br from-[#0A0F1D]/90 via-[#121A2F]/90 to-[#0A0F1D]/90 border border-[#FF004F]/40 hover:border-[#FF004F] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,0,79,0.22)] backdrop-blur-md overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF004F] font-mono tracking-tight">
                      07
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F] text-white flex items-center justify-center group-hover:scale-110 shadow-lg shadow-[#FF004F]/30 transition-all duration-300">
                      <QrCode className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/25 uppercase tracking-wider font-mono">
                    DIRECT ACTION &amp; ROI
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <h3
                    className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Measurable Digital Attribution
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Turn seated transit attention into direct digital action. Feature dynamic QR codes, promotional coupons, app download prompts, and trackable links with real-time analytics.
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium text-[11px] sm:text-xs">Seamless mobile handoff</span>
                  <span className="text-emerald-400 font-bold font-mono text-[11px] sm:text-xs">Trackable Scan Rates</span>
                </div>
              </div>

            </div>

          </div>

          {/* Closer / Punchline Banner */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-r from-[#FF004F]/20 via-[#FF004F]/10 to-transparent border border-[#FF004F]/40 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                THE ACCELERATE MEDIA CREED
              </span>
              <div
                className="text-2xl sm:text-4xl font-black text-white italic tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                &ldquo;Every Journey Is An Opportunity.&rdquo;
              </div>
            </div>

            <a
              href="#get-on-board"
              className="shrink-0 px-8 py-4 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all duration-300 flex items-center gap-2"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Book Your Campaign</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
