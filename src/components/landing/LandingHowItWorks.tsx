import React, { memo } from "react";
import Image from "next/image";
import {
  FilePenLine,
  BusFront,
  ImageIcon,
  MonitorPlay,
  BarChart3,
  CheckSquare,
  CheckCircle2,
  Users,
  MapPin,
  CalendarCheck,
  ChevronRight,
  ArrowRight,
  Check,
} from "lucide-react";
import { BrandMarkSvg, BrandWordmarkSvg } from "@/components/common/BrandSvg";

const PROCESS_STEPS = [
  {
    num: "01",
    icon: FilePenLine,
    title: "Submit\nYour Brief",
    desc: "Tell us your objectives, audience and campaign details.",
    featured: false,
  },
  {
    num: "02",
    icon: BusFront,
    title: "Plan Your\nCampaign",
    desc: "Choose your bus coverage (10, 25 or 50+), key routes and campaign duration.",
    featured: false,
  },
  {
    num: "03",
    icon: ImageIcon,
    title: "Prepare\nYour Creative",
    desc: "Share your artwork or video, and we'll format it for in-bus screens.",
    featured: false,
  },
  {
    num: "04",
    icon: MonitorPlay,
    title: "Go Live",
    desc: "Your campaign is uploaded across the bus network and starts as scheduled, reaching thousands daily.",
    featured: false,
  },
  {
    num: "05",
    icon: BarChart3,
    title: "Reporting\n& Results",
    desc: "Receive a Proof of Play (POP) report with campaign evidence, impression insights and passenger data.",
    featured: true,
  },
];

const POP_HIGHLIGHTS = [
  "On-bus photo & video evidence",
  "Campaign schedule and coverage",
  "Impression insights (estimated views)",
  "Passenger data (reach and audience profile)",
  "Final campaign summary and key results",
];

const DELIVERY_ITEMS = [
  { label: "Campaign Period", value: "01 Oct - 31 Oct 2026" },
  { label: "Buses in Campaign", value: "25" },
  { label: "Scheduled Plays", value: "2 plays per time slot" },
  { label: "Delivery Rate", value: "100%" },
];

const SUMMARY_METRICS = [
  { label: "Impressions*", value: "500,000+" },
  { label: "Passenger Reach*", value: "~300,000" },
];

const EVIDENCE_THUMBNAILS = [
  {
    src: "/images/how-it-works/pop-amamaza-thumb.webp?v=hd2",
    alt: "On-bus campaign spot-check showing Amamaza Hano on overhead bus screen",
  },
  {
    src: "/images/how-it-works/pop-your-brand-here-thumb.webp?v=hd2",
    alt: "On-bus campaign spot-check showing Your Brand Here on overhead bus screen",
  },
];

function SheetBrand({ theme }: { theme: "dark" | "light" }) {
  return (
    <div className="inline-flex items-center gap-2 select-none">
      <BrandMarkSvg className="h-[18px] sm:h-[20px] w-auto" />
      <BrandWordmarkSvg
        theme={theme}
        strokeWidth={theme === "dark" ? 8.2 : 7.6}
        className="h-[16px] sm:h-[18px] w-auto"
      />
    </div>
  );
}

const LandingHowItWorks = memo(function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#060508] text-white border-b border-white/10 overflow-x-clip scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      {/* ─── TOP DARK HERO BAND WITH RIGHT BUS INTERIOR PHOTO ("AMAMAZA HANO") ─── */}
      <div className="relative bg-[#060508] text-white pt-10 sm:pt-14 pb-10 sm:pb-14 overflow-hidden">
        {/* Right-side fade-in Bus Interior Photo */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[54%] z-0 select-none pointer-events-none">
          <Image
            src="/images/hero/hero-bus-amamaza-hd.webp?v=hd2"
            alt="Accelerate Media bus commuters looking at overhead digital display reading Amamaza Hano"
            fill
            loading="lazy"
            fetchPriority="low"
            decoding="async"
            quality={88}
            sizes="55vw"
            className="object-cover object-[56%_36%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #060508 0%, rgba(6,5,8,0.88) 24%, rgba(6,5,8,0.22) 60%, rgba(6,5,8,0.18) 100%), linear-gradient(180deg, rgba(6,5,8,0.45) 0%, transparent 25%, transparent 68%, #060508 100%)",
            }}
          />
        </div>

        {/* Top-right Magenta Aura Edge Accent */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 38% 58% at 96% 8%, rgba(255,0,85,0.34) 0%, rgba(160,0,65,0.08) 54%, transparent 78%)",
          }}
        />

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#FF0055]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              HOW IT WORKS
            </span>
            <span className="w-20 sm:w-28 h-[2.5px] rounded-full bg-[#FF0055]" />
          </div>

          <h2
            className="text-[clamp(1.75rem,4.5vw,3.35rem)] font-black tracking-tight leading-[1.04] max-w-xl"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span className="text-white block">From Brief to</span>
            <span className="text-[#FF0055] block">Broadcast</span>
          </h2>

          <div className="flex items-stretch gap-3 max-w-md pt-0.5">
            <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
            <p className="text-xs sm:text-[14.5px] text-slate-300 leading-relaxed font-normal">
              A simple, end-to-end process to get your brand on Rwanda&apos;s first
              in-bus digital advertising network.
            </p>
          </div>
        </div>
      </div>

      {/* ─── MAIN DARK CONTENT BODY ─── */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-12 sm:pb-16 relative z-20 space-y-8 sm:space-y-10">
        {/* ─── 1. 5-STEP PROCESS STRIP (Dark Obsidian Cards + Pink Highlight Card 05) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-4 items-stretch">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isFeatured = step.featured;
            return (
              <div
                key={step.num}
                className={`relative flex items-stretch ${
                  isFeatured ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div
                  className={`group relative w-full rounded-2xl p-5 pt-9 flex flex-col items-start text-left transition-[transform,border-color] duration-150 hover:-translate-y-0.5 ${
                    isFeatured
                      ? "bg-gradient-to-br from-[#FF0A5C] via-[#BA0040] to-[#3B0015] border border-[#FF4D88]/60 text-white shadow-lg"
                      : "bg-[#0B070E] border border-[#FF0055]/45 hover:border-[#FF0055] text-white shadow-md"
                  }`}
                >
                  <span
                    className="absolute top-0 left-0 px-3 py-1 rounded-tl-2xl rounded-br-xl text-xs font-black tracking-tight bg-[#FF0055] text-white"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {step.num}
                  </span>

                  <div className="w-full flex justify-center mt-0.5 mb-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                        isFeatured
                          ? "bg-white/15 text-white border border-white/25"
                          : "bg-[#1A0812] text-[#FF1F6E] border border-[#FF0055]/45"
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[1.9]" />
                    </div>
                  </div>

                  <h3
                    className="text-[15.5px] sm:text-base font-black text-white tracking-tight mb-2 leading-tight whitespace-pre-line"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isFeatured ? "text-white/95" : "text-slate-300"
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <ChevronRight
                    className="hidden lg:block absolute -right-3 xl:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-5 h-5 stroke-[2.6] text-[#FF0055] pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* ─── 2. DARK PROOF OF PLAY (POP) REPORTING SHOWCASE ─── */}
        <div
          className="relative rounded-2xl sm:rounded-3xl bg-[#070609] text-white border border-[#FF0055]/45 p-6 sm:p-8 lg:p-10 shadow-xl overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 52% 88% at 72% 50%, rgba(230,0,80,0.28) 0%, rgba(120,0,48,0.10) 50%, transparent 76%)",
          }}
        >
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-4 items-center relative z-10">
            {/* Left Copy & 5 Checkbox Highlights */}
            <div className="xl:col-span-4 space-y-5">
              <div className="space-y-3">
                <h3
                  className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  Proof of Play
                  <br />
                  (POP) Reporting
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                  Transparent, credible reporting that shows your campaign was delivered and the
                  audience it reached.
                </p>
              </div>

              <ul className="space-y-2.5">
                {POP_HIGHLIGHTS.map((text) => (
                  <li key={text} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-md bg-[#18070E] border border-[#FF0055]/70 flex items-center justify-center shrink-0">
                      <CheckSquare className="w-4 h-4 text-[#FF2E79]" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium text-slate-200">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Crisp Vector/HTML 3-Sheet Tilted Overlapping Fanned Report Deck */}
            <div className="xl:col-span-8 flex items-center justify-center xl:justify-end">
              <div className="w-full max-w-[820px] grid grid-cols-1 md:flex md:items-center md:justify-center xl:justify-end gap-4 md:gap-0 py-2">
                {/* Sheet 1 (Front Tall Cover Card — "YOUR BRAND HERE") */}
                <div className="relative w-full md:w-[38%] z-30 rounded-2xl bg-[#0B060D] border border-white/30 overflow-hidden shadow-lg flex flex-col justify-between min-h-[348px] sm:min-h-[374px] lg:-skew-y-[1.6deg]">
                  {/* Top Crimson Wave Backdrop */}
                  <div
                    className="relative z-20 px-4 pt-3.5 pb-6 overflow-visible"
                    style={{
                      background:
                        "radial-gradient(circle at 82% 8%, rgba(255,0,90,0.58) 0%, rgba(92,5,38,0.48) 54%, #0B060D 100%)",
                    }}
                  >
                    <SheetBrand theme="dark" />
                    <svg
                      viewBox="0 0 320 26"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 -bottom-4 w-full h-5 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M0 0 L320 0 L320 12 Q 165 -2 0 22 Z" fill="#180510" />
                    </svg>
                  </div>

                  {/* Full-Bleed Close-Up In-Bus Photo ("YOUR BRAND HERE") */}
                  <div className="relative w-full aspect-[4/3] -my-3 bg-slate-900">
                    <Image
                      src="/images/how-it-works/pop-your-brand-here.webp?v=hd2"
                      alt="Close-up in-bus Proof of Play screen verification showing Your Brand Here"
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      quality={90}
                      sizes="(max-width: 768px) 92vw, 320px"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Bottom Swooping Crimson Report Title Block */}
                  <div className="relative z-20 px-4 pt-4 pb-4 bg-gradient-to-tr from-[#3C0018] via-[#B80042] to-[#FF0062] text-white">
                    <svg
                      viewBox="0 0 320 32"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 -top-4 w-full h-5 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M0 14 Q 112 0 320 24 L 320 32 L 0 32 Z" fill="#C80046" />
                    </svg>
                    <div
                      className="relative z-10 text-xs sm:text-[13.5px] font-black leading-snug tracking-tight"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      In-Bus Digital Advertising Campaign Report
                    </div>
                    <div className="relative z-10 text-[9.5px] text-white/90 font-semibold mt-1">
                      Proof of Play (POP)
                    </div>
                    <span className="relative z-10 block w-7 h-[3px] rounded-full bg-white/85 mt-2" />
                  </div>
                </div>

                {/* Sheet 2 (Middle Overlapping White "Campaign Delivery" & "On-Bus Evidence" Sheet) */}
                <div className="relative w-full md:w-[34%] z-20 md:-ml-4 rounded-2xl bg-white text-slate-950 border border-slate-200 shadow-lg p-3.5 md:pl-7 pb-5 flex flex-col justify-between min-h-[322px] sm:min-h-[344px] lg:-skew-y-[1.6deg] overflow-hidden">
                  <div className="space-y-2.5">
                    <div
                      className="text-xs sm:text-[13px] font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      Campaign Delivery
                    </div>

                    <div className="space-y-2">
                      {DELIVERY_ITEMS.map((item) => (
                        <div key={item.label} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div className="leading-tight min-w-0">
                            <div className="text-[9px] font-semibold text-slate-500">
                              {item.label}
                            </div>
                            <div className="text-[10.5px] font-black text-slate-950">
                              {item.value}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Side-by-Side 2x1 On-Bus Evidence Snapshots */}
                  <div className="pt-2.5 space-y-1.5">
                    <div
                      className="text-[10.5px] font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      On-Bus Evidence
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {EVIDENCE_THUMBNAILS.map((thumb) => (
                        <div
                          key={thumb.src}
                          className="relative aspect-[4/3] rounded-md overflow-hidden bg-slate-900 border border-slate-200"
                        >
                          <Image
                            src={thumb.src}
                            alt={thumb.alt}
                            fill
                            loading="lazy"
                            fetchPriority="low"
                            decoding="async"
                            quality={85}
                            sizes="150px"
                            className="object-cover object-center"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-r from-[#FF0055] via-[#C80046] to-[#FF337A]"
                    aria-hidden="true"
                  />
                </div>

                {/* Sheet 3 (Right Overlapping White "Illustrative Sample Report" / "Campaign Results") */}
                <div className="relative w-full md:w-[32%] z-10 md:-ml-2 rounded-2xl bg-white text-slate-950 border border-slate-200 shadow-lg p-3.5 md:pl-5 pb-5 flex flex-col justify-between min-h-[296px] sm:min-h-[314px] lg:-skew-y-[1.6deg] overflow-hidden">
                  <div className="space-y-2.5">
                    <div className="flex justify-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#FF0055] to-[#D6004B] text-white text-[8.5px] font-bold tracking-wide shadow-sm">
                        Illustrative Sample Report
                      </span>
                    </div>

                    <div
                      className="text-xs sm:text-[13px] font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      Campaign Results
                    </div>

                    <div className="space-y-2">
                      {SUMMARY_METRICS.map(({ label, value }) => (
                        <div key={label} className="flex items-start gap-2">
                          <span className="w-6 h-6 rounded-md bg-[#FFF0F5] border border-[#E60050]/20 flex items-center justify-center text-[#E60050] shrink-0 mt-0.5">
                            <Users className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0 leading-tight">
                            <div className="text-[9px] text-slate-500 font-semibold">{label}</div>
                            <div className="text-[12px] font-black text-slate-950">{value}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-xl bg-[#FFF1F6] border border-[#FF0055]/15 p-2.5 space-y-1.5 text-[9px] font-semibold text-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#E60050] shrink-0 stroke-[2.6]" />
                      <span>Campaign delivered as scheduled</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#E60050] shrink-0 stroke-[2.6]" />
                      <span>Regular spot checks completed</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#E60050] shrink-0 stroke-[2.6]" />
                      <span>No delivery issues reported</span>
                    </div>
                  </div>

                  <div
                    className="absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-r from-[#FF0055] via-[#B80042] to-[#FF337A]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── 3. WHITE FULL-WIDTH CTA BANNER ("Your Brand. Our Network.") ─── */}
        <div className="rounded-2xl lg:rounded-full bg-white text-slate-950 px-5 sm:px-8 py-4 sm:py-3.5 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FFF0F5] border border-[#E60050]/20 flex items-center justify-center text-[#E60050] shrink-0">
              <BusFront className="w-6 h-6 stroke-[2]" />
            </div>
            <div
              className="text-lg sm:text-xl font-black tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span className="text-slate-950 block sm:inline">Your Brand. </span>
              <span className="text-[#FF0055] block sm:inline">Our Network.</span>
            </div>
          </div>

          <div className="w-full lg:w-auto grid grid-cols-3 divide-x divide-slate-200 items-center text-center">
            <div className="px-1.5 min-[375px]:px-3 sm:px-5 flex flex-col items-center gap-1">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF0055]" />
              <span className="text-[9px] min-[375px]:text-[10px] sm:text-xs font-extrabold text-slate-900 leading-tight">
                High
                <br />
                Daily Reach
              </span>
            </div>
            <div className="px-1.5 min-[375px]:px-3 sm:px-5 flex flex-col items-center gap-1">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF0055]" />
              <span className="text-[9px] min-[375px]:text-[10px] sm:text-xs font-extrabold text-slate-900 leading-tight">
                Key
                <br />
                City Routes
              </span>
            </div>
            <div className="px-1.5 min-[375px]:px-3 sm:px-5 flex flex-col items-center gap-1">
              <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF0055]" />
              <span className="text-[9px] min-[375px]:text-[10px] sm:text-xs font-extrabold text-slate-900 leading-tight">
                Flexible
                <br />
                Campaigns
              </span>
            </div>
          </div>

          <a
            href="#get-on-board"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#FF0055] to-[#D6004B] hover:from-[#E60050] hover:to-[#B8003C] text-white font-extrabold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-[transform,background-color] duration-150 whitespace-nowrap shrink-0"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span>Plan Your Campaign</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
});

export default LandingHowItWorks;
