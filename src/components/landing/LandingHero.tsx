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
    value: "500,000+",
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
    label: "Every week",
  },
];

const LandingHero = memo(function LandingHero() {
  return (
    <section
      id="hero"
      className="relative min-h-[400px] min-[460px]:min-h-[470px] sm:min-h-[580px] lg:min-h-[775px] xl:min-h-[800px] flex flex-col justify-between bg-[#0A0A0A] overflow-hidden pt-8 sm:pt-11"
    >
      {/* ─── Full-Bleed Bus Interior Background with Overhead Accelerate Media Screen & Commuters ─── */}
      <div className="absolute inset-x-0 top-8 sm:top-11 bottom-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/hero/hero-bus-brand-right-hd.webp"
          alt="Rwanda's First In-Bus Digital Advertising Network – Kigali Commuters and Overhead Digital Screen displaying Accelerate Media Rwanda and Your Brand On The Move Every Journey Every Day"
          fill
          preload
          fetchPriority="high"
          decoding="sync"
          quality={85}
          sizes="(max-width: 768px) 100vw, 1440px"
          className="object-cover object-[54%_38%] sm:object-[52%_36%]"
        />

        {/* Subtle left gradient for crisp headline legibility while preserving bus interior & commuters */}
        <div
          className="absolute inset-y-0 left-0 w-[62%] sm:w-[58%] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.48) 45%, rgba(0,0,0,0.12) 78%, transparent 100%)",
          }}
        />

        {/* Bottom dark gradient vignette anchoring the 4-column statistics strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-56 lg:h-64 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.58) 36%, rgba(0,0,0,0.92) 74%, #050505 100%)",
          }}
        />
      </div>

      {/* ─── Upper/Middle Left Hero Typography & Actions ─── */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-3 min-[460px]:px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-16 min-[460px]:pt-20 sm:pt-24 lg:pt-32 xl:pt-36 pb-6 min-[460px]:pb-8 sm:pb-14 lg:pb-24">
        <div className="max-w-[58%] min-[460px]:max-w-[56%] sm:max-w-[52%] lg:max-w-[560px] xl:max-w-[600px]">
          {/* 1. Eyebrow Banner: RWANDA'S [FIRST] */}
          <div className="flex flex-wrap items-center gap-1.5 min-[460px]:gap-2.5 sm:gap-3.5 mb-1.5 min-[460px]:mb-2 sm:mb-3">
            <span
              className="text-[12px] min-[375px]:text-[13.5px] min-[460px]:text-[16px] sm:text-2xl lg:text-[2.1rem] xl:text-[2.35rem] font-extrabold text-white tracking-wide uppercase [text-shadow:0_4px_16px_rgba(0,0,0,0.85)] leading-none"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              RWANDA’S
            </span>
            <span className="inline-flex items-center justify-center -skew-x-12 px-2 min-[460px]:px-3 sm:px-4 py-0.5 min-[460px]:py-1 sm:py-1.5 rounded sm:rounded-lg bg-[#E60050] shadow-[0_6px_22px_rgba(230,0,80,0.5)]">
              <span
                className="inline-block skew-x-12 italic text-[12px] min-[375px]:text-[13.5px] min-[460px]:text-[16px] sm:text-2xl lg:text-[2.1rem] xl:text-[2.35rem] font-black text-white tracking-wide uppercase leading-none"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                FIRST
              </span>
            </span>
          </div>

          {/* 2. Main Headline: IN-BUS DIGITAL / ADVERTISING / NETWORK. */}
          <div>
            <h1
              className="text-[clamp(18px,5vw,32px)] sm:text-[2.35rem] md:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] 2xl:text-[4.1rem] font-black leading-[1.04] tracking-tight uppercase [text-shadow:0_6px_24px_rgba(0,0,0,0.85)]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-white block whitespace-nowrap">IN-BUS DIGITAL</span>
              <span className="text-[#E60050] block whitespace-nowrap">ADVERTISING</span>
              <span className="text-white block whitespace-nowrap">NETWORK.</span>
            </h1>

            {/* Solid Pink Accent Bar below NETWORK. */}
            <div className="w-10 min-[460px]:w-14 sm:w-20 h-[2.5px] sm:h-1 bg-[#E60050] mt-2 min-[460px]:mt-3 sm:mt-4 mb-2 min-[460px]:mb-3 sm:mb-4" />
          </div>

          {/* 3. Sentence-case Tagline: Every journey is an opportunity. */}
          <p
            className="text-[clamp(10.5px,2.6vw,15px)] sm:text-lg lg:text-xl xl:text-[1.35rem] font-normal text-white/95 leading-snug mb-3.5 min-[460px]:mb-5 sm:mb-7 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)] sm:whitespace-nowrap"
            style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
          >
            Every journey is an opportunity.
          </p>

          {/* 4. CTA Row: Explore Our Network → (Unified CTA sizing token across Hero & Sections) */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href="#our-network"
              className="group inline-flex items-center justify-center gap-2 min-h-[38px] min-[460px]:min-h-[42px] sm:min-h-[46px] px-3.5 min-[460px]:px-5 sm:px-6 py-2 min-[460px]:py-2.5 sm:py-3 rounded-lg sm:rounded-[10px] bg-[#E60050] hover:bg-[#cc0046] text-white font-semibold text-[11.5px] min-[460px]:text-[13.5px] sm:text-[15px] shadow-[0_8px_24px_-4px_rgba(230,0,80,0.55)] hover:shadow-[0_12px_30px_-4px_rgba(230,0,80,0.75)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
            >
              <span>Explore Our Network</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </div>

      {/* ─── Bottom 4-Column Statistics Strip (Aligned 4 Columns on Both Mobile & Desktop) ─── */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-2 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-4 sm:pb-8 pt-2 sm:pt-4">
        <div className="grid grid-cols-4 divide-x divide-white/30 max-w-6xl mx-auto">
          {HERO_STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={value}
              className="flex flex-col items-center justify-start text-center px-1 sm:px-6 pt-0.5"
            >
              <Icon className="w-4 h-4 min-[460px]:w-6 min-[460px]:h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#E60050] mb-0.5 sm:mb-1.5 shrink-0" />
              <div
                className="text-[12px] min-[375px]:text-[13.5px] min-[460px]:text-lg sm:text-3xl lg:text-[2.15rem] font-black text-white tracking-tight leading-tight whitespace-nowrap"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {value}
              </div>
              <div
                className="text-[8.5px] min-[375px]:text-[9.5px] min-[460px]:text-[11px] sm:text-[13.5px] text-white/95 font-normal mt-0.5 leading-tight"
                style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default LandingHero;
