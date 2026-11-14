import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

export default function LandingHero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[680px] xl:min-h-[760px] flex items-center bg-[#0A0A0A] overflow-hidden pt-20 sm:pt-24 lg:pt-20"
    >
      {/* ─── Desktop Visual (Right Side): Immersive Bus Interior with Commuters & Ceiling Screen ─── */}
      {/* Container is 65% wide so both commuters (at x=23% & x=81% of original) fit alongside the screen */}
      <div className="absolute right-0 top-0 lg:top-20 bottom-0 w-full lg:w-[65%] z-0 hidden lg:block select-none pointer-events-none">
        <Image
          src="/media/hero-bus-desktop-aligned.webp"
          alt="Rwanda's First In-Bus Advertising Network – Kigali Commuters and Overhead Digital Screen"
          fill
          priority
          fetchPriority="high"
          quality={90}
          sizes="(min-width: 1024px) 65vw, 1px"
          className="object-cover object-[58%_center]"
        />

        {/* Left soft-blend transition — stops clear of the 3D-aligned ceiling screen */}
        <div
          className="absolute inset-y-0 left-0 w-44 lg:w-64 xl:w-72 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.92) 35%, rgba(10,10,10,0.4) 70%, transparent 100%)",
          }}
        />

        {/* Bottom vignette blending cleanly into Why In-Bus section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
      </div>

      {/* ─── Ambient Glow Accents (Desktop & Mobile Depth — Pure GPU Radial Gradients, Zero Blur Filter) ─── */}
      <div
        className="absolute top-1/4 left-6 pointer-events-none hidden lg:block"
        style={{
          width: "520px",
          height: "520px",
          background:
            "radial-gradient(circle, rgba(255,0,85,0.12) 0%, rgba(255,0,85,0.03) 45%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-10 left-1/4 pointer-events-none hidden lg:block"
        style={{
          width: "440px",
          height: "440px",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ─── Main Content Container (SSR Visible Immediately for Optimal FCP/LCP) ─── */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 xl:px-14 py-10 sm:py-12 lg:py-12 xl:py-16">
        <div className="max-w-xl lg:max-w-[460px] xl:max-w-[500px] 2xl:max-w-[540px]">
          {/* 1. Top Accent Line */}
          <div className="w-12 h-1 bg-[#FF0055] rounded-full shadow-[0_0_16px_#FF0055] mb-5" />

          {/* 2. Top Eyebrow Badge: RWANDA'S [FIRST] */}
          <div className="flex items-center gap-2 mb-5">
            <span
              className="text-xs sm:text-sm font-black text-white tracking-[0.22em] uppercase drop-shadow-sm"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              RWANDA&apos;S
            </span>
            <span
              className="px-2.5 py-0.5 rounded-md bg-[#FF0055] border border-white/20 text-white text-[11px] sm:text-xs font-black tracking-wider uppercase shadow-[0_4px_14px_rgba(255,0,85,0.45)]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              FIRST
            </span>
          </div>

          {/* 3. Main Headline (Stacked Modern Sans-serif) */}
          <div className="space-y-0.5 sm:space-y-1 mb-5 sm:mb-6">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black leading-[1.02] tracking-tight uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-white block font-medium">IN-BUS</span>
              <span className="text-[#FF0055] block font-black drop-shadow-[0_0_25px_rgba(255,0,85,0.28)]">ADVERTISING</span>
              <span className="text-white block font-black">NETWORK</span>
            </h1>
          </div>

          {/* 4. Subheading */}
          <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-lg font-normal mb-6 sm:mb-8">
            Connect with Rwanda&apos;s daily commuters through a high-visibility,
            citywide digital network.
          </p>

          {/* ─── MOBILE ONLY VISUAL CARD (< lg: Clean Single-Column Stack, No Overflow) ─── */}
          <div className="lg:hidden w-full relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] mb-6 bg-[#0A0D18]">
            <Image
              src="/media/hero-bus-mobile-aligned.webp"
              alt="Inside Kigali Bus: Digital advertising screen displaying Your Brand On The Move with commuters"
              width={1110}
              height={764}
              loading="eager"
              quality={90}
              sizes="(max-width: 1023px) 100vw, 1px"
              className="w-full h-auto block select-none"
            />
            {/* Ambient inner vignette (positioned relative to container since img is block) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />

            {/* Subtle floating fleet badge on mobile */}
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>200+ Buses Across Kigali</span>
              </span>
            </div>
          </div>

          {/* 5. Primary Call-to-Action & Sub-Caption Card */}
          <div className="space-y-3.5 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#our-network"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#FF0055] hover:bg-[#D10030] border border-white/15 text-white font-bold text-sm tracking-wider uppercase shadow-[0_10px_30px_-5px_rgba(255,0,85,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_14px_36px_-4px_rgba(255,0,85,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Explore Our Network</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
              </a>
            </div>

            {/* Sub-caption card element */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] backdrop-blur-sm border border-white/10 shadow-sm text-xs text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0055] shadow-[0_0_8px_#FF0055]" />
              <span>Citywide Digital Fleet &bull; <strong className="text-white font-semibold">1080p Full-HD Network</strong></span>
            </div>
          </div>

          {/* 6. Proof Metrics Strip */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-lg">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
              <div
                className="text-2xl lg:text-3xl font-black text-white tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                200+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5 leading-snug">
                Screen-Equipped Buses
              </div>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-[#FF0055]/30 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
              <div
                className="text-2xl lg:text-3xl font-black text-[#FF0055] tracking-tight drop-shadow-[0_0_14px_rgba(255,0,85,0.25)]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                500K+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5 leading-snug">
                Daily Reach
              </div>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
              <div
                className="text-2xl lg:text-3xl font-black text-white tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                20–45m
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5 leading-snug">
                Average Dwell Time
              </div>
            </div>
          </div>

          {/* 7. Commercial Headquarters Location Badge */}
          <div className="pt-4 flex items-center gap-2 text-xs text-slate-300 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#FF0055] shrink-0" />
            <span>
              <strong className="text-white font-semibold">HQ address:</strong> P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
