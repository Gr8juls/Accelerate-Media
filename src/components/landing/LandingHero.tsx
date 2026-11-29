import React, { memo } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const BusStatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="4" y="3" width="16" height="15" rx="2.5" />
    <path d="M4 11h16" />
    <path d="M7.5 14.5h.01" strokeWidth="2.5" />
    <path d="M16.5 14.5h.01" strokeWidth="2.5" />
    <path d="M6 18v2.5" />
    <path d="M18 18v2.5" />
  </svg>
);

const PeopleStatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <circle cx="12" cy="6.5" r="2.6" />
    <circle cx="6.5" cy="8" r="2" />
    <circle cx="17.5" cy="8" r="2" />
    <path d="M12 11c-2.67 0-5.2 1.34-5.2 3.6V17h10.4v-2.4c0-2.26-2.53-3.6-5.2-3.6z" />
    <path d="M6.5 12c-1.9 0-3.8 1-3.8 2.8V17h2.6v-2.2c0-1.1.5-2.05 1.35-2.75-.05 0-.1-.05-.15-.05z" />
    <path d="M17.5 12c-.05 0-.1.05-.15.05.85.7 1.35 1.65 1.35 2.75V17h2.6v-2.2c0-1.8-1.9-2.8-3.8-2.8z" />
    <path d="M2.5 19.5h19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const PinStatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 21s-7-6.58-7-12a7 7 0 1 1 14 0c0 5.42-7 12-7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const CalendarStatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="17" rx="2.5" />
    <path d="M8 2.5v3" />
    <path d="M16 2.5v3" />
    <path d="M3 9.5h18" />
  </svg>
);

const HERO_STATS = [
  {
    icon: BusStatIcon,
    value: "200+",
    label: "Buses in network",
  },
  {
    icon: PeopleStatIcon,
    value: "300,000+",
    label: "Daily reach",
  },
  {
    icon: PinStatIcon,
    value: "Kigali",
    label: "Citywide coverage",
  },
  {
    icon: CalendarStatIcon,
    value: "7 Days",
    label: "A week",
  },
];

const LandingHero = memo(function LandingHero() {
  return (
    <section
      id="hero"
      className="relative min-h-[430px] min-[460px]:min-h-[500px] sm:min-h-[620px] md:min-h-[660px] lg:min-h-[785px] xl:min-h-[820px] flex flex-col justify-between bg-[#0A0A0A] overflow-hidden pt-8 sm:pt-11"
    >
      {/* ─── Full-Bleed Bus Interior Background with Overhead AMAMAZA HANO Screen & Commuters ─── */}
      <div className="absolute inset-x-0 top-8 sm:top-11 bottom-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/hero/hero-bus-amamaza-hd.webp"
          alt="Rwanda's First Digital Advertising Network – Kigali Commuters and Overhead Digital Screen displaying Amamaza Hano"
          fill
          preload
          fetchPriority="high"
          decoding="sync"
          quality={92}
          sizes="100vw"
          className="object-cover object-[54%_38%] sm:object-[52%_36%]"
        />

        {/* Subtle left gradient for crisp headline legibility while preserving bus interior & commuters */}
        <div
          className="absolute inset-y-0 left-0 w-[64%] sm:w-[58%] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.12) 78%, transparent 100%)",
          }}
        />

        {/* Bottom dark gradient vignette anchoring the 4-column statistics strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 sm:h-60 lg:h-68 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.62) 34%, rgba(0,0,0,0.92) 72%, #070509 100%)",
          }}
        />
      </div>

      {/* ─── Upper/Middle Left Hero Typography & Actions ─── */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-3 min-[460px]:px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-16 min-[460px]:pt-20 sm:pt-24 lg:pt-30 xl:pt-32 pb-4 min-[460px]:pb-6 sm:pb-12 lg:pb-16">
        <div className="max-w-[66%] min-[460px]:max-w-[60%] sm:max-w-[54%] lg:max-w-[560px] xl:max-w-[600px]">
          {/* 1. Eyebrow Banner: RWANDA'S [FIRST] */}
          <div className="flex flex-wrap items-center gap-1.5 min-[460px]:gap-2.5 sm:gap-3.5 mb-1.5 min-[460px]:mb-2 sm:mb-3">
            <span
              className="text-[12px] min-[375px]:text-[13.5px] min-[460px]:text-[16px] sm:text-2xl lg:text-[2.1rem] xl:text-[2.35rem] font-extrabold text-white tracking-wide uppercase [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] leading-none"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              RWANDA’S
            </span>
            <span className="inline-flex items-center justify-center -skew-x-12 px-2 min-[460px]:px-3 sm:px-4 py-0.5 min-[460px]:py-1 sm:py-1.5 rounded sm:rounded-lg bg-[#E60050] shadow-md">
              <span
                className="inline-block skew-x-12 italic text-[12px] min-[375px]:text-[13.5px] min-[460px]:text-[16px] sm:text-2xl lg:text-[2.1rem] xl:text-[2.35rem] font-black text-white tracking-wide uppercase leading-none"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                FIRST
              </span>
            </span>
          </div>

          {/* 2. Main Headline: DIGITAL / ADVERTISING / NETWORK. */}
          <div>
            <h1
              className="text-[clamp(18px,5vw,32px)] sm:text-[2.35rem] md:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] 2xl:text-[4.1rem] font-black leading-[1.04] tracking-tight uppercase [text-shadow:0_2px_10px_rgba(0,0,0,0.75)]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-white block whitespace-nowrap">DIGITAL</span>
              <span className="text-[#FF0055] block whitespace-nowrap">ADVERTISING</span>
              <span className="text-white block whitespace-nowrap">NETWORK.</span>
            </h1>

            {/* Solid Pink Accent Bar below NETWORK. */}
            <div className="w-12 min-[460px]:w-16 sm:w-22 h-[3px] sm:h-1 rounded-full bg-[#FF0055] mt-2 min-[460px]:mt-3 sm:mt-4 mb-2 min-[460px]:mb-3 sm:mb-4" />
          </div>

          {/* 3. Sentence-case Tagline: natural flow on mobile, crisp 3 lines on sm+ */}
          <p
            className="text-[clamp(11px,2.7vw,14.5px)] sm:text-lg lg:text-xl xl:text-[1.28rem] font-normal text-white/95 leading-snug mb-3.5 min-[460px]:mb-5 sm:mb-7 [text-shadow:0_1px_6px_rgba(0,0,0,0.7)] max-w-[230px] sm:max-w-none"
            style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
          >
            Every journey is an opportunity{" "}
            <br className="hidden sm:inline" />
            to reach, engage and grow{" "}
            <br className="hidden sm:inline" />
            your brand.
          </p>

          {/* 4. CTA Row: Explore Our Network → */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href="#our-network"
              className="group inline-flex items-center justify-center gap-2 min-h-[38px] min-[460px]:min-h-[42px] sm:min-h-[46px] px-4 min-[460px]:px-5 sm:px-7 py-2 min-[460px]:py-2.5 sm:py-3 rounded-lg sm:rounded-[10px] bg-[#E60050] hover:bg-[#cc0046] text-white font-semibold text-[11.5px] min-[460px]:text-[13.5px] sm:text-[15px] shadow-md transition-[transform,background-color] duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
            >
              <span>Explore Our Network</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </div>

      {/* ─── Bottom 4-Column Statistics Strip + Curved Magenta Floor Wave Swoosh ─── */}
      <div className="relative z-10 w-full">
        <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-8 sm:pb-14 lg:pb-16 pt-2 sm:pt-4 relative z-10">
          <div className="grid grid-cols-4 divide-x divide-white/30 max-w-6xl mx-auto">
            {HERO_STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={value}
                className="flex flex-col items-center justify-start text-center px-1 sm:px-6 pt-0.5"
              >
                <Icon className="w-4 h-4 min-[460px]:w-6 min-[460px]:h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#E60050] mb-0.5 sm:mb-1.5 shrink-0" />
                <div
                  className="text-[11px] min-[360px]:text-[12.5px] min-[460px]:text-lg sm:text-3xl lg:text-[2.15rem] font-black text-white tracking-tight leading-tight whitespace-nowrap"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  {value}
                </div>
                <div
                  className="text-[8px] min-[360px]:text-[9.5px] min-[460px]:text-[11px] sm:text-[13.5px] text-white/95 font-normal mt-0.5 leading-[1.15]"
                  style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sweeping Crimson-Magenta Floor Wave Swoosh */}
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-10 sm:h-16 lg:h-20 pointer-events-none z-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroFloorWave" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6A002A" stopOpacity="0.1" />
              <stop offset="36%" stopColor="#B80044" stopOpacity="0.72" />
              <stop offset="78%" stopColor="#FF0055" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#E60050" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path
            d="M 0 64 C 360 32, 820 56, 1440 4 L 1440 34 C 840 78, 360 56, 0 78 Z"
            fill="url(#heroFloorWave)"
          />
        </svg>
      </div>
    </section>
  );
});

export default LandingHero;
