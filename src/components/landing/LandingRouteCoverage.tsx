import React, { memo, useId } from "react";
import Image from "next/image";
import { ArrowRight, Monitor } from "lucide-react";
import DeferredKigaliRouteMap from "./DeferredKigaliRouteMap";

const KEY_DESTINATIONS = [
  {
    title: "Kigali CBD &\nBusiness Districts",
    image: "/images/routes/area-commercial-districts.jpg",
    imgPosition: "object-[55%_center]",
    alt: "Real skyline photograph of Kigali Central Business District and commercial towers",
  },
  {
    title: "Convention\nArea",
    image: "/images/routes/dest-convention-area.jpg",
    imgPosition: "object-[38%_54%]",
    alt: "Real twilight photograph of the illuminated Kigali Convention Centre dome, fountain plaza, and Radisson Blu",
  },
  {
    title: "Shopping &\nRetail Hubs",
    image: "/images/routes/dest-shopping-retail-hubs.jpg",
    imgPosition: "object-[52%_center]",
    alt: "Real photograph of Kigali Business Centre (KBC) shopping and retail complex in Kimihurura",
  },
  {
    title: "Universities\n& Colleges",
    image: "/images/routes/area-universities-schools.jpg",
    imgPosition: "object-[58%_35%]",
    alt: "Real photograph of University of Rwanda campus building and students in Kigali",
  },
  {
    title: "Airport\nShuttle Route",
    image: "/images/routes/dest-airport-shuttle.jpg",
    imgPosition: "object-[34%_42%]",
    alt: "Real exterior photograph of Kigali International Airport main terminal and landmark entrance sign",
  },
];

/** Pink glowing dual-pin dashed route SVG icon matching mockup */
function TargetedRoutesIcon() {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-16 h-12 sm:w-20 sm:h-14 shrink-0 drop-shadow-[0_0_12px_rgba(255,0,85,0.45)]"
    >
      {/* Dashed curved journey line */}
      <path
        d="M 18 46 C 16 56, 38 60, 48 48 C 58 36, 70 42, 72 34"
        stroke="#FF0055"
        strokeWidth="3.5"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      {/* Left foreground pin */}
      <path
        d="M 18 44 C 11 36, 6 29, 6 21 A 12 12 0 1 1 30 21 C 30 29, 25 36, 18 44 Z"
        fill="#FF0055"
      />
      <circle cx="18" cy="21" r="4.5" fill="#07050A" />
      {/* Right elevated pin */}
      <path
        d="M 70 34 C 63 26, 58 19, 58 12 A 12 12 0 1 1 82 12 C 82 19, 77 26, 70 34 Z"
        fill="#FF0055"
      />
      <circle cx="70" cy="12" r="4.5" fill="#07050A" />
    </svg>
  );
}

/** Pink glowing stacked coin drums SVG icon matching mockup */
function FlexibleBudgetsIcon() {
  return (
    <svg
      viewBox="0 0 84 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-16 h-12 sm:w-20 sm:h-14 shrink-0 drop-shadow-[0_0_12px_rgba(255,0,85,0.45)]"
    >
      {/* Taller back coin stack (right) */}
      <ellipse cx="52" cy="14" rx="18" ry="6.5" stroke="#FF0055" strokeWidth="3.2" fill="#0A060D" />
      <path d="M 34 14 L 34 48 C 34 52 42 55 52 55 C 62 55 70 52 70 48 L 70 14" stroke="#FF0055" strokeWidth="3.2" fill="#0A060D" />
      <path d="M 34 25 C 34 29 42 32 52 32 C 62 32 70 29 70 25" stroke="#FF0055" strokeWidth="3" />
      <path d="M 34 36 C 34 40 42 43 52 43 C 62 43 70 40 70 36" stroke="#FF0055" strokeWidth="3" />

      {/* Shorter foreground coin stack (left) */}
      <ellipse cx="30" cy="29" rx="17" ry="6" fill="#0A060D" stroke="#FF0055" strokeWidth="3.2" />
      <path d="M 13 29 L 13 55 C 13 58.5 20.5 61 30 61 C 39.5 61 47 58.5 47 55 L 47 29" fill="#0A060D" stroke="#FF0055" strokeWidth="3.2" />
      <path d="M 13 38 C 13 41.5 20.5 44 30 44 C 39.5 44 47 41.5 47 38" stroke="#FF0055" strokeWidth="3" />
      <path d="M 13 47 C 13 50.5 20.5 53 30 53 C 39.5 53 47 50.5 47 47" stroke="#FF0055" strokeWidth="3" />
      <ellipse cx="30" cy="29" rx="17" ry="6" stroke="#FF0055" strokeWidth="3.2" fill="#0A060D" />
    </svg>
  );
}

/** Sweeping hot-pink asymmetric neon wave divider between Our Network bands */
function PinkNeonWaveDivider({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  const gradId = `networkPinkWave-${useId().replace(/:/g, "")}`;
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "scale-x-[-1]" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-14 md:h-16 block"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF0055" />
            <stop offset="50%" stopColor="#E60050" />
            <stop offset="100%" stopColor="#FF3377" />
          </linearGradient>
        </defs>
        {/* Subtle outer pink atmospheric aura */}
        <path
          d="M 0 68 C 360 40, 920 56, 1440 4 L 1440 24 C 920 74, 340 50, 0 76 Z"
          fill="#FF0055"
          opacity="0.22"
        />
        {/* Crisp gradient neon ribbon arc */}
        <path
          d="M 0 71 C 380 42, 950 58, 1440 6 L 1440 16 C 950 66, 380 49, 0 75 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    </div>
  );
}

const LandingRouteCoverage = memo(function LandingRouteCoverage() {
  return (
    <section
      id="our-network"
      className="bg-[#050507] text-white relative overflow-hidden scroll-mt-16 sm:scroll-mt-24"
    >
      <div id="route-coverage" className="absolute -top-20 left-0 pointer-events-none" />

      {/* ─── BAND 1: OUR NETWORK — CONNECTING YOUR BRAND ACROSS KIGALI ─── */}
      <div className="relative bg-[#07040B] pt-10 sm:pt-14 lg:pt-16 pb-4 sm:pb-6 overflow-hidden">
        {/* Background Kigali Dusk Express Bus + Convention Centre Skyline */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <Image
            src="/images/routes/our-network-bus-banner-hd.webp"
            alt="Accelerate Media Rwanda branded express transit bus travelling along Kigali avenue with Kigali Convention Centre behind it"
            fill
            loading="lazy"
            decoding="async"
            quality={82}
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-[74%_42%] sm:object-[80%_46%] lg:object-right"
          />
          {/* Left-side deep obsidian fade ensuring crisp headline legibility */}
          <div
            className="hidden sm:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #060409 0%, #060409 28%, rgba(6,4,9,0.82) 48%, rgba(6,4,9,0.28) 70%, rgba(6,4,9,0.18) 100%)",
            }}
          />
          {/* Mobile dark fade + subtle bottom vignette so both headline & bus read clearly */}
          <div
            className="sm:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,4,9,0.92) 0%, rgba(6,4,9,0.78) 46%, rgba(6,4,9,0.28) 78%, rgba(6,4,9,0.75) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-16 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, #050507 0%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-20 sm:pb-10 lg:pb-12">
          <div className="max-w-lg lg:max-w-[560px] space-y-3 sm:space-y-4">
            <span
              className="block text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#FF0055]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              OUR NETWORK
            </span>

            <h2
              className="text-[clamp(1.35rem,4.4vw,1.9rem)] sm:text-[2.45rem] lg:text-[3rem] xl:text-[3.35rem] font-black uppercase tracking-tight leading-[1.04] text-white"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              CONNECTING
              <br />
              YOUR BRAND
              <br />
              ACROSS <span className="text-[#FF0055]">KIGALI.</span>
            </h2>

            <p className="text-sm sm:text-[15.5px] text-slate-200/90 leading-relaxed max-w-md pt-1">
              A citywide in-bus digital network that gives your brand access to
              Kigali&apos;s key routes, communities and high-traffic
              destinations.
            </p>
          </div>
        </div>

        {/* Sweeping Pink Neon Curve at Bottom of Band 1 */}
        <div className="relative z-10 -mb-4 sm:-mb-6">
          <PinkNeonWaveDivider />
        </div>
      </div>

      {/* ─── BAND 2: KIGALI NETWORK COVERAGE INTERACTIVE MAP ─── */}
      <div className="relative bg-[#050507] pt-8 sm:pt-12 lg:pt-14 pb-4 sm:pb-8">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 min-h-[380px] sm:min-h-[500px]">
          <DeferredKigaliRouteMap />
        </div>

        {/* Sweeping Pink Neon Wave at Bottom of Band 2 */}
        <div className="mt-4 sm:mt-8 -mb-4 sm:-mb-8">
          <PinkNeonWaveDivider flip />
        </div>
      </div>

      {/* ─── BAND 3: KEY DESTINATIONS (REAL KIGALI PHOTOS IN SLANTED FRAMES) ─── */}
      <div className="relative bg-[#050507] pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex flex-col lg:flex-row lg:items-center gap-7 lg:gap-6 xl:gap-8">
            {/* Left Intro (explicit width ensures "DESTINATIONS" never clips behind Card 1) */}
            <div className="lg:w-[235px] xl:w-[255px] shrink-0 space-y-3">
              <div>
                <span
                  className="block text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#FF0055]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  KEY
                </span>
                <h3
                  className="text-2xl sm:text-[1.6rem] lg:text-[1.5rem] xl:text-[1.7rem] font-black uppercase tracking-tight leading-[1.06] text-white"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  DESTINATIONS
                </h3>
              </div>

              <div className="w-16 h-1.5 rounded-full bg-[#FF0055] shadow-[0_0_16px_rgba(255,0,85,0.6)]" />

              <p className="text-xs sm:text-[13.5px] text-slate-300 leading-relaxed max-w-[260px]">
                From business districts to transport hubs, our network reaches
                the places that matter most.
              </p>
            </div>

            {/* Right 5 Slanted Destination Photo Cards */}
            <div className="flex-1 min-w-0 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-2.5 xl:gap-3.5">
              {KEY_DESTINATIONS.map((dest) => (
                <div
                  key={dest.title}
                  className="group relative sm:[clip-path:polygon(8%_0%,100%_0%,92%_100%,0%_100%)] rounded-2xl sm:rounded-none p-[1.5px] bg-gradient-to-b from-white/75 via-white/40 to-[#FF0055]/85 shadow-[0_14px_30px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex flex-col h-full bg-[#0D0B10] rounded-[14px] sm:rounded-none sm:[clip-path:polygon(8%_0%,100%_0%,92%_100%,0%_100%)] overflow-hidden">
                    {/* Top Real Location Photo */}
                    <div className="relative h-44 min-[420px]:h-36 sm:h-40 md:h-44 lg:h-40 xl:h-48 w-full overflow-hidden bg-slate-900">
                      <Image
                        src={dest.image}
                        alt={dest.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 420px) 100vw, (max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        className={`object-cover ${dest.imgPosition} transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>

                    {/* Bottom Bright Magenta Label Trapezoid */}
                    <div className="flex-1 min-h-[62px] sm:min-h-[68px] xl:min-h-[74px] bg-gradient-to-b from-[#FF0055] to-[#D90049] px-4 sm:px-5 py-2.5 flex items-center justify-center text-center">
                      <span className="text-[12.5px] xl:text-[13.5px] font-bold text-white leading-snug whitespace-pre-line">
                        {dest.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── BAND 4: TARGETED ROUTES + FLEXIBLE BUDGETS + CAMPAIGN VISUALISER CTA ─── */}
      <div className="relative bg-[#050507] pt-4 sm:pt-6 pb-10 sm:pb-14">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Two Equal Value Columns Divided by Vertical Hairline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 md:divide-x md:divide-white/25 py-6 sm:py-8">
            {/* Left Pillar: TARGETED ROUTES */}
            <div className="flex items-start sm:items-center gap-4 sm:gap-6 md:pr-10 lg:pr-14">
              <TargetedRoutesIcon />
              <div className="space-y-1.5">
                <h3
                  className="text-lg sm:text-xl lg:text-[1.35rem] font-black uppercase tracking-wide text-white"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  TARGETED ROUTES
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-sm">
                  Choose specific routes or key corridors to reach the right
                  audience in Kigali.
                </p>
              </div>
            </div>

            {/* Right Pillar: FLEXIBLE BUDGETS */}
            <div className="flex items-start sm:items-center gap-4 sm:gap-6 md:pl-10 lg:pl-14">
              <FlexibleBudgetsIcon />
              <div className="space-y-1.5">
                <h3
                  className="text-lg sm:text-xl lg:text-[1.35rem] font-black uppercase tracking-wide text-white"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  FLEXIBLE BUDGETS
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-sm">
                  Minimum 10 bus campaigns, with scalable packages to suit your
                  campaign goals.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Hot-Pink Pill CTA Button */}
          <div className="mt-4 sm:mt-8 max-w-4xl mx-auto">
            <a
              href="#creative-visualizer"
              className="group w-full min-h-[50px] sm:min-h-[60px] px-5 sm:px-10 py-3 sm:py-4 rounded-full bg-gradient-to-r from-[#E60050] via-[#FF0A5C] to-[#D40049] hover:from-[#FF0A5C] hover:via-[#FF1E6E] hover:to-[#E60050] text-white flex items-center justify-center gap-2.5 sm:gap-4 shadow-[0_12px_36px_rgba(255,0,85,0.45)] hover:shadow-[0_16px_44px_rgba(255,0,85,0.65)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Monitor className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-white" aria-hidden="true" />
              <span
                className="text-[11.5px] min-[460px]:text-xs sm:text-sm lg:text-base font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-center"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                TRY THE CAMPAIGN VISUALISER
              </span>
              <ArrowRight
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom Neon Wave Border Transition */}
        <div className="mt-8 sm:mt-12 -mb-10 sm:-mb-14">
          <PinkNeonWaveDivider />
        </div>
      </div>
    </section>
  );
});

export default LandingRouteCoverage;
