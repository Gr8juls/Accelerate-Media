"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Play, X, Clock, QrCode, Tag } from "lucide-react";

/** Custom crisp outline icons matching the second-page visual system */
const PeopleOutlineIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="14" cy="6.5" r="3" />
    <circle cx="6.2" cy="8.2" r="2.2" />
    <circle cx="21.8" cy="8.2" r="2.2" />
    <path d="M8.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <path d="M2 18.5c0-2.2 1.8-3.8 4.2-3.8 1.1 0 2.1.3 2.9.9" />
    <path d="M26 18.5c0-2.2-1.8-3.8-4.2-3.8-1.1 0-2.1.3-2.9.9" />
  </svg>
);

const AscendingBarsIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="15" width="3.2" height="6" rx="1" />
    <rect x="8.3" y="11" width="3.2" height="10" rx="1" />
    <rect x="13.6" y="7" width="3.2" height="14" rx="1" />
    <rect x="18.9" y="3" width="3.2" height="18" rx="1" />
  </svg>
);

const StudentCapIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M22 10L12 5 2 10l10 5 10-5z" />
    <path d="M6 12v4.5c0 1.8 2.7 3 6 3s6-1.2 6-3V12" />
    <path d="M22 10v6" />
  </svg>
);

const BriefcaseOutlineIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
    <path d="M3 12.5h18" />
    <circle cx="12" cy="12.5" r="0.8" fill="currentColor" />
  </svg>
);

const BusOutlineIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="4" y="3" width="16" height="15" rx="2.8" />
    <path d="M4 11h16" />
    <circle cx="7.8" cy="14.5" r="0.9" fill="currentColor" />
    <circle cx="16.2" cy="14.5" r="0.9" fill="currentColor" />
    <path d="M6.5 18v2" />
    <path d="M17.5 18v2" />
  </svg>
);

const PILLAR_FEATURES = [
  {
    icon: PeopleOutlineIcon,
    title: "Large, Diverse Audience",
    desc: "Reach hundreds of thousands of commuters across Kigali.",
  },
  {
    icon: Clock,
    title: "High Dwell Time",
    desc: "A focused, distraction-free environment for stronger brand recall.",
  },
  {
    icon: QrCode,
    title: "QR Codes",
    desc: "Drive instant action with sign-ups, offers and downloads.",
  },
  {
    icon: Tag,
    title: "Promo Codes",
    desc: "Create exclusive offers and track campaign performance.",
  },
  {
    icon: AscendingBarsIcon,
    title: "Measurable Results",
    desc: "Track engagement, redemptions and campaign impact.",
  },
];

const AUDIENCE_SEGMENTS = [
  {
    title: "Students",
    desc: "A young, connected audience",
    image: "/media/audience-students-v4.webp",
    alt: "University student with white headphones riding a Kigali bus",
    icon: StudentCapIcon,
  },
  {
    title: "Professionals",
    desc: "High-value, working audience",
    image: "/media/audience-professionals-v4.webp",
    alt: "Young Kigali professional commuting by bus",
    icon: BriefcaseOutlineIcon,
  },
  {
    title: "Families",
    desc: "Broad, everyday appeal",
    image: "/media/audience-families-v4.webp",
    alt: "Mother and young child smiling together on a Kigali bus",
    icon: PeopleOutlineIcon,
  },
  {
    title: "Everyday Commuters",
    desc: "A large and consistent audience",
    image: "/media/audience-commuters-v4.webp",
    alt: "Everyday commuter smiling inside a Kigali public bus",
    icon: BusOutlineIcon,
  },
];

export default function LandingWhyInBus() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div id="why-in-bus" className="relative overflow-hidden bg-[#08060A] scroll-mt-20 sm:scroll-mt-[124px]">
      {/* ════════════════════════════════════════════════════════════════════
          BAND 1: WHY IN-BUS ADVERTISING — Dark Showcase & 3 Slanted Cards
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-24 bg-[#070509] text-white overflow-hidden">
        {/* Ambient Hot-Pink Lighting */}
        <div
          className="absolute -top-24 right-1/4 w-[680px] h-[520px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,0,85,0.28) 0%, rgba(160,0,70,0.10) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-1/3 -left-24 w-[420px] h-[420px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,0,85,0.16) 0%, transparent 70%)",
          }}
        />

        {/* Sweeping Hot-Pink Neon Wave Ribbons across the bottom/right */}
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-36 sm:h-48 lg:h-56 pointer-events-none z-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="whyWaveGrad1" x1="0%" y1="50%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF0055" stopOpacity="0" />
              <stop offset="32%" stopColor="#FF0055" stopOpacity="0.45" />
              <stop offset="72%" stopColor="#FF2E79" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FF0055" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="whyWaveGrad2" x1="0%" y1="80%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#990038" stopOpacity="0" />
              <stop offset="45%" stopColor="#FF0055" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FF5599" stopOpacity="0.9" />
            </linearGradient>
            <filter id="neonWaveGlow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,190 C280,145 520,210 820,175 C1090,144 1280,78 1440,32 L1440,240 L0,240 Z"
            fill="rgba(255, 0, 85, 0.14)"
          />
          <path
            d="M-40,186 C260,148 510,214 820,174 C1090,139 1275,72 1460,24"
            stroke="url(#whyWaveGrad1)"
            strokeWidth="4"
            filter="url(#neonWaveGlow)"
          />
          <path
            d="M-40,208 C310,175 560,224 890,185 C1150,154 1310,98 1460,64"
            stroke="url(#whyWaveGrad2)"
            strokeWidth="2.2"
          />
        </svg>

        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
            {/* Left Copy & Dual CTAs */}
            <div className="lg:col-span-5 space-y-5">
              <div
                className="text-xs sm:text-sm font-extrabold text-[#FF0055] uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                WHY IN-BUS ADVERTISING
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.35rem] xl:text-[2.75rem] 2xl:text-[3.1rem] font-black uppercase leading-[1.03] tracking-tight"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                <span className="text-white block">A HIGH-IMPACT</span>
                <span className="text-white block">CHANNEL TO</span>
                <span className="text-white block">REACH, ENGAGE</span>
                <span className="text-white block">
                  AND <span className="text-[#FF0055]">DRIVE ACTION</span>
                </span>
              </h2>

              <div className="w-16 h-[3px] bg-[#FF0055]" />

              <p
                className="text-sm sm:text-[15.5px] text-white/90 leading-relaxed max-w-md font-normal"
                style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
              >
                Put your brand in front of a large, captive and diverse audience across
                Kigali&apos;s public transport network — with the power to build
                awareness, drive engagement and deliver real results.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#our-network"
                  className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-[10px] bg-[#FF0055] hover:bg-[#dc004a] text-white font-semibold text-sm shadow-[0_8px_24px_-4px_rgba(255,0,85,0.6)] hover:shadow-[0_12px_30px_-4px_rgba(255,0,85,0.75)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                  style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                >
                  <span>Explore the network</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/60 hover:border-[#FF0055] bg-black/45 hover:bg-[#FF0055]/15 text-white transition-all duration-200 cursor-pointer"
                  style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                >
                  <span className="w-6 h-6 rounded-full border border-white/85 group-hover:border-[#FF0055] group-hover:bg-[#FF0055] flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium">Watch overview</span>
                </button>
              </div>
            </div>

            {/* Right Column: 3 Staggered Slanted Engagement Cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-[1fr_1.34fr_1.06fr] items-center max-w-[660px] mx-auto lg:ml-auto lg:mr-0 px-3 sm:px-6">
                {/* Card 1: KIGALI10 Promo Card (tucks cleanly behind center card) */}
                <div className="mt-2 sm:mt-4 -mr-2 sm:-mr-3.5 z-10 group">
                  <div className="relative aspect-[228/373] -skew-x-[10deg] sm:-skew-x-[14deg] rounded-xl sm:rounded-2xl overflow-hidden border-[1.5px] border-white/80 group-hover:border-[#FF0055] shadow-[0_18px_40px_-8px_rgba(0,0,0,0.9)] transition-all duration-300 group-hover:-translate-y-1.5 bg-[#110D14]">
                    <div className="absolute -inset-x-[15%] sm:-inset-x-[21%] inset-y-0 skew-x-[10deg] sm:skew-x-[14deg]">
                      <Image
                        src="/media/why-card-promo-kigali10-v4.webp"
                        alt="Commuter holding KIGALI10 10% off promotional code card inside a Kigali bus"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 32vw, 260px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Card 2: Center Tall SCAN & WIN Phone Card */}
                <div className="z-20 group">
                  <div className="relative aspect-[316/497] -skew-x-[10deg] sm:-skew-x-[14deg] rounded-xl sm:rounded-2xl overflow-hidden border-[1.5px] border-white/90 group-hover:border-[#FF0055] shadow-[0_24px_60px_-6px_rgba(0,0,0,0.95),0_12px_36px_-8px_rgba(255,0,85,0.3)] transition-all duration-300 group-hover:-translate-y-2 bg-[#110D14]">
                    <div className="absolute -inset-x-[15%] sm:-inset-x-[21%] inset-y-0 skew-x-[10deg] sm:skew-x-[14deg]">
                      <Image
                        src="/media/why-card-scan-win-phone-v4.webp"
                        alt="Smartphone displaying Scan and Win QR code promo offer inside a Kigali bus"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 40vw, 340px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Card 3: Smiling Commuter Using Smartphone */}
                <div className="mt-6 sm:mt-10 ml-1.5 sm:ml-3 z-10 group">
                  <div className="relative aspect-[248/363] -skew-x-[10deg] sm:-skew-x-[14deg] rounded-xl sm:rounded-2xl overflow-hidden border-[1.5px] border-white/80 group-hover:border-[#FF0055] shadow-[0_18px_40px_-8px_rgba(0,0,0,0.9)] transition-all duration-300 group-hover:-translate-y-1.5 bg-[#110D14]">
                    <div className="absolute -inset-x-[14%] sm:-inset-x-[19%] inset-y-0 skew-x-[10deg] sm:skew-x-[14deg]">
                      <Image
                        src="/media/why-card-commuter-phone-v4.webp"
                        alt="Smiling Kigali commuter engaging with an in-bus offer on his smartphone"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 34vw, 280px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          BAND 2: CRISP WHITE 5-COLUMN FEATURE STRIP
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-white text-slate-950 py-10 sm:py-12 border-y border-slate-200/90">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-slate-300/80">
            {PILLAR_FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center px-4 sm:px-6 py-5 sm:py-2 group"
              >
                <Icon className="w-8 h-8 sm:w-9 sm:h-9 text-[#FF0055] mb-3 shrink-0 group-hover:scale-110 transition-transform duration-200" />
                <h3
                  className="text-sm sm:text-[15px] font-extrabold text-slate-950 leading-snug mb-1.5"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  {title}
                </h3>
                <p
                  className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-[230px]"
                  style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          BAND 3: OUR AUDIENCE — 4 Slanted Portraits & Wide Pill CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="our-audience"
        className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 bg-[#070509] text-white overflow-hidden scroll-mt-20 sm:scroll-mt-[124px]"
      >
        {/* Top-left atmospheric magenta glow behind OUR AUDIENCE copy */}
        <div
          className="absolute -top-12 -left-16 w-[520px] h-[480px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,0,85,0.28) 0%, rgba(150,0,65,0.08) 48%, transparent 72%)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[640px] h-[340px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,0,85,0.18) 0%, transparent 72%)",
          }}
        />

        {/* Sweeping Bottom Pink Neon Wave Ribbon behind Wide Pill CTA */}
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-16 sm:h-28 pointer-events-none z-0"
          aria-hidden="true"
        >
          <path
            d="M-30,72 C260,30 560,130 920,104 C1180,86 1340,66 1470,42 L1470,160 L-30,160 Z"
            fill="rgba(255, 0, 85, 0.14)"
          />
          <path
            d="M-30,76 C240,34 540,134 910,108 C1175,89 1345,70 1470,46"
            stroke="#FF0055"
            strokeWidth="12"
            strokeOpacity="0.9"
          />
          <path
            d="M-30,98 C300,68 620,145 990,126 C1220,114 1365,98 1470,82"
            stroke="#FF0055"
            strokeWidth="3.5"
            strokeOpacity="0.55"
          />
        </svg>

        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20 relative z-10 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
            {/* Left Heading & Audience Narrative */}
            <div className="lg:col-span-3 space-y-4">
              <div
                className="text-xs sm:text-sm font-extrabold text-[#FF0055] uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                OUR AUDIENCE
              </div>

              <h2
                className="text-2xl sm:text-3xl xl:text-[2.15rem] 2xl:text-[2.45rem] font-black text-white uppercase leading-[1.06] tracking-tight"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                REACH A
                <br />
                DIVERSE,
                <br />
                ACTIVE
                <br />
                AUDIENCE
                <br />
                ACROSS KIGALI.
              </h2>

              <div className="w-14 h-[3px] bg-[#FF0055]" />

              <p
                className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-xs"
                style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
              >
                Connect with people across all walks of life — from students and
                young professionals to families and everyday commuters.
              </p>
            </div>

            {/* Right: 4 Slanted Audience Cards */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-2.5 lg:gap-3 px-2 sm:px-5">
                {AUDIENCE_SEGMENTS.map(({ title, desc, image, alt, icon: Icon }) => (
                  <div key={title} className="group">
                    <div className="relative aspect-[202/356] -skew-x-[6deg] md:-skew-x-[13.5deg] rounded-2xl overflow-hidden border-[1.5px] border-white/80 group-hover:border-[#FF0055] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.9)] transition-all duration-300 group-hover:-translate-y-1.5 bg-[#08080D]">
                      {/* Un-skewed Portrait Layer */}
                      <div className="absolute -inset-x-[11%] md:-inset-x-[21%] inset-y-0 skew-x-[6deg] md:skew-x-[13.5deg]">
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 46vw, 260px"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Fixed-top Un-skewed Caption Content so all 4 icons & titles share an exact baseline */}
                      <div className="absolute inset-x-0 top-[56%] bottom-0 px-2 sm:px-3 pt-1.5 sm:pt-2 flex flex-col items-center justify-start text-center skew-x-[6deg] md:skew-x-[13.5deg] z-10">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF0055] mb-1.5 shrink-0" />
                        <h3
                          className="text-xs sm:text-sm xl:text-[15px] font-black text-white leading-tight"
                          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                        >
                          {title}
                        </h3>
                        <p
                          className="text-[10px] sm:text-xs text-white/85 leading-snug mt-1 max-w-[165px]"
                          style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                        >
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Wide Centered Pink Pill CTA */}
          <div className="flex justify-center pt-2 pb-2 sm:pb-0">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-3 px-6 sm:px-12 py-3.5 sm:py-4 rounded-full bg-[#FF0055] hover:bg-[#dc004a] text-white font-extrabold text-xs sm:text-sm lg:text-base uppercase tracking-wide shadow-[0_12px_36px_-4px_rgba(255,0,85,0.65)] hover:shadow-[0_16px_44px_-4px_rgba(255,0,85,0.8)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span>TURN KIGALI&apos;S COMMUTE INTO YOUR BRAND ADVANTAGE</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </section>

      {/* Video Overview Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video overview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-[#FF0055] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src="/media/hero-reel-web.mp4"
              controls
              autoPlay
              playsInline
              className="w-full h-auto max-h-[80vh] block"
            />
          </div>
        </div>
      )}
    </div>
  );
}
