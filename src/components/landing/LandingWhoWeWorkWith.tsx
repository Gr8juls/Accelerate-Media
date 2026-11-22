import React, { memo } from "react";
import Image from "next/image";
import { ArrowRight, Users, MapPin, BarChart3, Play, Pause, Maximize2 } from "lucide-react";

const CLIENT_HIGHLIGHTS = [
  { icon: Users, top: "Real", bottom: "Audiences" },
  { icon: MapPin, top: "Across", bottom: "Kigali" },
  { icon: BarChart3, top: "Measurable", bottom: "Impact" },
];

const LandingWhoWeWorkWith = memo(function LandingWhoWeWorkWith() {
  return (
    <section
      id="who-we-work-with"
      className="relative py-12 sm:py-18 lg:py-20 bg-[#050408] text-white border-y border-white/10 overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      <div id="our-clients" className="scroll-mt-[84px] sm:scroll-mt-[124px] absolute top-0 left-0 pointer-events-none" />

      {/* Sweeping neon-magenta ambient rails behind displays */}
      <div
        className="absolute top-12 right-8 w-[640px] h-[380px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,0,90,0.3) 0%, rgba(180,0,70,0.08) 52%, transparent 74%)",
        }}
      />
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        aria-hidden="true"
      >
        <path
          d="M 520 320 C 780 60, 1140 -10, 1450 85"
          stroke="#FF0055"
          strokeWidth="2.5"
          strokeOpacity="0.55"
        />
        <path
          d="M 0 365 C 420 330, 1020 390, 1440 315"
          stroke="#FF0055"
          strokeWidth="2"
          strokeOpacity="0.45"
        />
      </svg>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-8 sm:space-y-10">
        {/* ─── UPPER HERO SPLIT: Left Copy + Right Crisp Bent 3D Neon Displays ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-white"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                OUR CLIENTS
              </span>
              <span className="w-20 sm:w-24 h-[3px] rounded-full bg-[#FF0055]" />
            </div>

            <h2
              className="text-[clamp(1.85rem,4.8vw,3.45rem)] font-black tracking-tight leading-[1.04]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span className="text-white block">Brands Moving</span>
              <span className="text-[#FF0055] block">Forward With Us.</span>
            </h2>

            <div className="flex items-stretch gap-3 max-w-md pt-1">
              <span className="w-[5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal">
                We&apos;re proud to work with organisations looking to connect with audiences
                across Kigali through Rwanda&apos;s first in-bus digital advertising network.
              </p>
            </div>
          </div>

          {/* Right Column: Sharp Native High-Res Bent 3D Neon Display Trio */}
          <div className="lg:col-span-7">
            <div className="relative py-5 sm:py-7 flex flex-col items-center justify-center">
              {/* Glowing neon arch curving behind all 3 displays */}
              <svg
                viewBox="0 0 680 260"
                fill="none"
                className="hidden sm:block absolute -top-2 inset-x-0 w-full h-[260px] pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 28 210 Q 340 -35 660 110"
                  stroke="#FF1E7A"
                  strokeWidth="6"
                  strokeOpacity="0.22"
                />
                <path
                  d="M 28 210 Q 340 -35 660 110"
                  stroke="#FF70B0"
                  strokeWidth="2.2"
                  strokeOpacity="0.88"
                />
              </svg>

              {/* Glowing crimson reflective stage beneath displays */}
              <div
                className="hidden sm:block absolute bottom-2 left-1/2 -translate-x-1/2 w-[92%] h-20 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255,0,105,0.52) 0%, rgba(255,0,90,0.14) 55%, transparent 74%)",
                }}
              />

              {/* 3D Perspective Container */}
              <div
                className="relative w-full max-w-[680px] flex items-end justify-center"
                style={{ perspective: "920px" }}
              >
                {/* Left Bent Display Wing (Purple Sunset Horizon) */}
                <div className="hidden sm:flex flex-col items-center w-[34%] -mr-10 z-10 mb-1">
                  <div
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border-[2px] border-[#FF9AC5]/90 border-r-[4px] border-r-[#FF2E86] shadow-[0_0_24px_rgba(255,0,105,0.5)] bg-[#0C0814]"
                    style={{ transform: "rotateY(-22deg) rotateX(2deg) skewY(-2deg) scale(0.9)" }}
                  >
                    <Image
                      src="/images/hero/kigali-skyline-aerial.jpg"
                      alt="Kigali sunset hills previewed on side digital display"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={82}
                      sizes="240px"
                      className="object-cover object-center saturate-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0066]/35 via-purple-600/20 to-transparent" />
                  </div>
                  <div className="w-2/3 h-2.5 mt-1 rounded-b bg-gradient-to-b from-[#2A1020] to-[#050408]" />
                </div>

                {/* Center Primary Bent 3D Display (Illuminated Kigali Convention Centre) */}
                <div className="relative flex flex-col items-center w-full sm:w-[58%] z-30">
                  <div
                    className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-white/95 border-r-[6px] border-r-[#FF5EA4] ring-1 ring-[#FF007A]/70 shadow-[0_0_32px_rgba(255,0,110,0.68)] bg-[#0A0812]"
                    style={{ transform: "rotateY(-16deg) rotateX(2deg) skewY(-1.5deg)" }}
                  >
                    <Image
                      src="/images/clients/kigali-convention-showcase.webp"
                      alt="Aerial dusk view of illuminated Kigali Convention Centre previewed on 3D in-bus digital screen"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={85}
                      sizes="(max-width: 640px) 92vw, 440px"
                      className="object-cover object-center contrast-105 saturate-110"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(80,10,130,0.14) 0%, rgba(12,6,22,0.04) 55%, rgba(10,6,18,0.58) 100%)",
                      }}
                    />

                    {/* Crisp Vector Play Circle */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/18 border-2 border-white flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-0.5" />
                      </span>
                    </div>

                    {/* Crisp Vector Player Scrubber */}
                    <div className="absolute bottom-3 inset-x-4 z-10 flex items-center gap-3 text-white pointer-events-none">
                      <Pause className="w-3.5 h-3.5 fill-white shrink-0" />
                      <div className="relative flex-1 h-1.5 rounded-full bg-white/30">
                        <div className="h-full w-[48%] rounded-full bg-[#FF0066]" />
                        <span className="absolute top-1/2 left-[48%] -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow" />
                      </div>
                      <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  </div>
                  {/* Stand & Floor Highlight */}
                  <div className="w-[78%] h-1 mt-1.5 rounded-full bg-gradient-to-r from-transparent via-[#FF2A85]/80 to-transparent" />
                </div>

                {/* Right Bent Display Wing (Evening Commercial Skyline) */}
                <div className="hidden sm:flex flex-col items-center w-[34%] -ml-10 z-20 mb-1">
                  <div
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border-[2px] border-[#FF9AC5]/90 border-r-[4px] border-r-[#FF2E86] shadow-[0_0_24px_rgba(255,0,105,0.5)] bg-[#0C0814]"
                    style={{ transform: "rotateY(-12deg) rotateX(2deg) skewY(-1deg) scale(0.92)" }}
                  >
                    <Image
                      src="/images/routes/area-commercial-districts.jpg"
                      alt="Kigali commercial district evening skyline on secondary angled screen"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={82}
                      sizes="240px"
                      className="object-cover object-center saturate-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tl from-[#FF0066]/35 via-indigo-900/20 to-transparent" />
                  </div>
                  <div className="w-2/3 h-2.5 mt-1 rounded-b bg-gradient-to-b from-[#2A1020] to-[#050408]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── CONFIRMED CLIENT FEATURE CARD (White Full-Width Pill Card) ─── */}
        <div className="rounded-2xl sm:rounded-3xl bg-white text-slate-950 px-5 py-6 sm:px-8 sm:py-7 lg:px-10 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.65)] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center gap-2.5 shrink-0 lg:pr-8 lg:border-r lg:border-slate-200">
            <span
              className="inline-flex items-center px-4 py-1 rounded-full bg-[#E60050] text-white text-[10px] font-black uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              CONFIRMED CLIENT
            </span>
            <div className="relative w-36 h-16 flex items-center justify-center">
              <Image
                src="/images/brand/nft-consult-transparent.png"
                alt="NFT Consult Rwanda — Official Client"
                fill
                loading="lazy"
                decoding="async"
                sizes="144px"
                quality={85}
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left space-y-1.5 min-w-0">
            <h3
              className="text-xl sm:text-2xl lg:text-[1.7rem] font-black text-slate-950 tracking-tight"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              NFT Consult Rwanda
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Uses our in-bus platform to share job postings and{" "}
              <strong className="font-bold text-slate-950">recruitment</strong> opportunities
              with a wide audience across Kigali.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#FFF0F5] border border-[#FF0055]/15 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#FF0055]/20 flex items-center justify-center text-[#E60050] shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <div
                className="text-xs font-extrabold text-slate-900"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                Recruitment
              </div>
              <div
                className="text-xs font-extrabold text-slate-900"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                Industry
              </div>
            </div>
          </div>
        </div>

        {/* ─── BOTTOM DARK TRUST METRICS + GET ON BOARD CTA ─── */}
        <div className="pt-1 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5 sm:gap-7">
            {CLIENT_HIGHLIGHTS.map(({ icon: HighlightIcon, top, bottom }, idx) => (
              <React.Fragment key={top}>
                <div className="flex items-center gap-3">
                  <HighlightIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#FF0055] stroke-[1.75] shrink-0" />
                  <div
                    className="leading-tight text-xs sm:text-sm font-bold text-slate-200"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    <div>{top}</div>
                    <div>{bottom}</div>
                  </div>
                </div>
                {idx < CLIENT_HIGHLIGHTS.length - 1 && (
                  <span className="hidden sm:block h-8 w-px bg-white/15" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>

          <a
            href="#get-on-board"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E60050] to-[#D10046] hover:from-[#CC0046] hover:to-[#B8003C] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_20px_-6px_rgba(230,0,80,0.5)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 whitespace-nowrap"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span>GET ON BOARD</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
});

export default LandingWhoWeWorkWith;
