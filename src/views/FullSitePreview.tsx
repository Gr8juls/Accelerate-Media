"use client";

import React, { useState, lazy, Suspense, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import ViewportDeferred from "@/components/common/ViewportDeferred";

// ─── Full-site heavy components: lazy-loaded only when ?view=full ──────────
const Navbar              = lazy(() => import("@/components/layout/Navbar"));
const Footer              = lazy(() => import("@/components/layout/Footer"));
const BrandWave           = lazy(() => import("@/components/common/BrandWave"));
const LeadModal           = lazy(() => import("@/components/common/LeadModal"));
const WhatsAppFloatingButton = lazy(() => import("@/components/common/WhatsAppFloatingButton"));
const RwandaInteractiveMap   = lazy(() => import("@/components/interactive/RwandaInteractiveMap"));
const AudienceCharts      = lazy(() => import("@/components/interactive/AudienceCharts"));
const CaseStudyModal      = lazy(() => import("@/components/interactive/CaseStudyModal"));
const MediaLightbox       = lazy(() => import("@/components/interactive/MediaLightbox"));

import type { ModalMode } from "@/components/common/LeadModal";
import { ADVERTISING_SOLUTIONS } from "@/data/advertisingSolutions";
import { CASE_STUDIES, type CaseStudy } from "@/data/caseStudies";
import { COMPANY_PROFILE } from "@/data/companyData";

// ─── Lucide icons: only what full site uses ────────────────────────────────
import {
  ArrowRight,
  Play,
  TrendingUp,
  MapPin,
  Tv,
  Clock,
  Users,
  ShieldCheck,
  ChevronRight,
  Star,
  Zap,
  Bus,
  Eye,
  Activity,
} from "lucide-react";

/* ─── Channel Comparison Data ───────────────────────────────────────────── */
const CHANNEL_COMPARISON = [
  {
    channel: "In-Bus Digital Screens",
    captive: true,
    avgDwell: "45–120 min",
    skipRate: "0% Non-Skippable",
    recall: "84% High Recall",
    reach: "Daily Captive",
    color: "#FF004F",
    highlight: true,
  },
  {
    channel: "Highway Billboards",
    captive: false,
    avgDwell: "2–3 sec",
    skipRate: "Glance Only",
    recall: "Low–Med",
    reach: "Transient",
    color: "#4B5563",
    highlight: false,
  },
  {
    channel: "Radio Commercials",
    captive: false,
    avgDwell: "Passive Audio",
    skipRate: "High Station Switching",
    recall: "Low–Med",
    reach: "Fragmented",
    color: "#4B5563",
    highlight: false,
  },
  {
    channel: "Social Media Ads",
    captive: false,
    avgDwell: "1.2 sec",
    skipRate: "82% Swiped Away",
    recall: "Very Low",
    reach: "Algorithm Dependent",
    color: "#4B5563",
    highlight: false,
  },
  {
    channel: "Traditional TV",
    captive: false,
    avgDwell: "Fixed Location",
    skipRate: "Ad Break Skips",
    recall: "Medium",
    reach: "Home Bound",
    color: "#4B5563",
    highlight: false,
  },
];

/* ─── Partners & Enterprise Clients Categories ──────────────────────────── */
const PARTNER_CATEGORIES = [
  {
    category: "Strategic Government & Regulatory",
    logos: ["RDB Rwanda", "RURA Rwanda", "MINEMA", "Rwanda Revenue Authority"],
  },
  {
    category: "National Transport Operators",
    logos: ["Ritco Express", "Volcano Express", "Horizon Express", "Capital Express"],
  },
  {
    category: "Corporate & Enterprise Sectors",
    logos: [
      "Commercial Banking Groups",
      "Telecommunications Networks",
      "Fast-Moving Consumer Goods",
      "FinTech & Mobile Payments",
      "Insurance & Investment",
      "Retail & Hospitality",
    ],
  },
  {
    category: "Civic & Development Sectors",
    logos: ["Private Sector Associations", "National ICT Initiatives"],
  },
];

/* ─── Solution Icon Resolver ────────────────────────────────────────────── */
const SOLUTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "in-bus-digital": Tv,
  "video-campaigns": Play,
  "brand-awareness-campaigns": TrendingUp,
  "product-launch-campaigns": Zap,
  "event-promotions": Star,
  "public-awareness-campaigns": Users,
};

/* ════════════════════════════════════════════════════════════════════════ */
/*  HOMEPAGE COMPONENT                                                      */
/* ════════════════════════════════════════════════════════════════════════ */
export default function FullSitePreview({
  initialSiteMode,
  phase1View,
}: {
  initialSiteMode: "phase1" | "full";
  phase1View: React.ReactNode;
}) {
  const [siteMode, setSiteMode] = useState<"phase1" | "full">(initialSiteMode);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("proposal");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const openModal = useCallback((mode: ModalMode = "proposal") => {
    setModalMode(mode);
    setModalOpen(true);
  }, []);

  // Phase 1 is the primary fast path — renders without loading full-site JS
  if (siteMode === "phase1") {
    return phase1View;
  }

  return (
    <div className="min-h-screen bg-[#050810] text-white font-sans selection:bg-[#FF004F] selection:text-white overflow-x-clip">
      {/* Top Banner when viewing Full Site in preview mode */}
      <aside 
        aria-label="Preview Controls" 
        className="bg-[#141A2A] border-b border-[#232F46] pt-16 sm:pt-20 pb-2.5 px-3 sm:px-4 text-center text-xs text-slate-300 flex flex-wrap items-center justify-center gap-2 sm:gap-3 relative z-20"
      >
        <span className="font-semibold text-amber-400">Full Corporate Website Preview Mode</span>
        <span className="text-slate-600 hidden sm:inline">|</span>
        <button
          type="button"
          onClick={() => setSiteMode("phase1")}
          className="text-[#FF004F] hover:underline font-bold transition-colors cursor-pointer"
        >
          ← Return to Phase 1 Lead Generation Landing Page
        </button>
      </aside>

      {/* SECTION 5: ENTERPRISE NAVIGATION */}
      <Suspense fallback={null}>
        <Navbar onRequestProposal={openModal} />
      </Suspense>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3 — CINEMATIC ENTERPRISE HERO
          Immediate Visual Impression: "Accelerate Media owns digital advertising screens inside buses across Rwanda."
      ═══════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[min(100vh,900px)] flex flex-col justify-end overflow-hidden pt-4 lg:pt-0">
        
        {/* SECTION 4: LAYERED BACKGROUND SYSTEM */}
        {/* Layer 1: Kigali Night City & Transit Corridor Photography */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/hero-bus-kigali.jpg"
            alt="Accelerate Media In-Bus Digital Advertising Network Rwanda"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center scale-105 brightness-90 contrast-110"
          />
        </div>

        {/* Layer 2: Transit Infrastructure Overlay & Gradient Vignette */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#050810] via-[#050810]/85 to-[#050810]/40" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/80" />

        {/* Layer 3: Red Route-Line Illumination Glows (Gradient instead of large blur filter) */}
        <div
          className="absolute top-1/4 -left-40 w-[650px] h-[650px] rounded-full z-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,0,79,0.12) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full z-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,0,79,0.1) 0%, transparent 70%)" }}
        />

        {/* Layer 4: Neon Transit Route Paths Grid (Brand DNA Asset #3) */}
        <svg className="absolute inset-0 w-full h-full z-10 opacity-20 pointer-events-none" viewBox="0 0 1440 900">
          <path d="M-100,500 Q300,200 700,550 T1500,400" stroke="#FF004F" strokeWidth="3" fill="none" />
          <path d="M-50,600 Q450,250 850,650 T1600,350" stroke="#FF004F" strokeWidth="1.5" fill="none" opacity="0.6" />
          <circle cx="350" cy="380" r="5" fill="#FF004F" />
          <circle cx="700" cy="550" r="7" fill="#FF004F" />
          <circle cx="1100" cy="460" r="5" fill="#FF004F" />
        </svg>

        {/* HERO CONTENT CONTAINER */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 pb-12 sm:pb-16 pt-12 sm:pt-20 lg:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center min-h-[82vh]">
          
          {/* LEFT COLUMN: BRAND DNA & EDITORIAL HEADLINE */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
            
            {/* Brand Emblem & Authority Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/15 border border-[#FF004F]/40 shadow-md shadow-[#FF004F]/20">
                <span className="w-2 h-2 rounded-full bg-[#FF004F]" />
                <span className="text-[10px] sm:text-[11px] font-black text-white tracking-widest uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Rwanda&apos;s Exclusive Transit Media Network
                </span>
              </div>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">• Kigali &amp; All 5 Provinces</span>
            </div>

            {/* Poster Artwork Editorial Headline — Sleek Proportioned 3-Line Composition */}
            <div className="space-y-2">
              <h1
                className="text-[clamp(1.65rem,7.2vw,3.75rem)] font-black leading-[1.08] tracking-tight uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span className="text-white block">Rwanda&apos;s First</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF004F] block">
                  In-Bus Digital
                </span>
                <span className="text-white block">Advertising Network</span>
              </h1>
            </div>

            {/* Subheadline & Value Statement */}
            <div className="space-y-3 border-l-2 border-[#FF004F] pl-4">
              <p className="text-[11px] font-bold text-[#FF004F] tracking-[0.2em] uppercase">
                PEOPLE IN MOTION. BRANDS IN FOCUS.
              </p>
              <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed font-normal">
                Reach commuters where attention matters most through Rwanda&apos;s dedicated transit media network — broadcasting synchronized high-definition video across 500+ express buses daily.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => openModal("proposal")}
                className="group px-6 sm:px-7 py-3.5 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white font-black rounded-xl shadow-xl shadow-[#FF004F]/40 transition-colors flex items-center gap-2.5 text-xs uppercase tracking-wider"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                href="/network-coverage"
                className="group px-5 sm:px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#FF004F]/50 text-white font-bold rounded-xl transition-colors flex items-center gap-2 text-xs uppercase tracking-wider"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MapPin className="w-4 h-4 text-[#FF004F]" />
                <span>Explore Coverage</span>
              </Link>
            </div>

            {/* Metrics Row Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              {[
                { value: "500+", label: "Contracted Buses", sub: "Ritco & Express Fleets" },
                { value: "1,000+", label: "Digital HD Screens", sub: "Full Synchronized Audio" },
                { value: "11", label: "Major Routes", sub: "All 5 Provinces" },
                { value: "National", label: "Coverage", sub: "850,000+ Daily Riders" },
              ].map((stat) => (
                <div key={stat.label} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#FF004F]/30 transition-colors">
                  <div className="text-xl sm:text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    <span className="text-[#FF004F]">{stat.value}</span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-200 mt-0.5" style={{ fontFamily: "Montserrat, sans-serif" }}>{stat.label}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: IMMERSIVE TRANSIT SCREEN SHOWCASE */}
          <div className="lg:col-span-5 relative min-w-0">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-br from-[#0D1424] via-[#0A0F1C] to-[#1A0A14] shadow-2xl shadow-[#FF004F]/20 group">
              
              {/* Outer Showcase Poster Viewport */}
              <div className="relative aspect-[4/4.4] min-[420px]:aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/hero/hero-bus-kigali.jpg"
                  alt="In-bus digital advertising screen inside express transit bus in Kigali"
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 95vw, 42vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80"
                />

                {/* Dark Vignette & Neon Glow Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />

                {/* Real In-Bus HD Screen Simulation Overlay */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#050810]/95 border border-[#FF004F]/50 shadow-xl shadow-[#FF004F]/30">
                  <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-white/10 text-[9px] text-slate-300">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      <span className="font-mono text-emerald-400 font-bold uppercase truncate">LIVE BROADCAST FEED</span>
                    </div>
                    <span className="font-mono bg-[#FF004F]/20 text-[#FF004F] px-1.5 py-0.5 rounded font-bold shrink-0">1080P HD SYNC</span>
                  </div>

                  <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-black border border-white/10">
                    <Image
                      src="/images/hero/bus-interior-screen.jpg"
                      alt="Captive bus audience watching advertising campaign on screen"
                      fill
                      loading="eager"
                      sizes="(max-width: 1023px) 85vw, 36vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[9px] text-[#FF004F] font-black uppercase tracking-wider font-mono">Accelerate Network</div>
                        <div className="text-xs font-black text-white leading-tight uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          YOUR BRAND.<br /><span className="text-[#FF004F]">THEIR JOURNEY.</span>
                        </div>
                      </div>
                      <div className="px-1.5 py-0.5 rounded bg-[#FF004F] text-white text-[9px] font-black uppercase shrink-0">
                        Zero Skip
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Transit Route Overlay Badge (Bottom Right) */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#0A0F1C]/95 border border-white/15 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400 font-mono uppercase text-[9px]">CORRIDOR STATUS</span>
                    <span className="text-emerald-400 font-bold text-[9px] flex items-center gap-1">
                      <Activity className="w-3 h-3" /> ACTIVE NETWORK
                    </span>
                  </div>
                  <div className="text-[11px] sm:text-xs font-black text-white flex items-center justify-between gap-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    <span className="truncate">Kigali Central — Musanze Express</span>
                    <span className="text-[#FF004F] shrink-0">100% Occupancy</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-[#FF004F] to-emerald-400 h-full w-[88%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Wave — Hero bottom edge transition */}
        <div className="relative z-20">
          <BrandWave intensity="vibrant" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7 — NEW TRUSTED BY SECTION
          Display: Strategic Partners, Transport Partners, Corporate Clients, Industry Associations
          Monochrome enterprise logos with high authority
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-[#050810] border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
              INSTITUTIONAL TRUST &amp; ENTERPRISE PARTNERSHIPS
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Trusted by Rwanda&apos;s Leading Brands &amp; Transport Authorities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="p-5 rounded-2xl bg-[#0A0F1C]/80 border border-white/5 hover:border-[#FF004F]/30 transition-colors space-y-4"
              >
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-white/10 pb-2 flex items-center justify-between">
                  <span>{group.category}</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF004F]" />
                </div>
                <div className="space-y-2">
                  {group.logos.map((logo) => (
                    <div
                      key={logo}
                      className="text-xs font-bold text-slate-300 hover:text-white uppercase tracking-wider flex items-center gap-2 transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F]/60" />
                      <span>{logo}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8 — WHY IN-BUS ADVERTISING
          Educational comparison: Transit Screens vs Social Media, Radio, Billboards, TV
          Key Highlights: Captive Audience, Daily Exposure, Non-Skippable Content, Repeat Visibility, Commuter Dwell Time
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 sm:py-32 bg-[#080C16] relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div
          className="absolute top-1/2 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,0,79,0.06) 0%, transparent 70%)" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16 relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
              THE ADVERTISING MEDIUM ADVANTAGE
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why In-Bus Digital<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
                Advertising Wins Attention
              </span>
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              While digital users scroll past social feeds, switch radio stations, and bypass roadside billboards, in-bus digital screens command an undivided, physically captive audience for up to two hours per journey.
            </p>
          </div>

          {/* 5 Pillars Highlight Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: "Captive Audience",
                desc: "Riders seated comfortably with direct eye-level screen visibility.",
                icon: Eye,
                metric: "100%",
              },
              {
                title: "Daily Exposure",
                desc: "500+ express buses continuously operating across major transit corridors.",
                icon: Bus,
                metric: "850k+",
              },
              {
                title: "Non-Skippable",
                desc: "Zero ad-blockers, zero skip buttons, zero visual distractions.",
                icon: ShieldCheck,
                metric: "0% Skip",
              },
              {
                title: "Repeat Visibility",
                desc: "Daily commuters experience minimum 2 broadcast impressions per day.",
                icon: Clock,
                metric: "2x Daily",
              },
              {
                title: "Commuter Dwell Time",
                desc: "Uninterrupted viewing window ranging from 45 to 120 minutes.",
                icon: Zap,
                metric: "45-120 m",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-[#0A0F1C] border border-white/10 hover:border-[#FF004F]/50 transition-[transform,border-color] duration-300 flex flex-col justify-between space-y-4 group hover:-translate-y-1 shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] group-hover:bg-[#FF004F] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-black text-white leading-tight uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#FF004F] font-bold">
                    <span>{pillar.metric}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Matrix & Interior Bus Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            
            {/* Left: In-bus photography proof */}
            <div className="lg:col-span-5 relative min-w-0">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl group">
                <Image
                  src="/images/hero/bus-interior-screen.jpg"
                  alt="Captive commuter audience watching in-bus digital advertising"
                  width={600}
                  height={450}
                  loading="lazy"
                  sizes="(max-width: 1023px) 95vw, 42vw"
                  className="w-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/75 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-1">
                  <div className="text-[10px] font-black text-[#FF004F] uppercase tracking-widest font-mono">REAL IN-FLIGHT EXECUTION</div>
                  <div className="text-2xl font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    45–120 Minutes Dwell Time
                  </div>
                  <div className="text-xs text-slate-300">Synchronized HD video playback with audio across express transit buses</div>
                </div>

                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#FF004F] text-white text-[11px] font-black uppercase shadow-xl tracking-wider">
                  0% Skip Rate
                </div>
              </div>
            </div>

            {/* Right: Detailed Channel Comparison Table */}
            <div className="lg:col-span-7 space-y-4 min-w-0">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Advertising Channel Comparison Breakdown
              </div>

              <div className="space-y-2.5">
                {CHANNEL_COMPARISON.map((ch) => (
                  <div
                    key={ch.channel}
                    className={`p-4 rounded-xl border transition-[border-color,opacity,background-color] ${
                      ch.highlight
                        ? "bg-gradient-to-r from-[#FF004F]/20 via-[#0A0F1C] to-[#0A0F1C] border-[#FF004F]/60 ring-1 ring-[#FF004F]/25 shadow-xl shadow-[#FF004F]/10"
                        : "bg-[#0D1220]/80 border-white/5 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="grid grid-cols-2 min-[460px]:grid-cols-12 gap-2 items-center">
                      <div className="col-span-2 min-[460px]:col-span-4 flex items-center gap-2.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: ch.color }}
                        />
                        <span className={`text-xs font-black uppercase ${ch.highlight ? "text-white text-sm" : "text-slate-300"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                          {ch.channel}
                        </span>
                      </div>

                      <div className="min-[460px]:col-span-2 text-left min-[460px]:text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${ch.captive ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-400"}`}>
                          {ch.captive ? "Captive" : "Passive"}
                        </span>
                      </div>

                      <div className="min-[460px]:col-span-3 text-right min-[460px]:text-center text-xs font-mono font-bold text-slate-200">
                        {ch.avgDwell}
                      </div>

                      <div className="col-span-2 min-[460px]:col-span-3 text-left min-[460px]:text-right">
                        <span className={`text-xs font-mono font-bold ${ch.highlight ? "text-[#FF004F]" : "text-slate-400"}`}>
                          {ch.skipRate}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Callout box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#FF004F]/15 via-[#0A0F1C] to-[#0A0F1C] border-l-4 border-[#FF004F]">
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">Transit Advertising Leadership:</strong> Unlike digital channels plagued by ad fatigue and instant swipes, transit media delivers guaranteed visual attention during key daily commute windows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Wave Divider */}
      <div className="bg-[#080C16]">
        <Suspense fallback={null}>
          <BrandWave intensity="medium" />
        </Suspense>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 9 — NETWORK COVERAGE SECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#050810] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                NATIONAL TRANSIT INFRASTRUCTURE
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Route Network<br /><span className="text-[#FF004F]">Coverage &amp; Corridors</span>
              </h2>
              <p className="text-sm text-slate-300">
                500+ contracted buses connecting Kigali Central Hub with all 5 provinces across Rwanda&apos;s busiest commercial transit arteries.
              </p>
            </div>

            <Link
              href="/network-coverage"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/5 hover:bg-[#FF004F] border border-white/15 hover:border-[#FF004F] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-colors shadow-lg self-start md:self-auto"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Full Interactive Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Infrastructure Interactive Map Container (Viewport-deferred) */}
          <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-[#FF004F]/10 min-w-0">
            <ViewportDeferred
              fallback={<div className="min-h-[480px] bg-[#0A0F1C]" aria-hidden="true" />}
            >
              <Suspense fallback={<div className="min-h-[480px] bg-[#0A0F1C]" aria-hidden="true" />}>
                <RwandaInteractiveMap />
              </Suspense>
            </ViewportDeferred>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 10 — ADVERTISING SOLUTIONS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#080C16] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-14">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                MEDIA FORMATS &amp; FLIGHTING PACKAGES
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Advertising<br /><span className="text-[#FF004F]">Solutions</span>
              </h2>
              <p className="text-sm text-slate-300">
                Targeted commercial formats built for high brand recall, high frequency, and rapid audience scale across Rwanda.
              </p>
            </div>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:border-[#FF004F] hover:text-[#FF004F] transition-colors self-start md:self-auto"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>View Technical Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Solution Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVERTISING_SOLUTIONS.map((sol) => {
              const Icon = SOLUTION_ICONS[sol.id] || Tv;
              return (
                <Link
                  key={sol.id}
                  href="/solutions"
                  className="group relative p-6 sm:p-7 rounded-3xl bg-[#0A0F1C] border border-white/10 hover:border-[#FF004F]/50 transition-[transform,border-color] duration-300 flex flex-col justify-between space-y-6 overflow-hidden shadow-xl hover:-translate-y-1"
                >
                  <div className="space-y-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] group-hover:bg-[#FF004F] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-[10px] font-mono font-bold text-[#FF004F] uppercase tracking-widest">{sol.code}</div>
                    <h3 className="text-lg font-black text-white leading-tight uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {sol.headline}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {sol.tagline}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
                    <span className="text-[11px] font-bold text-slate-300 font-mono">{sol.specs.slotDuration} Video</span>
                    <span className="text-xs font-bold text-[#FF004F] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Explore Format</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Wave Divider */}
      <div className="bg-[#080C16]">
        <Suspense fallback={null}>
          <BrandWave intensity="medium" />
        </Suspense>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 10 (Sequence Step 6) — AUDIENCE INSIGHTS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#050810] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                AUDIENCE REACH &amp; DEMOGRAPHICS
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Audience<br /><span className="text-[#FF004F]">Insights</span>
              </h2>
              <p className="text-sm text-slate-300">
                Rwanda&apos;s intercity bus commuters represent economically active, digitally engaged working professionals — your prime commercial audience in motion.
              </p>
            </div>

            <Link
              href="/audience-insights"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:border-[#FF004F] hover:text-[#FF004F] transition-colors self-start md:self-auto"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>View Demographic Report</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 min-w-0">
            <ViewportDeferred
              fallback={<div className="min-h-[420px] bg-[#0D1424]" aria-hidden="true" />}
            >
              <Suspense fallback={<div className="min-h-[420px] bg-[#0D1424]" aria-hidden="true" />}>
                <AudienceCharts />
              </Suspense>
            </ViewportDeferred>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 11 (Sequence Step 7) — CAMPAIGN SUCCESS STORIES
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#080C16] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-14">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                PROVEN CAMPAIGN PERFORMANCE
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Campaign<br /><span className="text-[#FF004F]">Success Stories</span>
              </h2>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:border-[#FF004F] hover:text-[#FF004F] transition-colors self-start md:self-auto"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Case Studies Grid — Visual Proof First */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {CASE_STUDIES.map((study) => (
              <button
                type="button"
                key={study.id}
                onClick={() => setSelectedStudy(study)}
                className="group text-left relative rounded-3xl bg-[#0A0F1C] border border-white/10 hover:border-[#FF004F]/50 transition-[transform,border-color] duration-300 overflow-hidden shadow-2xl hover:-translate-y-1 min-w-0"
              >
                {/* Visual Proof Header */}
                <div className="relative h-56 bg-gradient-to-br from-[#1A0812] via-[#0A0F1C] to-black flex items-end p-5 sm:p-7 overflow-hidden">
                  <Image
                    src="/images/hero/bus-interior-screen.jpg"
                    alt={study.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 95vw, 48vw"
                    className="object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-[transform,opacity] duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-[#0A0F1C]/40 to-transparent" />
                  
                  <div className="absolute top-4 sm:top-5 right-4 sm:right-5 left-4 sm:left-auto flex justify-end">
                    <span className="px-3 py-1 rounded-full bg-[#FF004F]/30 border border-[#FF004F]/60 text-[#FF004F] text-[10px] font-black uppercase tracking-wider font-mono truncate max-w-full">
                      {study.badge}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1">
                    <div className="text-[10px] font-black text-[#FF004F] uppercase tracking-widest font-mono">PRIMARY RESULT IMPRESSIONS</div>
                    <div className="text-3xl sm:text-4xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {study.results[0]?.metric}
                    </div>
                    <div className="text-xs text-slate-300 font-bold">{study.results[0]?.value}</div>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-7 space-y-4">
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                    {study.industry} • {study.duration}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white leading-snug group-hover:text-[#FF004F] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {study.title}
                  </h3>
                  
                  <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 pt-4 border-t border-white/10">
                    {study.results.map((r, i) => (
                      <div key={i} className="text-center p-2 rounded-lg bg-white/[0.02] min-w-0">
                        <div className="text-xs sm:text-sm font-black text-white truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>{r.metric}</div>
                        <div className="text-[10px] text-slate-400 truncate">{r.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-[#FF004F] font-bold">
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 12 (Sequence Step 8) — MEDIA GALLERY
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#050810] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                FLEET &amp; IN-BUS SCREEN PROOF
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Media<br /><span className="text-[#FF004F]">Gallery &amp; Operations</span>
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:border-[#FF004F] hover:text-[#FF004F] transition-colors self-start md:self-auto"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Explore Complete Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 min-w-0">
            <ViewportDeferred
              fallback={<div className="min-h-[380px] bg-[#0D1424]" aria-hidden="true" />}
            >
              <Suspense fallback={<div className="min-h-[380px] bg-[#0D1424]" aria-hidden="true" />}>
                <MediaLightbox />
              </Suspense>
            </ViewportDeferred>
          </div>
        </div>
      </section>

      {/* Brand Wave Divider */}
      <div className="bg-[#050810]">
        <Suspense fallback={null}>
          <BrandWave intensity="vibrant" />
        </Suspense>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 9 — ABOUT ACCELERATE MEDIA
      ═══════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28 bg-[#080C16] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left: Aerial Kigali visual */}
            <div className="lg:col-span-5 relative min-w-0">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 group">
                <Image
                  src="/images/hero/kigali-skyline-aerial.webp"
                  alt="Kigali Rwanda — Accelerate Media Network"
                  width={600}
                  height={450}
                  loading="lazy"
                  sizes="(max-width: 1023px) 95vw, 42vw"
                  className="w-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/75 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6">
                  <div className="text-[10px] font-black text-[#FF004F] uppercase tracking-widest font-mono">KIGALI, RWANDA</div>
                  <div className="text-xl font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>Our Home Market</div>
                </div>
              </div>

              <div className="absolute -bottom-4 right-3 sm:-bottom-6 sm:-right-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FF004F] to-[#E60046] shadow-2xl shadow-[#FF004F]/40 border border-white/20">
                <div className="text-3xl font-black text-white text-center" style={{ fontFamily: "Montserrat, sans-serif" }}>2023</div>
                <div className="text-[10px] text-white/90 text-center font-bold uppercase tracking-wider">Established in Kigali</div>
              </div>
            </div>

            {/* Right: Narrative */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div className="space-y-3">
                <span className="text-[11px] font-black text-[#FF004F] uppercase tracking-[0.3em]" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  OUR MISSION &amp; VISION
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-black text-white leading-[1.05] uppercase"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {COMPANY_PROFILE.coreValues.slice(0, 4).map((val) => (
                  <div key={val.code} className="p-4 rounded-xl bg-[#0A0F1C] border border-white/5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>{val.title}</div>
                      <div className="text-[11px] text-slate-400 leading-relaxed mt-0.5 line-clamp-2">{val.principle}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[#FF004F] text-xs font-black uppercase tracking-wider transition-colors"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 10 — FINAL CINEMATIC CTA
      ═══════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-36 lg:py-44 overflow-hidden bg-[#050810]">
        
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/hero-bus-kigali.jpg"
            alt="Rwanda transit media — Accelerate Media Rwanda"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-25 brightness-75"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050810] via-[#050810]/90 to-[#050810]" />
        
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,0,79,0.1) 0%, transparent 70%)" }}
        />

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6 sm:space-y-8">
          
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FF004F]/15 border border-[#FF004F]/40">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] shrink-0" />
            <span className="text-[10px] sm:text-xs font-black text-white uppercase tracking-widest" style={{ fontFamily: "Montserrat, sans-serif" }}>
              ENTERPRISE ADVERTISING FLIGHTING AVAILABLE
            </span>
          </div>

          <h2
            className="text-[clamp(1.85rem,9vw,5.5rem)] font-black text-white leading-[0.95] uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Let&apos;s Move<br />Your Brand<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF004F]">
              Forward.
            </span>
          </h2>

          <p className="text-sm sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Schedule a campaign consultation with our media planning team to lock in prime corridor screen inventory across Rwanda.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => openModal("proposal")}
              className="group w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white font-black rounded-xl shadow-2xl shadow-[#FF004F]/40 transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-3"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Request Proposal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              type="button"
              onClick={() => openModal("consultation")}
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold rounded-xl transition-colors text-xs uppercase tracking-wider"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Schedule Consultation
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-6 text-xs text-slate-400 font-mono">
            <span>📞 +250 796 883 398</span>
            <span className="hidden sm:inline">•</span>
            <span>✉ hello@acceleratemedia.rw</span>
            <span className="hidden sm:inline">•</span>
            <span>📍 P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20">
          <Suspense fallback={null}>
            <BrandWave intensity="vibrant" />
          </Suspense>
        </div>
      </section>

      {/* FOOTER */}
      <Suspense fallback={null}>
        <Footer onRequestProposal={openModal} />
      </Suspense>

      {/* MODALS & FLOATING CONTROLS (Mounted on demand) */}
      {modalOpen && (
        <Suspense fallback={null}>
          <LeadModal
            key={modalMode}
            isOpen={modalOpen}
            initialMode={modalMode}
            onClose={() => setModalOpen(false)}
          />
        </Suspense>
      )}
      {selectedStudy && (
        <Suspense fallback={null}>
          <CaseStudyModal
            study={selectedStudy}
            onClose={() => setSelectedStudy(null)}
            onRequestProposal={() => {
              setSelectedStudy(null);
              openModal("proposal");
            }}
          />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <WhatsAppFloatingButton />
      </Suspense>
    </div>
  );
}
