import React, { memo } from "react";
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
    title: "Local language messaging",
    desc: "Speak to passengers in Kinyarwanda with a message written for Kigali.",
  },
  {
    icon: ReportingCameraIcon,
    title: "Campaign reporting",
    desc: "See how your ad appeared on board with photos from campaign spot checks.",
  },
];

const LandingWhyInBus = memo(function LandingWhyInBus() {
  return (
    <div id="why-in-bus" className="relative overflow-hidden bg-[#070107] scroll-mt-20 sm:scroll-mt-[124px]">
      {/* ════════════════════════════════════════════════════════════════════
          BAND 1: WHY IN-BUS ADVERTISING — Glowing 3-Panel Glass Showcase
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-7 sm:pt-9 pb-10 sm:pb-12 bg-[#070107] text-white overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 58% at 50% 58%, rgba(255,0,90,0.22) 0%, rgba(150,0,58,0.09) 48%, transparent 78%)",
        }}
      >
        {/* Subtle Glowing Floor Waves */}
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-16 sm:h-24 pointer-events-none z-0 opacity-80"
          aria-hidden="true"
        >
          <path
            d="M-40,36 C240,104 520,118 720,118 C920,118 1200,104 1480,36"
            stroke="#FF0055"
            strokeWidth="2.2"
            strokeOpacity="0.65"
          />
          <path
            d="M-40,68 C280,116 540,124 720,114 C900,104 1180,116 1480,68"
            stroke="#FF337A"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
        </svg>

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-14 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto space-y-2 sm:space-y-2.5 mb-3 sm:mb-4">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="hidden sm:inline-block w-10 h-[2px] rounded-full bg-[#FF0055]/80" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold text-[#FF0055] uppercase tracking-[0.12em] font-heading">
                WHY IN-BUS ADVERTISING
              </span>
              <span className="hidden sm:inline-block w-10 h-[2px] rounded-full bg-[#FF0055]/80" aria-hidden="true" />
            </div>

            <h2 className="text-[clamp(1.35rem,3.4vw,2.55rem)] font-black uppercase leading-[1.06] tracking-tight font-heading">
              <span className="text-white">A HIGH-IMPACT CHANNEL TO REACH, ENGAGE AND </span>
              <span className="text-[#FF0055]">DRIVE ACTION</span>
            </h2>
          </div>

          {/* Full-Width Glowing 3-Panel Glass Showcase (KIGALI10 · SCAN & WIN · Campaign Results) */}
          <div className="relative w-full max-w-[1060px] xl:max-w-[1100px] mx-auto">
            <picture className="block w-full">
              <source
                media="(max-width: 640px)"
                srcSet="/images/why-in-bus/why-in-bus-showcase-glass-v3-mobile.webp"
              />
              <img
                src="/images/why-in-bus/why-in-bus-showcase-glass-v3.webp"
                alt="Why In-Bus Advertising interactive showcase featuring KIGALI10 10% OFF mobile promo code, SCAN and WIN QR code scan, and illustrative campaign results with 240 QR scans, 68 sign-ups, and 32 offer redemptions"
                width={1376}
                height={524}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className="w-full h-auto block select-none"
              />
            </picture>
          </div>

          {/* Centered Glowing Pill CTA Matching Reference Composition */}
          <div className="flex justify-center mt-3 sm:mt-4 relative z-10">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] sm:min-h-[50px] px-7 sm:px-10 py-2.5 rounded-full bg-gradient-to-r from-[#FF085D] via-[#F20056] to-[#E60050] hover:from-[#FF1E6E] hover:to-[#D4004A] text-white font-bold text-sm sm:text-base shadow-[0_0_28px_-2px_rgba(255,0,90,0.65)] hover:shadow-[0_0_36px_0px_rgba(255,0,90,0.85)] hover:-translate-y-0.5 active:translate-y-0 transition-[transform,box-shadow,background-color] duration-150 whitespace-nowrap font-heading"
            >
              <span>Plan Your Campaign</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-150 shrink-0" />
            </a>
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
            <div className="text-xs sm:text-sm font-extrabold text-[#E60050] uppercase tracking-[0.06em] font-heading">
              WHY IN-BUS DIGITAL ADVERTISING
            </div>
            <h2 className="text-[clamp(1.65rem,4vw,2.85rem)] font-black text-slate-950 tracking-tight leading-[1.08] font-heading">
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
                <Icon className="w-9 h-9 sm:w-10 sm:h-10 text-[#E60050] shrink-0 mt-0.5 group-hover:scale-105 transition-transform duration-150" />
                <div className="space-y-1">
                  <h3 className="text-base sm:text-[17px] font-black text-slate-950 leading-snug tracking-tight font-heading">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
            <div className="hidden sm:block lg:hidden bg-white" aria-hidden="true" />
          </div>

          {/* Bottom Centered Magenta CTA Button */}
          <div className="flex justify-center pt-1">
            <a
              href="#get-on-board"
              className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 py-3.5 rounded-xl bg-[#E60050] hover:bg-[#cc0046] text-white font-bold text-sm sm:text-[15px] shadow-md hover:-translate-y-0.5 transition-[transform,background-color] duration-150 whitespace-nowrap font-heading"
            >
              <span>Explore campaign packages</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
});

export default LandingWhyInBus;
