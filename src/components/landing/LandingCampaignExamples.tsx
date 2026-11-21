"use client";

import React, { useState, useEffect, useMemo, memo } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Target, Tag, Megaphone, X, ArrowUpRight } from "lucide-react";

interface CampaignItem {
  id: string;
  title: string;
  desc: string;
  imageSrc: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  accentColor: string;
  accentDot: string;
}

const CAMPAIGNS: CampaignItem[] = [
  {
    id: "awareness",
    title: "AWARENESS & ENGAGEMENT",
    desc: "Drive interaction with QR codes and gamified scanning prompts that commuters engage with on every ride.",
    imageSrc: "/images/campaigns/campaign-mockup-scanwin-4k.webp",
    icon: Target,
    accent: "CAPTIVE AUDIENCE",
    iconBg: "bg-[#FF0055]/15",
    iconBorder: "border-[#FF0055]/30",
    iconColor: "text-[#FF0055]",
    accentColor: "text-[#FF0055]",
    accentDot: "bg-[#FF0055]",
  },
  {
    id: "sales",
    title: "SALES & PROMOTIONS",
    desc: "Track redemptions with unique promo codes broadcast citywide, turning daily commutes into conversion moments.",
    imageSrc: "/images/campaigns/campaign-mockup-promo-4k.webp",
    icon: Tag,
    accent: "MEASURABLE RESULTS",
    iconBg: "bg-[#F59E0B]/15",
    iconBorder: "border-[#F59E0B]/30",
    iconColor: "text-[#FBBF24]",
    accentColor: "text-[#FBBF24]",
    accentDot: "bg-[#FBBF24]",
  },
  {
    id: "launch",
    title: "PRODUCT LAUNCH",
    desc: "Build citywide awareness and generate qualified enquiries for new services, products, or brand moments.",
    imageSrc: "/images/campaigns/campaign-mockup-launch-4k.webp",
    icon: Megaphone,
    accent: "CITY-SCALE REACH",
    iconBg: "bg-[#3B82F6]/15",
    iconBorder: "border-[#3B82F6]/30",
    iconColor: "text-[#60A5FA]",
    accentColor: "text-[#60A5FA]",
    accentDot: "bg-[#60A5FA]",
  },
];

const LandingCampaignExamples = memo(function LandingCampaignExamples() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const active = useMemo(
    () => CAMPAIGNS.find((c) => c.id === activeModal),
    [activeModal]
  );

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal]);

  return (
    <section
      id="campaign-examples"
      className="py-12 sm:py-20 lg:py-24 bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* ── Background Subtle Glows ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "1050px",
          height: "520px",
          background:
            "radial-gradient(ellipse at center, rgba(255,0,85,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-10 right-10 pointer-events-none"
        style={{
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">

        {/* ── 1. CENTERED SECTION HEADER ── */}
        <div className="mb-10 sm:mb-16 text-center max-w-3xl mx-auto space-y-3.5">
          <div className="w-10 h-1 bg-[#FF0055] rounded-full shadow-[0_0_12px_#FF0055] mx-auto" />
          <h2
            className="text-[clamp(1.35rem,4.3vw,1.95rem)] sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-tight drop-shadow-sm"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Campaign <span className="text-[#FF0055]">Examples</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed">
            Illustrative campaign concepts showing how brands engage Kigali&apos;s daily commuters with high-impact in-bus digital displays.
          </p>
        </div>

        {/* ── 2. STRICT 3-COLUMN CSS GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 items-stretch">
          {CAMPAIGNS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#16161D] to-[#0E0E13] border border-white/10 hover:border-white/25 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_24px_60px_-12px_rgba(255,0,85,0.18),inset_0_1px_0_rgba(255,255,255,0.15)] transition-[transform,border-color,box-shadow] duration-200 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5"
              >
                {/* ── Top: High-Definition In-Bus Screen Mockup ── */}
                <div
                  onClick={() => setActiveModal(item.id)}
                  className="relative w-full aspect-[16/8] cursor-pointer select-none bg-[#05070D] overflow-hidden border-b border-white/[0.06]"
                  title="Click to view full-screen preview"
                >
                  <Image
                    src={item.imageSrc}
                    alt={`${item.title} – In-bus digital screen mockup`}
                    width={1600}
                    height={800}
                    loading="lazy"
                    sizes="(max-width: 767px) 95vw, (max-width: 1200px) 32vw, 480px"
                    className="w-full h-full object-cover object-center select-none group-hover:scale-[1.03] transition-transform duration-500 rounded-t-2xl sm:rounded-t-3xl"
                    quality={82}
                  />
                </div>

                {/* ── Card Content Body ── */}
                <div className="flex-1 p-4 sm:p-6 md:p-5 xl:p-7 flex flex-col justify-between gap-5 sm:gap-6 bg-gradient-to-b from-[#16161D]/50 to-[#0E0E13]/80">
                  
                  {/* Headline & Description */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl ${item.iconBg} border ${item.iconBorder} ${item.iconColor} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-200`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h3
                        className="text-[13px] min-[375px]:text-sm md:text-[13px] lg:text-sm xl:text-base font-black text-white uppercase tracking-tight leading-snug"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed pl-0 sm:pl-12 md:pl-0 xl:pl-12">
                      {item.desc}
                    </p>
                  </div>

                  {/* ── Shared Baseline Footer ── */}
                  <div className="flex flex-wrap items-center justify-between pt-4 border-t border-white/[0.08] gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[10px] md:text-[9px] lg:text-[10px] xl:text-[11px] font-black uppercase tracking-wide xl:tracking-wider min-w-0">
                      <span className={`w-2 h-2 rounded-full ${item.accentDot} shadow-sm shrink-0`} />
                      <span className={`${item.accentColor} leading-tight`}>{item.accent}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveModal(item.id)}
                      className="min-h-[38px] px-3 md:px-2.5 lg:px-3 xl:px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.10] border border-white/10 hover:border-white/25 inline-flex items-center justify-end gap-1.5 text-[11px] md:text-[10.5px] xl:text-xs font-bold text-slate-200 hover:text-white transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 uppercase tracking-wider cursor-pointer group/btn shadow-sm shrink-0 ml-auto"
                    >
                      <span>PREVIEW</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── High-Res Lightbox Modal (Portaled to document.body to escape section containment) ── */}
      {active &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-3 sm:p-6"
            onClick={() => setActiveModal(null)}
          >
            <div
              className="relative max-w-4xl w-full max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#121622] border border-white/15 p-5 sm:p-8 space-y-4 sm:space-y-5 shadow-2xl text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${active.accentColor}`}>
                    Live Kigali Fleet Display
                  </span>
                  <h3
                    className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight mt-0.5"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className="relative w-full aspect-[16/8] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl"
              >
                <Image
                  src={active.imageSrc}
                  alt={active.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="w-full h-full object-cover object-center"
                  quality={90}
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                {active.desc} Broadcast across Accelerate Media&apos;s full-HD 1080p screen network throughout Kigali.
              </p>
            </div>
          </div>,
          document.body
        )}

    </section>
  );
});

export default LandingCampaignExamples;
