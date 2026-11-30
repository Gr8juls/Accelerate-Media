import React, { memo } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

/** Crisp white + crimson-pink audience emblem matching the Built for Brands top-right visual */
function AudienceHighlightEmblem() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-40 sm:w-48 lg:w-56 xl:w-60 h-auto shrink-0 select-none"
    >
      {/* Top and bottom crimson-pink signature arcs */}
      <path d="M 48 26 A 56 56 0 0 1 132 26" stroke="#FF0055" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 48 114 A 56 56 0 0 0 132 114" stroke="#FF0055" strokeWidth="5.5" strokeLinecap="round" />

      {/* Center figure */}
      <circle cx="90" cy="54" r="17" stroke="#FFFFFF" strokeWidth="4.5" fill="#060409" />
      <path
        d="M 56 106 C 56 84, 70 74, 90 74 C 110 74, 124 84, 124 106"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="#060409"
      />

      {/* Left secondary figure */}
      <circle cx="48" cy="58" r="12.5" stroke="#FFFFFF" strokeWidth="4" />
      <path
        d="M 24 98 C 24 83, 34 75, 48 75 C 55 75, 61 77, 65 81"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Right secondary figure */}
      <circle cx="132" cy="58" r="12.5" stroke="#FFFFFF" strokeWidth="4" />
      <path
        d="M 156 98 C 156 83, 146 75, 132 75 C 125 75, 119 77, 115 81"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Two-tone white + crimson icons matching the Built for Brands reference cards */
function SectorBankingIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <ellipse cx="14" cy="11" rx="8" ry="3.2" stroke="#FFFFFF" strokeWidth="2.1" />
      <path d="M 6 11 L 6 24 C 6 25.8 9.6 27.2 14 27.2 C 18.4 27.2 22 25.8 22 24 L 22 11" stroke="#FFFFFF" strokeWidth="2.1" />
      <path d="M 6 17.5 C 6 19.3 9.6 20.7 14 20.7 C 18.4 20.7 22 19.3 22 17.5" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="25.5" cy="22.5" r="6" fill="#08070B" stroke="#FF0055" strokeWidth="2.1" />
      <path d="M 25.5 19.5 V 25.5 M 23.5 21.5 H 27.5" stroke="#FF0055" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function SectorTelecomsIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <circle cx="18" cy="14" r="2.6" fill="#FF0055" />
      <path d="M 13.5 18.5 A 6.5 6.5 0 0 1 13.5 9.5" stroke="#FF0055" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 22.5 9.5 A 6.5 6.5 0 0 1 22.5 18.5" stroke="#FF0055" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 9.5 22 A 11.5 11.5 0 0 1 9.5 6" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 26.5 6 A 11.5 11.5 0 0 1 26.5 22" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 18 16.5 V 29 M 12.5 29 H 23.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function SectorConsumerIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <path d="M 5 8 H 9.5 L 12.5 22 H 27 L 30 12 H 10.5" stroke="#FF0055" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="27.5" r="2.2" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="25.5" cy="27.5" r="2.2" stroke="#FFFFFF" strokeWidth="2" />
    </svg>
  );
}

function SectorEducationIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <path d="M 4 14 L 18 8 L 32 14 L 18 20 Z" stroke="#FF0055" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 10 17 V 23.5 C 10 26 13.6 28 18 28 C 22.4 28 26 26 26 23.5 V 17" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 30 15.5 V 24" stroke="#FF0055" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function SectorHealthIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <path
        d="M 18 29 C 18 29 6.5 21.5 6.5 13.2 C 6.5 9.6 9.3 7 12.8 7 C 15.1 7 17.1 8.3 18 10.1 C 18.9 8.3 20.9 7 23.2 7 C 26.7 7 29.5 9.6 29.5 13.2 C 29.5 21.5 18 29 18 29 Z"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M 9.5 16.5 H 13.5 L 15.8 12.5 L 18.6 20.5 L 21.2 15.5 L 23 16.5 H 26.5" stroke="#FF0055" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectorPublicIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 shrink-0" aria-hidden="true">
      <path d="M 5 14 L 18 6.5 L 31 14 Z" stroke="#FF0055" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M 8 14 V 25.5 M 14.5 14 V 25.5 M 21.5 14 V 25.5 M 28 14 V 25.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 5 26 H 31 M 4 29.5 H 32" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

const BRAND_SECTORS = [
  {
    Icon: SectorBankingIcon,
    title: "Banking &\nInsurance",
    tagline: "Build trust. Drive engagement. Grow loyalty.",
    image: "/images/sectors/sector-banking.webp?v=hd2",
    alt: "Kigali banking customer smiling outside modern branch while using mobile finance",
    objectPos: "object-[42%_18%]",
  },
  {
    Icon: SectorTelecomsIcon,
    title: "Telecoms",
    tagline: "Keep people connected. Anytime. Anywhere.",
    image: "/images/sectors/sector-telecoms.webp?v=hd2",
    alt: "Kigali mobile user connected with smartphone and telecom network tower",
    objectPos: "object-[46%_18%]",
  },
  {
    Icon: SectorConsumerIcon,
    title: "Consumer\nBrands",
    tagline: "Inspire choice. Build awareness. Boost sales.",
    image: "/images/sectors/sector-consumer.webp?v=hd2",
    alt: "Shopper browsing colourful FMCG retail aisles in Kigali supermarket",
    objectPos: "object-[48%_18%]",
  },
  {
    Icon: SectorEducationIcon,
    title: "Education\n& Careers",
    tagline: "Enable progress. Support ambition. Shape tomorrow.",
    image: "/images/sectors/sector-education.webp?v=hd2",
    alt: "Kigali university student working on laptop on campus with peers",
    objectPos: "object-[40%_20%]",
  },
  {
    Icon: SectorHealthIcon,
    title: "Health &\nWellness",
    tagline: "Promote healthier lives. Stronger communities.",
    image: "/images/sectors/sector-health.webp?v=hd2",
    alt: "Friendly clinician consulting with a patient inside a Kigali medical clinic",
    objectPos: "object-[58%_16%]",
  },
  {
    Icon: SectorPublicIcon,
    title: "Public\nInstitutions",
    tagline: "Inform. Educate. Create lasting impact.",
    image: "/images/sectors/sector-public.webp?v=hd2",
    alt: "Rwanda flag flying outside a modern civic public institution building in Kigali",
    objectPos: "object-[48%_28%]",
  },
];

const LandingBuiltForBrands = memo(function LandingBuiltForBrands() {
  return (
    <section
      id="built-for-brands"
      className="relative bg-[#060409] text-white border-t-[3px] border-t-[#FF0055] border-b border-white/10 overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px] pt-8 pb-20 sm:pt-9 sm:pb-24 lg:pt-6 lg:pb-24"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 46% 36% at 84% 18%, rgba(255,0,85,0.16) 0%, transparent 72%)",
      }}
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-5 sm:space-y-4">
        {/* ─── HEADER SPLIT: Title/Subtitle Left + White-Pink People Emblem Right ─── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 lg:gap-10">
          <div className="max-w-4xl lg:max-w-[920px] space-y-2 sm:space-y-2.5">
            <div className="flex items-center gap-3">
              <span
                className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-white"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                BUILT FOR BRANDS
              </span>
              <span className="w-20 sm:w-28 h-[3px] rounded-full bg-[#FF0055]" />
            </div>

            <h2
              className="text-[clamp(1.65rem,3.6vw,3.15rem)] font-black tracking-tight leading-[1.05]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span className="text-white block lg:whitespace-nowrap">
                Your Industry. Your Audience.
              </span>
              <span className="text-[#FF0055] block">Your Opportunity.</span>
            </h2>

            <div className="flex items-stretch gap-3.5 max-w-2xl pt-0.5">
              <span className="w-[5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
              <p className="text-xs sm:text-[14.5px] text-slate-300 leading-relaxed font-normal">
                From financial services to consumer brands and public institutions, we help brands
                reach and engage people across Kigali through high-impact in-bus digital
                advertising.
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center pr-2 lg:pr-12 shrink-0">
            <AudienceHighlightEmblem />
          </div>
        </div>

        {/* ─── 3 x 2 DARK SECTOR CARDS: Left Copy/Arrow + Right Diagonal Photo Split ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {BRAND_SECTORS.map(({ Icon, title, tagline, image, alt, objectPos }) => (
            <a
              key={title}
              href="#get-on-board"
              className="group relative min-h-[184px] sm:h-[172px] rounded-2xl overflow-hidden bg-[#08070B] border border-white/25 hover:border-[#FF0055] shadow-lg transition-colors duration-200 flex items-stretch"
            >
              {/* Left Text Column */}
              <div className="relative z-10 w-[50%] sm:w-[49%] p-3 min-[375px]:p-3.5 sm:px-4 sm:py-3.5 flex flex-col justify-between min-w-0">
                <div className="space-y-1">
                  <Icon />
                  <h3
                    className="text-[14.5px] min-[375px]:text-[16px] sm:text-[17.5px] xl:text-[18.5px] font-black text-white leading-[1.12] tracking-tight whitespace-pre-line pt-0.5"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p className="text-[11px] sm:text-[11.5px] text-slate-300 leading-[1.32] line-clamp-3 pr-1">
                    {tagline}
                  </p>
                </div>

                <ArrowRight
                  className="w-4 h-4 text-[#FF0055] group-hover:translate-x-1 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Right Diagonally Sliced Photo Panel + Pink Slash Line */}
              <div className="relative flex-1 min-w-0 -ml-6 overflow-hidden">
                <div
                  className="absolute inset-0 bg-slate-900"
                  style={{ clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0 100%)" }}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    sizes="(max-width: 768px) 52vw, (max-width: 1280px) 28vw, 260px"
                    className={`object-cover ${objectPos}`}
                  />
                </div>
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none z-10"
                  aria-hidden="true"
                >
                  <line
                    x1="22"
                    y1="0"
                    x2="0"
                    y2="100"
                    stroke="#FF0055"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* ─── CENTERED BOTTOM CTA PILL ─── */}
        <div className="flex justify-center pt-1">
          <a
            href="#get-on-board"
            className="inline-flex items-center justify-center gap-3 px-9 sm:px-12 py-3 sm:py-3 rounded-full bg-gradient-to-r from-[#FF0055] to-[#E6004E] hover:from-[#FF1464] hover:to-[#CC0044] text-white font-extrabold text-sm sm:text-base tracking-tight shadow-lg hover:-translate-y-0.5 transition-[transform,background-color] duration-150 whitespace-nowrap"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span>Plan Your Campaign</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
});

export default LandingBuiltForBrands;
