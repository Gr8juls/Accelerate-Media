import React, { memo } from "react";
import Image from "next/image";
import {
  Coins,
  Radio,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Landmark,
  Users,
  MonitorPlay,
  TrendingUp,
  Handshake,
  ArrowRight,
} from "lucide-react";

const BRAND_SECTORS = [
  {
    icon: Coins,
    label: "Banking &\nInsurance",
    image: "/images/sectors/sector-banking.webp",
    alt: "Kigali banking customer smiling outside modern branch while using mobile finance",
    objectPos: "object-[42%_20%]",
  },
  {
    icon: Radio,
    label: "Telecoms",
    image: "/images/sectors/sector-telecoms.webp",
    alt: "Kigali mobile user connected with smartphone and telecom network tower",
    objectPos: "object-[46%_22%]",
  },
  {
    icon: ShoppingCart,
    label: "Consumer\nBrands",
    image: "/images/sectors/sector-consumer.webp",
    alt: "Shopper browsing colourful FMCG retail aisles in Kigali supermarket",
    objectPos: "object-[48%_22%]",
  },
  {
    icon: GraduationCap,
    label: "Education\n& Careers",
    image: "/images/sectors/sector-education.webp",
    alt: "Kigali university student working on laptop on campus with peers",
    objectPos: "object-[38%_22%]",
  },
  {
    icon: HeartPulse,
    label: "Health &\nWellness",
    image: "/images/sectors/sector-health.webp",
    alt: "Friendly clinician consulting with a patient inside a Kigali medical clinic",
    objectPos: "object-[58%_18%]",
  },
  {
    icon: Landmark,
    label: "Public\nInstitutions",
    image: "/images/sectors/sector-public.webp",
    alt: "Rwanda flag flying outside a modern civic public institution building in Kigali",
    objectPos: "object-[46%_32%]",
  },
];

const FOOTER_ICONS = [
  { icon: Users, label: "Targeted commuter audiences" },
  { icon: MonitorPlay, label: "High-visibility in-bus screens" },
  { icon: TrendingUp, label: "Measurable campaign reach" },
  { icon: Handshake, label: "Flexible brand partnerships" },
];

const LandingBuiltForBrands = memo(function LandingBuiltForBrands() {
  return (
    <section
      id="built-for-brands"
      className="relative bg-white text-slate-950 border-b border-slate-200/80 overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      {/* ─── TOP DARK HERO HEADER BAND ─── */}
      <div className="relative bg-[#050507] text-white py-11 sm:py-14 lg:py-16 overflow-hidden">
        <div
          className="hidden sm:block absolute top-0 right-1/4 w-[480px] h-[260px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(230,0,80,0.16) 0%, transparent 72%)",
          }}
        />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-3.5 sm:space-y-4">
          {/* Eyebrow + inline pink horizontal line */}
          <div className="flex items-center gap-3">
            <span
              className="text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#FF0055]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              BUILT FOR BRANDS
            </span>
            <span className="w-24 sm:w-32 h-[2px] rounded-full bg-[#FF0055]" />
          </div>

          <h2
            className="text-[clamp(1.75rem,4.8vw,3.35rem)] font-black tracking-tight leading-[1.06]"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span className="text-white block">Your Industry. Your Audience.</span>
            <span className="text-[#FF0055] block">Your Opportunity.</span>
          </h2>

          <div className="flex items-stretch gap-3 max-w-2xl pt-0.5">
            <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              From financial services to consumer brands and public institutions, we help brands
              connect with people across Kigali through high-impact in-bus digital advertising.
            </p>
          </div>
        </div>
      </div>

      {/* ─── MAIN LIGHT CANVAS: 6 Split Diagonal Industry Cards + Footer Action Bar ─── */}
      <div className="bg-[#F8FAFC] py-8 sm:py-11 lg:py-12">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-8 sm:space-y-10">
          {/* 3 x 2 Responsive Sector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {BRAND_SECTORS.map(({ icon: SectorIcon, label, image, alt, objectPos }) => (
              <div
                key={label}
                className="group relative h-[176px] sm:h-[188px] xl:h-[200px] rounded-2xl overflow-hidden bg-[#06070A] shadow-[0_10px_22px_-8px_rgba(15,23,42,0.18)] hover:-translate-y-1 transition-transform duration-200 border border-slate-900/15"
              >
                {/* Left: Crisp Photograph clipped at sleek diagonal angle */}
                <div
                  className="absolute inset-y-0 left-0 w-[59%] overflow-hidden bg-slate-900"
                  style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0 100%)" }}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    loading="lazy"
                    decoding="async"
                    quality={85}
                    sizes="(max-width: 640px) 62vw, (max-width: 1024px) 34vw, 280px"
                    className={`object-cover ${objectPos} group-hover:scale-105 transition-transform duration-300`}
                  />
                </div>

                {/* Right: Solid Jet-Black Icon, Title & Signature Pink Bar */}
                <div className="relative z-10 ml-auto w-[48%] h-full flex flex-col items-center justify-center text-center px-3 py-4">
                  <div className="w-11 h-11 rounded-xl border border-[#FF0055]/65 bg-[#15070D] group-hover:bg-[#FF0055] group-hover:border-[#FF0055] flex items-center justify-center text-white mb-2.5 transition-colors duration-200">
                    <SectorIcon className="w-5 h-5" />
                  </div>

                  <h3
                    className="text-sm sm:text-[15px] font-black text-white leading-tight whitespace-pre-line"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {label}
                  </h3>

                  <span
                    className="w-9 h-[3.5px] rounded-full bg-[#FF0055] mt-2.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Value-Icon Row & Plan Your Campaign Pill CTA */}
          <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-10 pt-2">
            <div className="w-full md:flex-1 grid grid-cols-4 divide-x divide-slate-300/90 items-center">
              {FOOTER_ICONS.map(({ icon: BarIcon, label }) => (
                <div
                  key={label}
                  className="flex items-center justify-center py-1 px-2 text-[#E60050]"
                  title={label}
                  aria-label={label}
                >
                  <BarIcon className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75]" />
                </div>
              ))}
            </div>

            <a
              href="#get-on-board"
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E60050] to-[#D10046] hover:from-[#CC0046] hover:to-[#B8003C] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_28px_-6px_rgba(230,0,80,0.45)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span>PLAN YOUR CAMPAIGN</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

export default LandingBuiltForBrands;
