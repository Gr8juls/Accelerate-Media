"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  Clock,
  Eye,
  Repeat,
  Sparkles,
  MapPin,
  QrCode,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

export default function LandingWhyInBus() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  // High-Performance Ambient Video Engine:
  // 1. Never download video if user is on Save-Data or prefers reduced motion
  // 2. Defer video connection until after critical CSS, fonts, and DOM are painted
  // 3. Load highly-optimized web loop (1.9MB on mobile, 3.7MB on desktop) instead of 49MB monster file
  useEffect(() => {
    const isSaveData = (navigator as unknown as { connection?: { saveData?: boolean } })?.connection?.saveData;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isSaveData || prefersReducedMotion) return;

    const chosenSrc = window.innerWidth < 768 ? "/media/hero-reel-mobile.mp4" : "/media/hero-reel-web.mp4";

    const timer = setTimeout(() => {
      setVideoSrc(chosenSrc);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Power & Performance: Pause heavy video decode when out of viewport to free GPU/CPU
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(vid);
    return () => observer.disconnect();
  }, [videoSrc]);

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
            {/* Instant Paint Poster Image (Zero network blocking) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/video-thumbnail.png"
              alt=""
              fetchPriority="high"
              className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-105 pointer-events-none"
            />

            {/* Optimized Web Loop (Defers until after initial hydration) */}
            {videoSrc && (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.70] contrast-105 transition-opacity duration-1000"
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            )}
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

          {/* Stage 1 Content: Minimalist, Bold & Iconic */}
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

          {/* Stage 1 Bottom-Right Live Fleet Marker */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[11px] font-mono text-white/90">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE KIGALI FLEET REEL</span>
          </div>

        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          STAGE 2: Unified Strategic Presentation ("Why Brands Choose In-Bus Digital")
          - Single authoritative editorial narrative
          - Single pair of primary action CTAs (zero duplication)
          - 4-metric DOOH proof ribbon
          - 3 high-impact strategic pillars with bespoke micro-widgets
          - Clean Creed banner transition to route network
          ════════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">

        {/* ─── Editorial Header & Narrative ─── */}
        <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-6">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/[0.08] border border-white/20 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping shrink-0" />
            <span
              className="text-[10px] min-[380px]:text-xs font-black text-white uppercase tracking-[0.15em] sm:tracking-[0.2em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Strategic Media Advantage
            </span>
          </div>

          {/* Master Headline */}
          <h2
            className="text-2xl min-[380px]:text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.08] break-words"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Why Brands Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF80A5]">
              In-Bus Digital.
            </span>
          </h2>

          {/* Subtitle / Lead Paragraph */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal px-2">
            Transform passive transit minutes into high-recall brand engagement across Kigali&apos;s public transport network.
            With commuters spending 45 to 90 minutes seated on board daily, our high-definition in-bus screens command 100% captive, seated eye-level attention that no ad blocker or phone scroll can skip.
          </p>

          {/* Primary Action Buttons (Exactly Once in this Section) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href="#get-on-board"
              className="group px-7 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl hover:shadow-[#FF004F]/40 transition-all duration-300 flex items-center justify-center gap-2.5 min-h-[44px]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Book A Campaign</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#route-coverage"
              className="px-7 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider backdrop-blur-xl transition-all duration-300 text-center min-h-[44px] flex items-center justify-center"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Explore Route Network
            </a>
          </div>

        </div>

        {/* ─── 4-Metric DOOH Proof Ribbon ─── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-2 border-t border-white/10">
          <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-white/20 transition-colors">
            <div className="text-2xl sm:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              850K+
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 leading-tight">
              Monthly Impressions
            </div>
          </div>
          <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-[#FF004F]/40 transition-colors">
            <div className="text-2xl sm:text-4xl font-black text-[#FF004F] tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              45–90m
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 leading-tight">
              Captive Dwell Time
            </div>
          </div>
          <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-white/20 transition-colors">
            <div className="text-2xl sm:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              100%
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 leading-tight">
              Seated Eye-Level View
            </div>
          </div>
          <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-emerald-400/40 transition-colors">
            <div className="text-2xl sm:text-4xl font-black text-emerald-400 tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              0%
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 leading-tight">
              Ad-Blocker or Skip Risk
            </div>
          </div>
        </div>

        {/* ─── 3 High-Impact Strategic Pillars ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          
          {/* Pillar 01: 100% Captive Dwell Time */}
          <div className="group relative p-5 sm:p-7 lg:p-8 rounded-[1.75rem] sm:rounded-[2.25rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,0,79,0.18)] backdrop-blur-md flex flex-col justify-between overflow-hidden">
            <div className="space-y-5 sm:space-y-6">
              
              {/* Header: Number, Icon, Category Badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="text-xl sm:text-2xl font-black text-[#FF004F] font-mono">01</span>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300 shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
                <span className="text-[9px] min-[380px]:text-[10px] font-bold text-slate-300 bg-white/[0.06] px-2.5 sm:px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider font-mono shrink-0">
                  CAPTIVE ATTENTION
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2.5 sm:space-y-3">
                <h3
                  className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Captive Dwell Time
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Kigali commuters spend 45 to 90 minutes seated directly facing our screens. Unlike roadside billboards glanced at for only 3 seconds through a moving car window, transit digital commands sustained, uninterrupted attention throughout the entire journey.
                </p>
              </div>

              {/* Micro Visual: Billboard vs In-Bus Comparison */}
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-white/10 space-y-2.5 sm:space-y-3">
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Attention Duration</span>
                  <span className="text-emerald-400 font-mono">15× RETENTION</span>
                </div>
                {/* Roadside */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-400">
                    <span>Roadside Billboard</span>
                    <span className="font-mono">~3 seconds</span>
                  </div>
                  <div className="h-1.5 sm:h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-slate-500 rounded-full w-[6%]" />
                  </div>
                </div>
                {/* In-Bus Digital */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] sm:text-[11px] font-bold text-white">
                    <span className="text-[#FF004F]">Accelerate In-Bus DOOH</span>
                    <span className="font-mono text-[#FF004F]">45–90 min</span>
                  </div>
                  <div className="h-1.5 sm:h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#FF004F] to-[#FF3370] rounded-full w-full shadow-[0_0_12px_rgba(255,0,79,0.8)]" />
                  </div>
                </div>
              </div>

            </div>

            {/* Pillar 01 Footer */}
            <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium text-[10px] sm:text-[11px]">Uninterrupted passenger journey</span>
              <span className="text-emerald-400 font-bold font-mono text-[10px] sm:text-[11px]">100% In-Cabin View</span>
            </div>

          </div>

          {/* Pillar 02: High-Frequency Kigali Reach */}
          <div className="group relative p-5 sm:p-7 lg:p-8 rounded-[1.75rem] sm:rounded-[2.25rem] bg-[#0A0F1D]/85 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,0,79,0.18)] backdrop-blur-md flex flex-col justify-between overflow-hidden">
            <div className="space-y-5 sm:space-y-6">
              
              {/* Header: Number, Icon, Category Badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="text-xl sm:text-2xl font-black text-[#FF004F] font-mono">02</span>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300 shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
                <span className="text-[9px] min-[380px]:text-[10px] font-bold text-slate-300 bg-white/[0.06] px-2.5 sm:px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider font-mono shrink-0">
                  CITYWIDE REACH
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2.5 sm:space-y-3">
                <h3
                  className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  High-Frequency Reach
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Reinforce your message across daily commuter journeys morning and evening. With 9 arterial corridors radiating from Nyabugogo through the CBD, Kacyiru, and Kanombe, build compound top-of-mind recall among upwardly mobile consumers.
                </p>
              </div>

              {/* Micro Visual: 9 Corridor Fleet Tags */}
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-white/10 space-y-2.5 sm:space-y-3">
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>9 Arterial Corridors</span>
                  <span className="text-white font-mono">850K+ REACH</span>
                </div>
                <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-0.5">
                  {["Nyabugogo", "CBD", "Kacyiru", "Kimironko", "Kanombe", "Remera", "Nyamirambo", "Gisozi", "Gacuriro"].map((hub) => (
                    <span
                      key={hub}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg bg-white/[0.06] hover:bg-[#FF004F]/20 border border-white/10 text-[9px] sm:text-[10px] font-bold text-slate-300 transition-colors"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Pillar 02 Footer */}
            <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium text-[10px] sm:text-[11px]">Morning &amp; evening commute</span>
              <span className="text-white font-bold font-mono text-[10px] sm:text-[11px]">2× Daily Frequency</span>
            </div>

          </div>

          {/* Pillar 03: Dynamic Full HD & Attribution */}
          <div className="group relative p-5 sm:p-7 lg:p-8 rounded-[1.75rem] sm:rounded-[2.25rem] bg-gradient-to-br from-[#0A0F1D]/90 via-[#121A2F]/90 to-[#0A0F1D]/90 border border-[#FF004F]/40 hover:border-[#FF004F] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,0,79,0.22)] backdrop-blur-md flex flex-col justify-between overflow-hidden">
            <div className="space-y-5 sm:space-y-6">
              
              {/* Header: Number, Icon, Category Badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="text-xl sm:text-2xl font-black text-[#FF004F] font-mono">03</span>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FF004F] text-white flex items-center justify-center group-hover:scale-110 shadow-lg shadow-[#FF004F]/30 transition-all duration-300 shrink-0">
                    <QrCode className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
                <span className="text-[9px] min-[380px]:text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 sm:px-3 py-1 rounded-full border border-emerald-400/25 uppercase tracking-wider font-mono shrink-0">
                  DIRECT ACTION &amp; ROI
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2.5 sm:space-y-3">
                <h3
                  className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Full HD &amp; Attribution
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Turn seated transit attention into direct digital action. Feature dynamic QR codes, app download prompts, and promotional links with synchronized 1080p video—backed by instant flighting and zero print lead times.
                </p>
              </div>

              {/* Micro Visual: QR Telemetry & Digital Capabilities */}
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-[#FF004F]/20 space-y-2 sm:space-y-2.5">
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Trackable Digital Metrics</span>
                  <span className="text-emerald-400 font-mono">LIVE ANALYTICS</span>
                </div>
                <div className="space-y-1 sm:space-y-1.5 text-[11px] sm:text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Dynamic QR Code Scan Tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>1080p Full-Motion Video &amp; Audio</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Zero Print Waste &amp; Fast Setup</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Pillar 03 Footer */}
            <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium text-[10px] sm:text-[11px]">Seamless mobile handoff</span>
              <span className="text-emerald-400 font-bold font-mono text-[10px] sm:text-[11px]">Verifiable ROI</span>
            </div>

          </div>

        </div>

        {/* ─── Closer / Creed Banner (Smooth Transition to Route Coverage) ─── */}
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
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Connecting Rwanda&apos;s leading brands with over 850,000 monthly transit passengers.
            </p>
          </div>

          <a
            href="#get-on-board"
            className="shrink-0 px-8 py-4 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all duration-300 flex items-center gap-2 min-h-[44px]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Book Your Campaign</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
