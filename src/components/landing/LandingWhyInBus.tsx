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
  { count: "240", label: "QR scans", heightClass: "h-[58%]" },
  { count: "68", label: "Sign-ups", heightClass: "h-[33%]" },
  { count: "32", label: "Offer\nredemptions", heightClass: "h-[22%]" },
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
            <div className="lg:col-span-4 xl:col-span-5 space-y-4 sm:space-y-5">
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

            {/* Right Column: 4 Crisp Slanted Showcase Panels */}
            <div className="lg:col-span-8 xl:col-span-7">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-2.5 lg:gap-3 px-0 sm:px-1 md:px-3">
                {/* Panel 1: Bus Interior ("Kigali ikubone!") */}
                <div className="group">
                  <div className="relative aspect-[3/4] md:aspect-[215/360] md:-skew-x-[6deg] rounded-2xl overflow-hidden border-[1.5px] border-white/80 group-hover:border-[#FF0055] shadow-md transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#110D14]">
                    <div className="absolute inset-0 md:-inset-x-[11%] md:skew-x-[6deg]">
                      <Image
                        src="/images/why-in-bus/why-panel-ikubone-v5.webp"
                        alt="Kigali ikubone displayed on overhead digital bus screen for passengers"
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 46vw, 220px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Panel 2: Exact Client SCAN & WIN QR Tent + Hand Scanning Photo */}
                <div className="group">
                  <div className="relative aspect-[3/4] md:aspect-[215/360] md:-skew-x-[6deg] rounded-2xl overflow-hidden border-[1.5px] border-white/85 group-hover:border-[#FF0055] shadow-md transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#F9F2F2]">
                    <div className="absolute inset-0 md:-inset-x-[10%] md:skew-x-[6deg]">
                      <Image
                        src="/images/why-in-bus/why-panel-scan-win-v5.webp"
                        alt="Commuter hand with watch scanning Scan and Win tabletop QR stand on smartphone"
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 46vw, 220px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Panel 3: Exact Client KIGALI10 10% OFF Voucher + Hands Promo Entry Photo */}
                <div className="group">
                  <div className="relative aspect-[3/4] md:aspect-[215/360] md:-skew-x-[6deg] rounded-2xl overflow-hidden border-[1.5px] border-white/85 group-hover:border-[#FF0055] shadow-md transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#F7F1EE]">
                    <div className="absolute inset-0 md:-inset-x-[10%] md:skew-x-[6deg]">
                      <Image
                        src="/images/why-in-bus/why-panel-kigali10-v5.webp"
                        alt="KIGALI10 10% OFF promo voucher with hands applying promo code on smartphone"
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 46vw, 220px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Panel 4: Dark Campaign Results Bar Chart ("240", "68", "32") */}
                <div className="group">
                  <div
                    className="relative aspect-[3/4] md:aspect-[215/360] md:-skew-x-[6deg] rounded-2xl overflow-hidden border-[1.5px] border-white/75 group-hover:border-[#FF0055] shadow-md transition-[transform,border-color] duration-200 group-hover:-translate-y-1 bg-[#08040B]"
                    style={{
                      backgroundImage:
                        "radial-gradient(ellipse 80% 55% at 50% 92%, rgba(255,0,85,0.34) 0%, rgba(120,0,42,0.12) 55%, transparent 80%)",
                    }}
                  >
                    <div className="absolute inset-y-3 inset-x-3 md:inset-y-2.5 md:inset-x-3 xl:inset-x-4 md:skew-x-[6deg] flex flex-col justify-between text-center select-none">
                      <div>
                        <div
                          className="text-[13px] min-[375px]:text-[14px] md:text-[11.5px] xl:text-[12.5px] font-black text-white leading-tight"
                          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                        >
                          Campaign
                          <br />
                          results
                        </div>
                        <div className="text-[8.5px] md:text-[8px] text-white/75 font-medium mt-1">
                          Illustrative example
                        </div>
                      </div>

                      {/* Three Glowing Crimson-Magenta 3D Glass Bars */}
                      <div className="flex-1 flex flex-col justify-end pt-2 sm:pt-3">
                        <div className="grid grid-cols-[1fr_1fr_1.15fr] gap-1.5 md:gap-1 xl:gap-1.5 items-end h-[116px] min-[375px]:h-[126px] md:h-[124px] xl:h-[140px]">
                          {RESULTS_BARS.map((bar) => (
                            <div
                              key={bar.count}
                              className={`relative w-full ${bar.heightClass} rounded-t-sm bg-gradient-to-b from-[#FF2A70] via-[#C80046] to-[#4A001C] border border-white/35 shadow-[0_0_16px_rgba(255,0,85,0.45)] flex items-end justify-center pb-1.5`}
                            >
                              <div className="absolute inset-x-0 top-0 h-1 bg-white/40" />
                              <span
                                className="text-[11px] sm:text-[11.5px] font-black text-white leading-none tabular-nums"
                                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                              >
                                {bar.count}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF0055] to-transparent my-1.5" />

                        <div className="grid grid-cols-[1fr_1fr_1.15fr] gap-0.5 items-start text-[7.5px] min-[375px]:text-[8px] md:text-[6.5px] xl:text-[7px] text-white/90 font-semibold leading-[1.15] whitespace-pre-line">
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
