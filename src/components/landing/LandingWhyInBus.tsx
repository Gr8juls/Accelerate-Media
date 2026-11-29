import React, { memo } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  RefreshCw,
  Scan,
  PlaySquare,
  MessagesSquare,
} from "lucide-react";

const DiverseAudienceIcon = ({ className }: { className?: string }) => (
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

const TargetedRoutesIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7 14c-2.2-2.4-3.5-4.3-3.5-6.2a3.5 3.5 0 1 1 7 0C10.5 9.7 9.2 11.6 7 14z" />
    <circle cx="7" cy="7.8" r="1.2" fill="currentColor" />
    <path d="M21 18c-2.2-2.4-3.5-4.3-3.5-6.2a3.5 3.5 0 1 1 7 0c0 1.9-1.3 3.8-3.5 6.2z" />
    <circle cx="21" cy="11.8" r="1.2" fill="currentColor" />
    <path d="M7 17c1.5 2.5 5.5 3 8 1.2s4.5 1 6 1.8" strokeDasharray="2.2 2.4" />
  </svg>
);

const FlexibleFleetIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2.5" y="7" width="11.5" height="11" rx="2" />
    <path d="M2.5 13h11.5" />
    <path d="M4.5 18v1.5M12 18v1.5" />
    <circle cx="5.2" cy="15.5" r="0.7" fill="currentColor" />
    <circle cx="11.2" cy="15.5" r="0.7" fill="currentColor" />
    <path d="M14 5.5h5a2 2 0 0 1 2 2v8a1.5 1.5 0 0 1-1.5 1.5H14" />
    <path d="M21 4h2.8a1.7 1.7 0 0 1 1.7 1.7V13a1.5 1.5 0 0 1-1.5 1.5H21" />
  </svg>
);

const ReportingCameraIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l3 3v4" />
    <path d="M6.5 8h5.5M6.5 11.5h4.5M6.5 15h3.5" />
    <rect x="13" y="12.5" width="12" height="8.5" rx="1.8" />
    <path d="M16.5 12.5l1-1.8h3l1 1.8" />
    <circle cx="19" cy="16.8" r="2" />
  </svg>
);

/** Clean Why In-Bus 4-panel showcase with client note photography & crisp 3x3 feature grid */

const FEATURE_GRID = [
  {
    icon: Clock,
    title: "Longer dwell time",
    desc: "Use the time between stops to show a product in action or explain an offer.",
  },
  {
    icon: RefreshCw,
    title: "Repeated exposure",
    desc: "Reach regular commuters again as they make the same journey throughout the week.",
  },
  {
    icon: DiverseAudienceIcon,
    title: "A diverse audience",
    desc: "Speak to students, workers and shoppers as they travel across Kigali.",
  },
  {
    icon: TargetedRoutesIcon,
    title: "Targeted routes",
    desc: "Request the areas that matter to your brand. Route coverage is confirmed at booking.",
  },
  {
    icon: FlexibleFleetIcon,
    title: "Flexible packages",
    desc: "Choose 10, 25 or 50 buses to match your budget and campaign goals.",
  },
  {
    icon: Scan,
    title: "Measurable response",
    desc: "Track QR scans and promo code redemptions linked to your campaign.",
  },
  {
    icon: PlaySquare,
    title: "Image and video ads",
    desc: "Show a product in motion or give a single offer the whole screen.",
  },
  {
    icon: MessagesSquare,
    title: "Local-language messaging",
    desc: "Speak to passengers in Kinyarwanda with a message written for Kigali.",
  },
  {
    icon: ReportingCameraIcon,
    title: "Campaign reporting",
    desc: "See how your ad appeared on board with photos from campaign spot checks.",
  },
];

const RESULTS_BARS = [
  { count: "240", label: "QR scans", heightClass: "h-[90%]" },
  { count: "68", label: "Sign-ups", heightClass: "h-[43%]" },
  { count: "32", label: "Offer\nredemptions", heightClass: "h-[27%]" },
];

const LandingWhyInBus = memo(function LandingWhyInBus() {
  return (
    <div id="why-in-bus" className="relative overflow-hidden bg-[#070509] scroll-mt-20 sm:scroll-mt-[124px]">
      {/* ════════════════════════════════════════════════════════════════════
          BAND 1: WHY IN-BUS ADVERTISING — Dark Showcase & 4 Slanted Panels
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 bg-[#070509] text-white overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 52% 65% at 54% 20%, rgba(255,0,85,0.22) 0%, rgba(160,0,70,0.06) 52%, transparent 76%)",
        }}
      >
        {/* Subtle Glowing Floor Wave */}
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-10 sm:h-14 pointer-events-none z-0"
          aria-hidden="true"
        >
          <path
            d="M-20,38 C360,72 920,24 1460,54"
            stroke="#FF0055"
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
        </svg>

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-10 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <div
                className="text-xs sm:text-sm font-extrabold text-[#FF0055] uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                WHY IN-BUS ADVERTISING
              </div>

              <h2
                className="text-[clamp(1.25rem,4vw,1.75rem)] sm:text-[2rem] lg:text-[2.2rem] xl:text-[2.65rem] 2xl:text-[2.95rem] font-black uppercase leading-[1.06] tracking-tight"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                <span className="text-white block">A HIGH-IMPACT</span>
                <span className="text-white block">CHANNEL TO</span>
                <span className="text-white block">REACH, ENGAGE</span>
                <span className="text-white block">
                  AND <span className="text-[#FF0055]">DRIVE ACTION</span>
                </span>
              </h2>

              <div className="pt-1">
                <a
                  href="#our-network"
                  className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-5 sm:px-6 py-2.5 rounded-lg bg-[#E60050] hover:bg-[#cc0046] text-white font-semibold text-xs sm:text-sm shadow-[0_8px_22px_-4px_rgba(230,0,80,0.6)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                >
                  Explore the network
                </a>
              </div>
            </div>

            {/* Right Column: Staggered Overlapping 3-Card Showcase Podium */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-center gap-y-3 sm:gap-y-0 px-0 sm:px-3 md:px-5 py-2 sm:py-4">
                {/* Card 1 (Left, tucked slightly behind center): KIGALI10 10% OFF */}
                <div className="group relative z-10 w-[calc(50%-6px)] sm:w-[32%] shrink-0 sm:-mr-5 lg:-mr-6 sm:translate-y-2">
                  <div className="relative aspect-[3/4] sm:aspect-[210/285] sm:-skew-x-[9deg] rounded-2xl overflow-hidden border-[1.5px] border-white/85 group-hover:border-[#FF0055] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.7)] transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#F7F3EB]">
                    <div className="absolute inset-0 sm:-inset-x-[6%] sm:inset-y-0.5 sm:skew-x-[9deg]">
                      <Image
                        src="/images/why-in-bus/why-panel-kigali10-v6.webp"
                        alt="KIGALI10 10% OFF promo voucher with hands applying promo code on smartphone"
                        fill
                        quality={95}
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 50vw, 320px"
                        className="object-contain object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Card 2 (Center Tall Foreground Hero): SCAN & WIN */}
                <div className="group relative z-20 w-[calc(50%-6px)] sm:w-[39%] shrink-0">
                  <div className="relative aspect-[3/4] sm:aspect-[230/340] sm:-skew-x-[9deg] rounded-2xl overflow-hidden border-[1.5px] border-white/95 group-hover:border-[#FF0055] shadow-[0_24px_60px_-8px_rgba(0,0,0,0.92)] transition-[transform,border-color] duration-200 group-hover:-translate-y-1.5 bg-[#F8F3E9]">
                    <div className="absolute inset-0 sm:-inset-x-[6%] sm:inset-y-0.5 sm:skew-x-[9deg]">
                      <Image
                        src="/images/why-in-bus/why-panel-scan-win-v6.webp"
                        alt="Commuter hand with watch scanning Scan and Win tabletop QR stand on smartphone"
                        fill
                        quality={95}
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 50vw, 360px"
                        className="object-contain object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Card 3 (Right, tucked slightly behind center): Campaign Results */}
                <div className="group relative z-10 w-[calc(50%-6px)] mx-auto sm:mx-0 sm:w-[33%] shrink-0 sm:-ml-5 lg:-ml-6 sm:translate-y-3">
                  <div
                    className="relative aspect-[3/4] sm:aspect-[210/285] sm:-skew-x-[9deg] rounded-2xl overflow-hidden border-[1.5px] border-white/80 group-hover:border-[#FF0055] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.75)] transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#050207]"
                    style={{
                      backgroundImage:
                        "radial-gradient(ellipse 85% 48% at 50% 88%, rgba(255,0,90,0.38) 0%, rgba(110,0,38,0.14) 55%, transparent 82%)",
                    }}
                  >
                    <div className="absolute inset-y-2.5 inset-x-3 sm:inset-y-2.5 sm:pl-6 sm:pr-3 md:pl-7 lg:pl-8 md:pr-3.5 sm:skew-x-[9deg] flex flex-col justify-between text-center select-none">
                      <div>
                        <div
                          className="text-[13.5px] sm:text-[11.5px] md:text-[12.5px] xl:text-[14px] font-black text-white leading-tight"
                          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                        >
                          Campaign
                          <br />
                          results
                        </div>
                        <div className="text-[8.5px] sm:text-[7.5px] md:text-[8px] xl:text-[9px] text-white/75 font-medium mt-0.5 sm:mt-1">
                          Illustrative example
                        </div>
                      </div>

                      {/* Three Glowing Beveled 3D Ruby Crystal Glass Prism Bars */}
                      <div className="flex-1 flex flex-col justify-end pt-1.5 pb-0.5">
                        <div className="grid grid-cols-[1fr_1fr_1.15fr] gap-2 sm:gap-1.5 items-end h-[96px] min-[375px]:h-[104px] sm:h-[108px] md:h-[122px] lg:h-[118px] xl:h-[140px]">
                          {RESULTS_BARS.map((bar) => (
                            <div
                              key={bar.count}
                              className={`relative w-full ${bar.heightClass} rounded-t-[4px] overflow-hidden border border-[#FF5C9C]/75 shadow-[0_0_22px_rgba(255,0,90,0.52),inset_0_-10px_18px_rgba(255,0,85,0.28)] flex items-end justify-center pb-1.5`}
                              style={{
                                background:
                                  "linear-gradient(155deg, rgba(255,44,116,0.74) 0%, rgba(164,0,58,0.56) 44%, rgba(36,0,15,0.88) 100%)",
                              }}
                            >
                              {/* Top glossy crystal bevel plane & specular hot-spot */}
                              <div className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-[#FFE5F1] via-[#FF3883] to-[#8E0038] opacity-95" />
                              {/* Left sharp crystal rim reflection */}
                              <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#FFE8F3] via-[#FF2E7E]/85 to-[#FF0055]/30" />
                              {/* Right darker 3D crystal side facet */}
                              <div className="absolute inset-y-0 right-0 w-[5px] bg-gradient-to-l from-black/45 to-transparent" />
                              <span
                                className="relative z-10 text-[11px] sm:text-[10.5px] md:text-[11px] xl:text-[12.5px] font-black text-white leading-none tabular-nums drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]"
                                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                              >
                                {bar.count}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Dark Glass Plinth Shelf + Crimson Reflection */}
                        <div className="relative h-[4px] w-full rounded-full bg-[#14020B] border-t border-[#FF4F8E]/80 shadow-[0_6px_16px_rgba(255,0,85,0.65)] my-1.5" />

                        <div className="grid grid-cols-[1fr_1fr_1.15fr] gap-0.5 items-start text-[7px] min-[375px]:text-[7px] sm:text-[6px] md:text-[6.8px] xl:text-[7.8px] text-white/95 font-semibold leading-[1.15] whitespace-pre-line">
                          {RESULTS_BARS.map((bar) => (
                            <span key={bar.label}>{bar.label}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          BAND 2: CRISP WHITE 3x3 FEATURE GRID ("Reach Kigali, ride after ride.")
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-white text-slate-950 py-12 sm:py-16 lg:py-18 border-t border-slate-200">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-8 sm:space-y-10">
          {/* Header */}
          <div className="space-y-2 sm:space-y-2.5 max-w-3xl">
            <div
              className="text-xs sm:text-sm font-extrabold text-[#E60050] uppercase tracking-[0.06em]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              WHY IN-BUS DIGITAL ADVERTISING
            </div>
            <h2
              className="text-[clamp(1.65rem,4vw,2.85rem)] font-black text-slate-950 tracking-tight leading-[1.08]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              Reach Kigali, ride after ride.
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
              A billboard catches your eye. An in-bus screen travels with you.
            </p>
          </div>

          {/* 3x3 Feature Grid with Clean Interior Hairline Dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200/80">
            {FEATURE_GRID.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white p-5 sm:p-6 lg:p-7 flex items-start gap-4 group"
              >
                <Icon className="w-9 h-9 sm:w-10 sm:h-10 text-[#E60050] shrink-0 mt-0.5 group-hover:scale-105 transition-transform duration-200" />
                <div className="space-y-1">
                  <h3
                    className="text-base sm:text-[17px] font-black text-slate-950 leading-snug tracking-tight"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-xs sm:text-[13px] text-slate-600 leading-relaxed"
                    style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
            {/* Fill empty 10th slot on 2-col tablet breakpoints so no hairline background shows */}
            <div className="hidden sm:block lg:hidden bg-white" aria-hidden="true" />
          </div>

          {/* Bottom Centered Magenta CTA Button */}
          <div className="flex justify-center pt-1">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 py-3.5 rounded-xl bg-[#E60050] hover:bg-[#cc0046] text-white font-bold text-sm sm:text-[15px] shadow-md hover:-translate-y-0.5 transition-[transform,background-color] duration-150 whitespace-nowrap"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span>Explore campaign packages</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
});

export default LandingWhyInBus;
