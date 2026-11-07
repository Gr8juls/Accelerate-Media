"use client";

import React, { useState, useRef } from "react";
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
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";

const WHY_IN_BUS_BENEFITS = [
  {
    icon: Clock,
    title: "Extended Dwell Time",
    description:
      "Engage commuters during their journeys, offering greater opportunities for message exposure.",
    tag: "Captive Attention",
  },
  {
    icon: Eye,
    title: "High Visibility",
    description:
      "Position your brand within the passenger environment at natural seated eye level.",
    tag: "0% Obstruction",
  },
  {
    icon: Repeat,
    title: "Repeated Exposure",
    description:
      "Reinforce brand messaging across daily commuter journeys morning and evening.",
    tag: "High Recall",
  },
  {
    icon: Sparkles,
    title: "Dynamic Content",
    description:
      "Capture attention through engaging video, motion graphics and digital creatives.",
    tag: "Full HD Motion",
  },
  {
    icon: MapPin,
    title: "Targeted Coverage",
    description:
      "Reach audiences across selected routes and key commercial areas of Kigali.",
    tag: "Key Corridors",
  },
  {
    icon: TrendingUp,
    title: "Cost-Effective Reach",
    description:
      "Flexible advertising packages designed around your campaign objectives and budget.",
    tag: "Scalable Plans",
  },
  {
    icon: QrCode,
    title: "Measurable Engagement",
    description:
      "Encourage customer action through QR codes, promotional offers and trackable campaign links.",
    tag: "Direct Action",
  },
];

export default function LandingWhyInBus() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const showcaseVideoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (showcaseVideoRef.current) {
      if (showcaseVideoRef.current.paused) {
        showcaseVideoRef.current.play();
        setIsPlaying(true);
      } else {
        showcaseVideoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showcaseVideoRef.current) {
      const nextMuted = !isMuted;
      showcaseVideoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && showcaseVideoRef.current.paused) {
        showcaseVideoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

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

        {/* Dedicated 16:9 Showcase Video Card (Global "Video Card" below text) */}
        <div className="relative group">
          {/* Ambient Glow behind player card */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[#FF004F]/30 via-purple-600/25 to-cyan-400/25 rounded-[3rem] blur-2xl opacity-70 group-hover:opacity-100 transition duration-700 pointer-events-none" />

          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/20 bg-[#0A0F1D]/90 shadow-2xl backdrop-blur-xl">
            
            {/* Player Header Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#080C17]/95 border-b border-white/10 z-20 relative">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] animate-pulse" />
                <span
                  className="text-xs font-black text-white tracking-widest uppercase"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Kigali Fleet In-Transit Reel
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-semibold text-slate-400 bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-full">
                  1080p FHD
                </span>
                <button
                  type="button"
                  onClick={toggleAudio}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors min-h-[32px] min-w-[32px]"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  title={isMuted ? "Click to unmute" : "Click to mute"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#FF004F]" />}
                </button>
              </div>
            </div>

            {/* 16:9 Video Canvas */}
            <div
              className="relative aspect-video w-full overflow-hidden bg-black group/video cursor-pointer"
              onClick={togglePlay}
            >
              <video
                ref={showcaseVideoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                poster="/media/video-thumbnail.png"
                className="w-full h-full object-cover object-center"
              >
                <source src="/media/hero-reel.mp4" type="video/mp4" />
              </video>

              {/* Center Play/Pause Indicator (fades on hover or shows when paused) */}
              <div
                className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover/video:opacity-100" : "opacity-100 bg-black/40 backdrop-blur-[2px]"
                }`}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF004F] text-white flex items-center justify-center shadow-2xl transform group-hover/video:scale-110 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                  )}
                </div>
              </div>

              {/* Live telemetry overlay tags */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none text-[11px] font-mono text-white/95">
                <span className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  ACTIVE PASSENGER CABIN
                </span>
                <span className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-[#FF004F] font-bold">
                  100% IN-VIEW
                </span>
              </div>
            </div>

            {/* Bottom Telemetry Caption */}
            <div className="px-5 py-3.5 bg-[#080C17]/95 border-t border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-300 font-medium">Digital Fleet Broadcast In Progress</span>
              </div>
              <span className="text-slate-400 font-semibold text-[11px]">Nyabugogo &bull; CBD &bull; Kimironko &bull; Kanombe Airport</span>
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

        {/* ─── Why In-Bus Digital? Cards Grid (Hover elevated cards) ─── */}
        <div className="space-y-12 pt-8">
          <div className="text-center space-y-3">
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Strategic Media Advantage
            </span>
            <h2
              className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why In-Bus Digital?
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
              Transform passive transit minutes into high-recall brand engagement across Kigali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_IN_BUS_BENEFITS.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className={`group relative p-8 rounded-[2rem] bg-[#0A0F1D]/80 border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(255,0,79,0.18)] flex flex-col justify-between backdrop-blur-md ${
                    idx === 6 ? "md:col-span-2 lg:col-span-3 bg-gradient-to-r from-[#0A0F1D] via-[#121A2F] to-[#0A0F1D]" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-13 h-13 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider">
                        {b.tag}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-black text-white uppercase tracking-tight group-hover:text-[#FF004F] transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {b.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {b.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-white transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#FF004F]" />
                    <span>Included in every active flight</span>
                  </div>
                </div>
              );
            })}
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
