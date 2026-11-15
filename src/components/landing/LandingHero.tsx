import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function LandingHero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-[740px] xl:min-h-[820px] flex items-center bg-[#0A0A0A] overflow-hidden pt-28 sm:pt-32 lg:pt-28"
    >
      {/* ─── Desktop Visual (Right Side): Immersive Bus Interior with Commuters & Ceiling Screen ─── */}
      <div className="absolute right-0 top-0 lg:top-28 bottom-0 w-full lg:w-[62%] z-0 hidden lg:block select-none pointer-events-none">
        <Image
          src="/media/hero-bus-desktop-aligned.webp"
          alt="Rwanda's First In-Bus Digital Advertising Network – Kigali Commuters and Overhead Digital Screen"
          fill
          priority
          fetchPriority="high"
          quality={90}
          sizes="(min-width: 1024px) 62vw, 1px"
          className="object-cover object-[58%_center]"
        />

        {/* Left soft-blend transition — stops clear of the 3D-aligned ceiling screen */}
        <div
          className="absolute inset-y-0 left-0 w-48 lg:w-72 xl:w-80 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.95) 38%, rgba(10,10,10,0.45) 72%, transparent 100%)",
          }}
        />

        {/* Bottom vignette blending cleanly into next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
      </div>

      {/* ─── Ambient Glow Accents (Desktop & Mobile Depth — Pure GPU Radial Gradients, Zero Blur Filter) ─── */}
      <div
        className="absolute top-1/4 left-6 pointer-events-none hidden lg:block"
        style={{
          width: "560px",
          height: "560px",
          background:
            "radial-gradient(circle, rgba(255,0,85,0.14) 0%, rgba(255,0,85,0.04) 45%, transparent 70%)",
        }}
      />

      {/* ─── Main Content Container (Full-Width Fluid Alignment) ─── */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-10 sm:py-12 lg:py-14 xl:py-18">
        <div className="max-w-2xl lg:max-w-[580px] xl:max-w-[680px] 2xl:max-w-[780px]">
          {/* 1. Top Accent Line */}
          <div className="w-16 sm:w-20 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_18px_#FF0055] mb-5" />

          {/* 2. Prominent Eyebrow Banner: RWANDA'S [FIRST] */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
            <span
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] 2xl:text-5xl font-black text-white tracking-[0.14em] uppercase drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] leading-none"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              RWANDA&apos;S
            </span>
            <span
              className="inline-block -skew-x-12 px-4 sm:px-5 py-1 sm:py-1.5 rounded-md bg-gradient-to-r from-[#FF0055] to-[#D90048] border border-white/25 shadow-[0_8px_28px_rgba(255,0,85,0.55)]"
            >
              <span
                className="inline-block skew-x-12 italic text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] 2xl:text-5xl font-black text-white tracking-[0.12em] uppercase leading-none drop-shadow-sm"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                FIRST
              </span>
            </span>
          </div>

          {/* 3. Main Prominent Headline: IN-BUS DIGITAL ADVERTISING NETWORK */}
          <div className="mb-5 sm:mb-6">
            <h1
              className="text-4xl sm:text-6xl lg:text-[4rem] xl:text-[4.75rem] 2xl:text-[5.5rem] font-black leading-[0.98] tracking-tight uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)] space-y-1"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-white block font-black">IN-BUS DIGITAL</span>
              <span className="text-[#FF0055] block font-black drop-shadow-[0_0_30px_rgba(255,0,85,0.35)]">
                ADVERTISING
              </span>
              <span className="text-white block font-black">NETWORK</span>
            </h1>
            <div className="w-16 sm:w-20 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_16px_#FF0055] mt-5" />
          </div>

          {/* 4. Tagline: EVERY JOURNEY IS AN OPPORTUNITY */}
          <p
            className="text-lg sm:text-xl lg:text-2xl xl:text-[1.65rem] font-extrabold uppercase tracking-[0.12em] text-white/95 leading-snug mb-7 sm:mb-9 drop-shadow-sm"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Every Journey Is An <span className="text-[#FF0055]">Opportunity</span>
          </p>

          {/* ─── MOBILE ONLY VISUAL CARD (< lg: Clean Single-Column Stack, No Overflow) ─── */}
          <div className="lg:hidden w-full relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] mb-6 bg-[#0A0A0A]">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />

            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>200+ Buses Across Kigali</span>
              </span>
            </div>
          </div>

          {/* 5. Primary Call-to-Action */}
          <div className="mb-8">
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
          </div>

          {/* 6. Proof Metrics Strip: 200+ Buses | 500K+ Daily Reach | 7 Days Per Week */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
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
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-[#FF0055]/30 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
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
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5">
              <div
                className="text-2xl lg:text-3xl font-black text-white tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                7 Days
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5 leading-snug">
                Per Week
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
