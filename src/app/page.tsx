"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadModal, { ModalMode } from "@/components/LeadModal";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import RwandaInteractiveMap from "@/components/RwandaInteractiveMap";
import AudienceCharts from "@/components/AudienceCharts";
import CaseStudyModal from "@/components/CaseStudyModal";
import MediaLightbox from "@/components/MediaLightbox";

import { ADVERTISING_SOLUTIONS } from "@/data/advertisingSolutions";
import { CASE_STUDIES, CaseStudy } from "@/data/caseStudies";
import { COMPANY_PROFILE } from "@/data/companyData";

import {
  ArrowRight,
  Play,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Tv,
  Clock,
  Users,
  ShieldCheck,
  Radio,
  Share2,
  Image as ImageIcon,
  ChevronRight,
  Star,
  Award,
  Zap,
} from "lucide-react";

/* ─── Brand Wave SVG Component ─────────────────────────────────────────── */
function BrandWave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className} ${flip ? "scale-y-[-1]" : ""}`}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 sm:h-20">
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF004F" stopOpacity="0" />
            <stop offset="20%" stopColor="#FF004F" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FF004F" stopOpacity="1" />
            <stop offset="80%" stopColor="#FF004F" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF004F" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Particle wave path */}
        <path
          d="M0,40 C120,10 240,70 360,40 C480,10 600,70 720,35 C840,0 960,65 1080,35 C1200,5 1320,60 1440,40"
          stroke="url(#waveGrad)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          opacity="0.9"
        />
        <path
          d="M0,45 C120,15 240,75 360,45 C480,15 600,75 720,40 C840,5 960,70 1080,40 C1200,10 1320,65 1440,45"
          stroke="url(#waveGrad)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
          opacity="0.5"
        />
        {/* Dot particles */}
        {[0, 120, 240, 360, 480, 600, 720, 840, 960, 1080, 1200, 1320, 1440].map((x, i) => {
          const y = [40, 10, 70, 40, 10, 70, 35, 0, 65, 35, 5, 60, 40][i];
          return (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="3"
              fill="#FF004F"
              opacity={0.6 + (i % 3) * 0.2}
              filter="url(#glow)"
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ─── Channel Comparison Data ───────────────────────────────────────────── */
const CHANNEL_COMPARISON = [
  { channel: "In-Bus Digital Screens", captive: true, avgDwell: "45–120 min", skipRate: "0%", recall: "High", reach: "Daily", color: "#FF004F" },
  { channel: "Highway Billboards", captive: false, avgDwell: "2–3 sec", skipRate: "N/A", recall: "Low", reach: "Intermittent", color: "#4B5563" },
  { channel: "Radio", captive: false, avgDwell: "Passive", skipRate: "High", recall: "Low–Med", reach: "Daily", color: "#6B7280" },
  { channel: "Social Media Video", captive: false, avgDwell: "1–2 sec", skipRate: "42%+", recall: "Very Low", reach: "Fragmented", color: "#6B7280" },
];

/* ─── Solutions Cards ───────────────────────────────────────────────────── */
const SOLUTION_ICONS: Record<string, React.FC<{ className?: string }>> = {
  "in-bus-digital": ({ className }) => <Tv className={className} />,
  "video-campaigns": ({ className }) => <Play className={className} />,
  "brand-awareness-campaigns": ({ className }) => <TrendingUp className={className} />,
  "product-launch-campaigns": ({ className }) => <Zap className={className} />,
  "event-promotions": ({ className }) => <Star className={className} />,
  "public-awareness-campaigns": ({ className }) => <Users className={className} />,
};

/* ─── Trusted Partners (SVG text logos) ────────────────────────────────── */
const PARTNERS = [
  "Bank of Kigali", "MTN Rwanda", "Bralirwa", "RDB", "RURA",
  "Equity Bank", "Airtel Rwanda", "Heineken", "MINEMA", "RRA"
];

/* ════════════════════════════════════════════════════════════════════════ */
/*  PAGE COMPONENT                                                          */
/* ════════════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("proposal");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  const openModal = (mode: ModalMode = "proposal") => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050810] text-white font-sans selection:bg-[#FF004F] selection:text-white overflow-x-hidden">
      <Navbar onRequestProposal={openModal} />

      {/* ═══════════════════════════════════════════════════════
          SECTION 1 — CINEMATIC HERO
      ═══════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden">

        {/* LAYER 1: Full-bleed Kigali night photography */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bus-kigali.jpg"
            alt="Kigali city bus night — Accelerate Media Rwanda"
            fill
            priority
            className="object-cover object-center"
            onLoad={() => setHeroLoaded(true)}
          />
        </div>

        {/* LAYER 2: Dark navy gradient overlay — left heavy for text readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#050810]/95 via-[#050810]/75 to-[#050810]/30" />

        {/* LAYER 3: Bottom-to-top vignette for wave transition */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-64 bg-gradient-to-t from-[#050810] to-transparent" />

        {/* LAYER 4: Subtle red ambient glow (left side, matching poster) */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bg-[#FF004F]/8 blur-[120px] z-10 pointer-events-none" />

        {/* HERO CONTENT */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 pb-24 pt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end min-h-screen">

          {/* LEFT: Brand Hierarchy */}
          <div className="space-y-8">

            {/* Brand Logo — displayed as a brand asset in the hero */}
            <div className={`flex items-center gap-3 transition-all duration-700 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <div className="w-12 h-12 rounded-full bg-[#FF004F] flex items-center justify-center shadow-2xl shadow-[#FF004F]/50">
                <span className="text-white font-black text-2xl leading-none" style={{ fontFamily: "Montserrat, sans-serif" }}>a</span>
              </div>
              <div className="leading-tight">
                <span className="text-white font-bold text-xl tracking-wide block" style={{ fontFamily: "Montserrat, sans-serif" }}>Accelerate</span>
                <span className="text-[#FF004F] font-extrabold text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>Media</span>
              </div>
            </div>

            {/* Poster-style editorial headline */}
            <div className={`transition-all duration-700 delay-100 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.92] tracking-tight uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span className="text-white block">Rwanda's</span>
                <span className="text-white block">First</span>
                <span className="text-[#FF004F] block">In-Bus Digital</span>
                <span className="text-white block">Advertising</span>
                <span className="text-white block">Network</span>
              </h1>
            </div>

            {/* Tagline — spaced out like the poster */}
            <div className={`transition-all duration-700 delay-200 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <p className="text-[11px] sm:text-xs font-bold text-slate-400 tracking-[0.25em] uppercase border-t border-white/10 pt-4">
                Let's Move Your Brand Forward
              </p>
              <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-lg leading-relaxed font-normal">
                Reach thousands of commuters daily through high-impact digital screens across Rwanda's busiest transport corridors.
              </p>
            </div>

            {/* CTAs */}
            <div className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-300 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <button
                onClick={() => openModal("proposal")}
                className="group px-7 py-4 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-2xl shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all flex items-center gap-2.5 text-sm"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <Link
                href="/network-coverage"
                className="group px-7 py-4 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold rounded-lg backdrop-blur-sm transition-all flex items-center gap-2 text-sm"
              >
                <MapPin className="w-4 h-4 text-[#FF004F]" />
                <span>Explore Network</span>
              </Link>
            </div>

            {/* Proof Metrics Strip — bottom of hero */}
            <div className={`grid grid-cols-4 gap-0 border-t border-white/10 pt-6 transition-all duration-700 delay-500 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {[
                { value: "500+", label: "Buses" },
                { value: "1,000+", label: "Screens" },
                { value: "11", label: "Major Routes" },
                { value: "5", label: "Provinces" },
              ].map((stat) => (
                <div key={stat.label} className="text-center border-r border-white/10 last:border-r-0 px-2">
                  <div className="text-xl sm:text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>{stat.value}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Visual badge — "Your Brand. Their Journey." */}
          <div className="hidden lg:flex items-end justify-end pb-8">
            <div className="relative">
              {/* Cinematic screen mockup */}
              <div className="w-64 xl:w-72 rounded-2xl bg-[#0A0F1C]/80 border border-white/10 backdrop-blur-md p-5 shadow-2xl">
                <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-gradient-to-br from-[#1A0A14] to-[#0D1424]">
                  <Image
                    src="/bus-interior-screen.jpg"
                    alt="In-bus advertising screen — Accelerate Media"
                    fill
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-[9px] text-emerald-400 font-mono font-bold uppercase tracking-wider mb-1">● Live Broadcast</div>
                    <div className="text-base font-black text-white leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      YOUR BRAND.<br /><span className="text-[#FF004F]">THEIR JOURNEY.</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-mono">KIGALI – MUSANZE</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">1080P HD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Wave — Hero bottom edge */}
        <div className="relative z-20">
          <BrandWave />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 2 — TRUSTED BY
      ═══════════════════════════════════════════════════════ */}
      <section className="py-12 bg-[#050810] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <p className="text-center text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-8">
            Trusted by Rwanda's Leading Brands & Institutions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="text-slate-500 hover:text-slate-300 text-xs sm:text-sm font-bold uppercase tracking-widest transition-colors duration-200 whitespace-nowrap"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3 — WHY IN-BUS ADVERTISING
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#080C16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">

          {/* Section header */}
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
              The Medium Advantage
            </span>
            <h2
              className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why In-Bus<br /><span className="text-[#FF004F]">Advertising Wins</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              While commuters scroll past social ads and ignore roadside billboards, your brand commands undivided attention on Rwanda's intercity express routes.
            </p>
          </div>

          {/* Two-column layout: interior bus image + comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: Real bus interior photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/bus-interior-screen.jpg"
                  alt="Captive commuter audience watching in-bus digital advertising"
                  width={600}
                  height={400}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C16] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-[10px] font-bold text-[#FF004F] uppercase tracking-widest mb-1">Captive Audience</div>
                  <div className="text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    45–120 Minutes
                  </div>
                  <div className="text-xs text-slate-400">Uninterrupted viewing window per journey</div>
                </div>
              </div>

              {/* Overlay badge */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[#FF004F] flex flex-col items-center justify-center shadow-2xl shadow-[#FF004F]/40">
                <div className="text-white text-xs font-black text-center leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  ZERO<br />SKIP<br />BUTTON
                </div>
              </div>
            </div>

            {/* Right: Channel comparison table */}
            <div className="lg:col-span-7 space-y-3">
              {/* Header row */}
              <div className="grid grid-cols-5 gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest pb-2 border-b border-white/5">
                <div className="col-span-2">Channel</div>
                <div className="text-center">Captive</div>
                <div className="text-center">Avg. Dwell</div>
                <div className="text-center">Skip Rate</div>
              </div>

              {CHANNEL_COMPARISON.map((ch, i) => (
                <div
                  key={ch.channel}
                  className={`grid grid-cols-5 gap-2 items-center p-4 rounded-xl transition-all ${
                    i === 0
                      ? "bg-[#FF004F]/10 border border-[#FF004F]/30"
                      : "bg-[#0D1020] border border-white/5 opacity-70"
                  }`}
                >
                  <div className="col-span-2 flex items-center gap-2.5">
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: ch.color }}
                    />
                    <span className="text-xs font-semibold text-slate-200">{ch.channel}</span>
                  </div>
                  <div className="text-center">
                    {ch.captive ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <div className="w-4 h-0.5 bg-slate-600 mx-auto" />
                    )}
                  </div>
                  <div className="text-center text-xs font-bold text-slate-300 font-mono">{ch.avgDwell}</div>
                  <div className={`text-center text-xs font-bold font-mono ${i === 0 ? "text-emerald-400" : "text-rose-400"}`}>
                    {ch.skipRate}
                  </div>
                </div>
              ))}

              {/* Summary callout */}
              <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-[#FF004F]/10 to-transparent border-l-2 border-[#FF004F]">
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">In-bus digital advertising</strong> is the only medium where commuters are physically present, cannot skip, and have no competing visual distractions for up to two hours per journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BRAND WAVE DIVIDER
      ═══════════════════════════════════════════════════════ */}
      <div className="bg-[#080C16]">
        <BrandWave />
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 4 — NETWORK COVERAGE
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                National Infrastructure
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Route Network<br /><span className="text-[#FF004F]">Coverage</span>
              </h2>
              <p className="text-sm text-slate-400 max-w-lg">
                500+ contracted buses across 11 intercity corridors connecting all five provinces of Rwanda.
              </p>
            </div>
            <Link
              href="/network-coverage"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold rounded-lg hover:border-[#FF004F]/60 hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Full Coverage Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Map */}
          <div className="rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
            <RwandaInteractiveMap />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 5 — ADVERTISING SOLUTIONS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#080C16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                What We Offer
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Advertising<br /><span className="text-[#FF004F]">Solutions</span>
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold rounded-lg hover:border-[#FF004F]/60 hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>View All Formats & Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3-column grid of premium solution cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADVERTISING_SOLUTIONS.map((sol) => {
              const Icon = SOLUTION_ICONS[sol.id] || Tv;
              return (
                <Link
                  key={sol.id}
                  href="/solutions"
                  className="group relative p-6 rounded-2xl bg-[#0A0F1C] border border-white/5 hover:border-[#FF004F]/40 transition-all duration-300 flex flex-col gap-5 overflow-hidden"
                >
                  {/* Background glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF004F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative">
                    <div className="w-11 h-11 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/20 flex items-center justify-center text-[#FF004F] mb-4 group-hover:bg-[#FF004F]/20 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-[10px] font-bold text-[#FF004F] uppercase tracking-widest mb-1">{sol.code}</div>
                    <h3 className="text-base font-black text-white leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {sol.headline}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2 line-clamp-2">
                      {sol.tagline}
                    </p>
                  </div>

                  <div className="relative mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {sol.recommendedFor.slice(0, 2).map((rec) => (
                        <span key={rec} className="px-2 py-0.5 rounded text-[10px] bg-[#141E32] text-slate-400">
                          {rec}
                        </span>
                      ))}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF004F] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BRAND WAVE DIVIDER
      ═══════════════════════════════════════════════════════ */}
      <div className="bg-[#080C16]">
        <BrandWave />
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 6 — AUDIENCE INSIGHTS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                Who We Reach
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Audience<br /><span className="text-[#FF004F]">Insights</span>
              </h2>
              <p className="text-sm text-slate-400 max-w-lg">
                Rwanda's intercity bus commuters are economically active, smartphone-equipped professionals — your core market in motion.
              </p>
            </div>
            <Link
              href="/audience-insights"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold rounded-lg hover:border-[#FF004F]/60 hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Full Demographics Report</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/5">
            <AudienceCharts />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7 — CAMPAIGN SUCCESS STORIES
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#080C16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                Proven Performance
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Campaign<br /><span className="text-[#FF004F]">Success Stories</span>
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold rounded-lg hover:border-[#FF004F]/60 hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                onClick={() => setSelectedStudy(study)}
                className="group text-left relative rounded-2xl bg-[#0A0F1C] border border-white/5 hover:border-[#FF004F]/40 transition-all duration-300 overflow-hidden"
              >
                {/* Visual proof header */}
                <div className="relative h-48 bg-gradient-to-br from-[#1A0812] to-[#0A0F1C] flex items-end p-6 overflow-hidden">
                  {/* Abstract route visualization */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 200">
                    <path d="M0,100 Q100,20 200,100 T400,100" stroke="#FF004F" strokeWidth="2" fill="none" />
                    <path d="M0,120 Q100,40 200,120 T400,120" stroke="#FF004F" strokeWidth="1" fill="none" opacity="0.5" />
                    {[50, 150, 250, 350].map(x => (
                      <circle key={x} cx={x} cy={100} r="4" fill="#FF004F" opacity="0.8" />
                    ))}
                  </svg>
                  <div className="absolute top-4 right-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#FF004F]/20 border border-[#FF004F]/40 text-[#FF004F] text-[10px] font-bold uppercase tracking-wide">
                      {study.badge}
                    </span>
                  </div>
                  {/* Key metric — visual proof first */}
                  <div>
                    <div className="text-4xl font-black text-[#FF004F]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {study.results[0]?.metric}
                    </div>
                    <div className="text-sm font-bold text-white">{study.results[0]?.value}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{study.industry} • {study.duration}</div>
                  <h3 className="text-base font-black text-white leading-snug group-hover:text-[#FF004F] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {study.title}
                  </h3>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5">
                    {study.results.map((r, i) => (
                      <div key={i} className="text-center">
                        <div className="text-base font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>{r.metric}</div>
                        <div className="text-[10px] text-slate-500">{r.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-1 text-xs text-[#FF004F] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Read Full Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8 — MEDIA GALLERY
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                Visual Proof
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Fleet &amp;<br /><span className="text-[#FF004F]">Campaign Gallery</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold rounded-lg hover:border-[#FF004F]/60 hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/5">
            <MediaLightbox />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BRAND WAVE DIVIDER
      ═══════════════════════════════════════════════════════ */}
      <div className="bg-[#050810]">
        <BrandWave />
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 9 — ABOUT ACCELERATE MEDIA
      ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-[#080C16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left: Kigali aerial image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/kigali-skyline-aerial.jpg"
                  alt="Kigali Rwanda — Accelerate Media Rwanda network"
                  width={600}
                  height={400}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C16]/60 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <div className="text-[10px] font-bold text-[#FF004F] uppercase tracking-widest mb-1">Kigali, Rwanda</div>
                  <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>Our Home Market</div>
                </div>
              </div>

              {/* Stat badges */}
              <div className="absolute -bottom-5 -right-5 p-4 rounded-xl bg-[#FF004F] shadow-2xl shadow-[#FF004F]/40">
                <div className="text-2xl font-black text-white text-center" style={{ fontFamily: "Montserrat, sans-serif" }}>2023</div>
                <div className="text-[10px] text-white/80 text-center uppercase tracking-wider">Founded</div>
              </div>
            </div>

            {/* Right: Company narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-[#FF004F] uppercase tracking-[0.25em]">
                  Our Story
                </span>
                <h2
                  className="text-4xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  About<br /><span className="text-[#FF004F]">Accelerate Media</span>
                </h2>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {COMPANY_PROFILE.story.narrative.slice(0, 2).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Core values in a 2-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {COMPANY_PROFILE.coreValues.slice(0, 4).map((val) => (
                  <div key={val.code} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF004F]/10 border border-[#FF004F]/20 flex items-center justify-center text-[#FF004F] shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{val.title}</div>
                      <div className="text-[11px] text-slate-400 leading-relaxed mt-0.5 line-clamp-2">{val.principle}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#FF004F] text-sm font-bold hover:gap-3 transition-all"
              >
                <span>Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 10 — FINAL CINEMATIC CTA
      ═══════════════════════════════════════════════════════ */}
      <section className="relative py-32 sm:py-40 overflow-hidden">

        {/* Background: cinematic city photography */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bus-kigali.jpg"
            alt="Rwanda transit — Accelerate Media Rwanda"
            fill
            className="object-cover object-center scale-105"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-[#050810]/85" />
        {/* Left red glow */}
        <div className="absolute top-0 right-0 w-[500px] h-full bg-[#FF004F]/10 blur-[100px] z-10 pointer-events-none" />

        {/* Brand wave top */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <BrandWave flip />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-8">
          {/* Brand mark */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#FF004F] flex items-center justify-center shadow-2xl shadow-[#FF004F]/50">
              <span className="text-white font-black text-xl leading-none" style={{ fontFamily: "Montserrat, sans-serif" }}>a</span>
            </div>
          </div>

          <h2
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Let's Move<br />Your Brand<br /><span className="text-[#FF004F]">Forward.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Connect with Rwanda's audiences through the country's leading in-bus digital advertising network. Schedule a proposal meeting with our enterprise media team.
          </p>

          {/* Tagline */}
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.4em]">
            People in Motion. Brands in Focus.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => openModal("proposal")}
              className="group w-full sm:w-auto px-10 py-5 bg-[#FF004F] hover:bg-[#E60046] text-white font-black rounded-xl shadow-2xl shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all text-sm flex items-center justify-center gap-3"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Request Proposal</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => openModal("consultation")}
              className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold rounded-xl backdrop-blur-sm transition-all text-sm"
            >
              Schedule Consultation
            </button>
          </div>

          {/* Contact row */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-500">
            <span>📞 +250 788 310 900</span>
            <span>•</span>
            <span>✉ commercial@acceleratemedia.rw</span>
            <span>•</span>
            <span>📍 Kigali Heights, Kimihurura</span>
          </div>
        </div>

        {/* Brand wave bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <BrandWave />
        </div>
      </section>

      <Footer onRequestProposal={openModal} />

      {/* Modals */}
      <LeadModal
        isOpen={modalOpen}
        initialMode={modalMode}
        onClose={() => setModalOpen(false)}
      />
      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onRequestProposal={() => {
          setSelectedStudy(null);
          openModal("proposal");
        }}
      />
      <WhatsAppFloatingButton />
    </div>
  );
}
