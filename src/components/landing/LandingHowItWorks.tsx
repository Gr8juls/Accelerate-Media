import React, { memo } from "react";
import Image from "next/image";
import {
  FilePenLine,
  BusFront,
  ImageIcon,
  MonitorPlay,
  BarChart3,
  Camera,
  CalendarCheck,
  Users,
  FileText,
  ChevronRight,
  ArrowRight,
  MapPin,
  Calendar,
  Check,
  CheckCircle2,
} from "lucide-react";
import { BrandMarkSvg } from "@/components/common/BrandLogo";

const PROCESS_STEPS = [
  {
    num: "1",
    icon: FilePenLine,
    title: "Submit Your Brief",
    desc: "Tell us your objectives, audience and campaign details.",
    featured: false,
  },
  {
    num: "2",
    icon: BusFront,
    title: "Plan Your Campaign",
    desc: "Choose your bus coverage (10, 25 or 50+), key routes and campaign duration.",
    featured: false,
  },
  {
    num: "3",
    icon: ImageIcon,
    title: "Prepare Your Creative",
    desc: "Share your artwork or video, and we'll format it for in-bus screens.",
    featured: false,
  },
  {
    num: "4",
    icon: MonitorPlay,
    title: "Go Live",
    desc: "Your campaign is uploaded across the bus network and starts as scheduled, reaching thousands of daily commuters.",
    featured: false,
  },
  {
    num: "5",
    icon: BarChart3,
    title: "Reporting & Results",
    desc: "Receive a Proof of Play (POP) Report with campaign evidence, impression insights and passenger data.",
    featured: true,
  },
];

const POP_HIGHLIGHTS = [
  { icon: Camera, text: "On-bus photo & video evidence" },
  { icon: CalendarCheck, text: "Campaign schedule and coverage" },
  { icon: BarChart3, text: "Impression insights* (e.g. estimated views)" },
  { icon: Users, text: "Passenger data* (e.g. reach and audience profile)" },
  { icon: FileText, text: "Final campaign summary and key results" },
];

const SCHEDULE_ROWS = [
  { slot: "06:00–09:00", plays: "2 plays" },
  { slot: "09:00–12:00", plays: "2 plays" },
  { slot: "12:00–15:00", plays: "2 plays" },
  { slot: "15:00–18:00", plays: "2 plays" },
  { slot: "18:00–22:00", plays: "2 plays" },
];

const SUMMARY_METRICS = [
  { icon: Users, label: "Estimated Impressions*", value: "500,000+" },
  { icon: Users, label: "Daily Passenger Reach*", value: "~500,000" },
  { icon: MapPin, label: "Campaign Coverage", value: "25 Buses | Kigali Routes" },
  { icon: Calendar, label: "Campaign Period", value: "01 Oct – 31 Oct 2026" },
];

function SheetBrand({ theme }: { theme: "dark" | "light" }) {
  return (
    <div className="inline-flex items-center gap-1.5 select-none">
      <BrandMarkSvg className="h-3.5 sm:h-4 w-auto" />
      <div className="flex flex-col leading-none">
        <span
          className={`text-[8.5px] sm:text-[10px] font-bold tracking-tight ${
            theme === "dark" ? "text-white" : "text-slate-950"
          }`}
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          Accelerate
        </span>
        <span
          className="text-[4px] sm:text-[4.5px] font-bold uppercase tracking-[0.34em] text-[#FF0055] mt-[1px]"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          MEDIA
        </span>
      </div>
    </div>
  );
}

const LandingHowItWorks = memo(function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-white text-slate-950 border-b border-slate-200/80 overflow-x-clip scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      {/* ─── TOP DARK HERO BAND ─── */}
      <div className="relative bg-[#060508] text-white pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-[520px] h-[360px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(230,0,80,0.3) 0%, rgba(160,0,65,0.1) 48%, transparent 72%)",
          }}
        />
        <svg
          viewBox="0 0 1200 220"
          fill="none"
          preserveAspectRatio="none"
          className="absolute top-0 right-0 w-[75%] h-full pointer-events-none opacity-65"
          aria-hidden="true"
        >
          <path
            d="M 540 0 C 760 40, 960 110, 1200 72"
            stroke="#FF0055"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />
          <path
            d="M 650 0 C 860 55, 1020 140, 1200 120"
            stroke="#E60050"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
        </svg>

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-3.5 sm:space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#FF0055]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              HOW IT WORKS
            </span>
            <span className="w-20 sm:w-28 h-[2px] rounded-full bg-[#FF0055]" />
          </div>

          <h2
            className="text-[clamp(1.75rem,4.8vw,3.35rem)] font-black tracking-tight leading-[1.05]"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span className="text-white">From Brief to </span>
            <span className="text-[#FF0055]">Broadcast</span>
          </h2>

          <div className="flex items-stretch gap-3 max-w-2xl pt-0.5">
            <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              A simple, end-to-end process to get your brand on Rwanda&apos;s first
              in-bus digital advertising network.
            </p>
          </div>
        </div>
      </div>

      {/* ─── MAIN LIGHT BODY ─── */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-12 sm:pb-16 relative z-20">
        {/* ─── 1. 5-STEP PROCESS STRIP ─── */}
        <div className="-mt-11 sm:-mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-4 items-stretch mb-8 sm:mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isFeatured = step.featured;
            return (
              <div key={step.num} className="relative flex items-stretch">
                <div
                  className={`group relative w-full rounded-2xl p-5 pt-7 flex flex-col items-start text-left transition-[transform,border-color] duration-200 hover:-translate-y-1 ${
                    isFeatured
                      ? "bg-gradient-to-br from-[#B8003C] via-[#8F002F] to-[#3B0015] border border-[#FF3377]/50 text-white shadow-[0_14px_28px_-8px_rgba(230,0,80,0.4)]"
                      : "bg-gradient-to-b from-[#FFF9FB] to-white border border-[#F3D7E2] hover:border-[#E60050]/50 text-slate-950 shadow-[0_10px_22px_-8px_rgba(15,23,42,0.1)]"
                  }`}
                >
                  <span
                    className="absolute top-0 left-0 px-2.5 py-1 rounded-tl-2xl rounded-br-xl text-xs font-black tracking-tight bg-[#E60050] text-white"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {step.num}
                  </span>

                  <div className="w-full flex justify-center mt-1 mb-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                        isFeatured
                          ? "bg-white/12 text-white border border-white/20"
                          : "bg-[#FFF0F5] text-[#E60050] border border-[#E60050]/20"
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                  </div>

                  <h3
                    className={`text-sm sm:text-[15px] font-black tracking-tight mb-1.5 leading-snug ${
                      isFeatured ? "text-white" : "text-slate-950"
                    }`}
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isFeatured ? "text-white/90" : "text-slate-600"
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <ChevronRight
                    className="hidden lg:block absolute -right-3 xl:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-4 h-4 text-[#E60050] pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* ─── 2. DARK PROOF OF PLAY (POP) REPORTING SHOWCASE (Razor-Sharp Fanned 3D Cards) ─── */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-[#070609] text-white border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_18px_36px_-12px_rgba(15,23,42,0.35)] overflow-hidden">
          <div
            className="absolute inset-y-0 right-0 w-[68%] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 65% 50%, rgba(230,0,80,0.34) 0%, rgba(120,0,48,0.12) 48%, transparent 74%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center relative z-10">
            {/* Left Copy & 5 Bullet Highlights */}
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-3">
                <h3
                  className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  Proof of Play
                  <br />
                  (POP) Reporting
                </h3>
                <div className="w-14 h-[4px] rounded-full bg-[#FF0055]" />
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                  Transparent, credible and campaign-focused reporting that shows your
                  campaign was delivered and the audience it reached.
                </p>
              </div>

              <ul className="space-y-2.5">
                {POP_HIGHLIGHTS.map(({ icon: ItemIcon, text }) => (
                  <li key={text} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#18070E] border border-[#FF0055]/60 flex items-center justify-center text-white shrink-0">
                      <ItemIcon className="w-4 h-4 text-[#FF2E79]" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium text-slate-200">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Crisp Vector/HTML 3-Sheet Tilted Overlapping Fanned Report Deck */}
            <div className="lg:col-span-8 flex items-center justify-center lg:justify-end">
              <div
                className="w-full max-w-[820px] grid grid-cols-1 md:flex md:items-center md:justify-end gap-4 md:gap-0 py-2"
                style={{ perspective: "1200px" }}
              >
                {/* Sheet 1 (Front Tall Cover Card — Tilted + Curved Pink Wave Artwork) */}
                <div
                  className="relative w-full md:w-[39%] z-30 rounded-2xl bg-[#0B060D] border border-white/30 overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[340px] sm:min-h-[370px] md:[transform:rotateY(-10deg)_rotateX(2deg)_skewY(-1.8deg)]"
                >
                  {/* Top Crimson Wave Backdrop */}
                  <div
                    className="relative px-4 pt-4 pb-6 overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 80% 0%, rgba(255,0,90,0.55) 0%, rgba(88,4,36,0.45) 55%, #0B060D 100%)",
                    }}
                  >
                    <SheetBrand theme="dark" />
                    <svg
                      viewBox="0 0 320 40"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 bottom-0 w-full h-5 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M0 32 Q 160 -8 320 28 L 320 40 L 0 40 Z" fill="#0B060D" />
                      <path
                        d="M0 30 Q 160 -8 320 26"
                        stroke="#FF0055"
                        strokeWidth="3"
                        fill="none"
                      />
                    </svg>
                  </div>

                  {/* Crisp High-Res Bus Screen Photo + Pink Viewfinder "Advertise Here" */}
                  <div className="relative mx-2.5 my-1 rounded-xl overflow-hidden border border-white/20 aspect-[4/3] bg-slate-900">
                    <Image
                      src="/images/visualizer/bus-interior-your-brand-clean.jpg"
                      alt="In-bus Proof of Play screen verification snapshot"
                      fill
                      loading="lazy"
                      decoding="async"
                      quality={82}
                      sizes="340px"
                      className="object-cover object-center"
                    />
                    <div
                      className="absolute left-[31.8%] right-[32.8%] top-[5.2%] bottom-[69.2%] bg-gradient-to-br from-[#FF0066] via-[#D1004B] to-[#6E002B] flex items-center justify-center p-1"
                      aria-hidden="true"
                    >
                      <div className="relative w-full h-full flex items-center justify-center">
                        <span className="absolute top-0.5 left-0.5 w-2 h-2 border-t-2 border-l-2 border-white/90" />
                        <span className="absolute top-0.5 right-0.5 w-2 h-2 border-t-2 border-r-2 border-white/90" />
                        <span className="absolute bottom-0.5 left-0.5 w-2 h-2 border-b-2 border-l-2 border-white/90" />
                        <span className="absolute bottom-0.5 right-0.5 w-2 h-2 border-b-2 border-r-2 border-white/90" />
                        <span className="text-[8px] sm:text-[9px] font-extrabold text-white leading-[1.08] text-center">
                          Advertise
                          <br />
                          Here
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Swooping Crimson Report Title Block */}
                  <div className="relative px-4 pt-5 pb-4 mt-1 bg-gradient-to-tr from-[#3C0018] via-[#B80042] to-[#FF0062] text-white">
                    <svg
                      viewBox="0 0 320 34"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 -top-4 w-full h-5 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M0 16 Q 115 0 320 26 L 320 34 L 0 34 Z" fill="#C80046" />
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

                {/* Sheet 2 (Middle Overlapping White Schedule & Evidence Sheet) */}
                <div
                  className="relative w-full md:w-[34%] z-20 md:-ml-4 rounded-2xl bg-white text-slate-950 border border-slate-200 shadow-[0_14px_30px_rgba(0,0,0,0.65)] p-3.5 pb-5 flex flex-col justify-between min-h-[325px] sm:min-h-[348px] md:[transform:rotateY(-10deg)_rotateX(2deg)_skewY(-1.8deg)_scale(0.95)] overflow-hidden"
                >
                  <div className="space-y-2">
                    <SheetBrand theme="light" />
                    <div
                      className="text-[11px] sm:text-xs font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      Placement Schedule
                    </div>

                    <div className="rounded-lg overflow-hidden border border-slate-200 text-[8.5px]">
                      <div className="grid grid-cols-[1.2fr_0.75fr_1fr] bg-[#E60050] text-white font-bold px-2 py-1">
                        <span>Time Slot</span>
                        <span>Freq.</span>
                        <span>Status</span>
                      </div>
                      <div className="divide-y divide-slate-100 bg-white">
                        {SCHEDULE_ROWS.map((row) => (
                          <div
                            key={row.slot}
                            className="grid grid-cols-[1.2fr_0.75fr_1fr] items-center px-2 py-[3px] text-slate-800"
                          >
                            <span className="font-semibold tabular-nums">{row.slot}</span>
                            <span>{row.plays}</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                              Delivered
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Crisp 2x2 On-Bus Evidence Snapshots */}
                  <div className="pt-2 space-y-1.5">
                    <div
                      className="text-[10px] font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      On-Bus Evidence
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[1, 2, 3, 4].map((slot) => (
                        <div
                          key={slot}
                          className="relative aspect-[4/3] rounded-md overflow-hidden bg-slate-900 border border-slate-200"
                        >
                          <Image
                            src="/images/visualizer/bus-interior-your-brand-clean.jpg"
                            alt={`On-bus campaign check ${slot}`}
                            fill
                            loading="lazy"
                            decoding="async"
                            quality={75}
                            sizes="120px"
                            className="object-cover object-center"
                          />
                          <div className="absolute left-[31.8%] right-[32.8%] top-[5.2%] bottom-[69.2%] bg-gradient-to-br from-[#FF0066] to-[#B0003A] flex items-center justify-center">
                            <span className="text-[4.5px] font-extrabold text-white leading-none text-center">
                              Advertise
                              <br />
                              Here
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Pink Accent Swoosh */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-r from-[#FF0055] via-[#C80046] to-[#FF337A]"
                    aria-hidden="true"
                  />
                </div>

                {/* Sheet 3 (Right Overlapping White Campaign Summary Sheet) */}
                <div
                  className="relative w-full md:w-[32%] z-10 md:-ml-4 rounded-2xl bg-white text-slate-950 border border-slate-200 shadow-[0_14px_28px_rgba(0,0,0,0.5)] p-3.5 pb-5 flex flex-col justify-between min-h-[310px] sm:min-h-[330px] md:[transform:rotateY(-10deg)_rotateX(2deg)_skewY(-1.8deg)_scale(0.9)] overflow-hidden"
                >
                  <div className="space-y-2">
                    <SheetBrand theme="light" />
                    <div
                      className="text-[11px] sm:text-xs font-black text-slate-950"
                      style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                    >
                      Campaign Summary
                    </div>

                    <div className="space-y-1.5">
                      {SUMMARY_METRICS.map(({ icon: MetricIcon, label, value }) => (
                        <div key={label} className="flex items-start gap-2">
                          <span className="w-6 h-6 rounded-md bg-[#FFF0F5] border border-[#E60050]/20 flex items-center justify-center text-[#E60050] shrink-0 mt-0.5">
                            <MetricIcon className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0 leading-tight">
                            <div className="text-[8.5px] text-slate-500 font-medium">{label}</div>
                            <div className="text-[10.5px] font-black text-slate-950">{value}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-xl bg-[#FFF1F6] border border-[#FF0055]/15 p-2.5 space-y-1 text-[8.5px] font-semibold text-slate-800">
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

        {/* ─── 3. BOTTOM CTA STRIP ─── */}
        <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#FFF0F5] border border-[#E60050]/20 flex items-center justify-center text-[#E60050] shrink-0">
              <BusFront className="w-7 h-7 stroke-[1.9]" />
            </div>
            <h3
              className="text-lg sm:text-xl font-black text-slate-950 tracking-tight leading-snug"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              Ready to Advertise on Kigali&apos;s In-Bus Network?
            </h3>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <a
              href="#get-on-board"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E60050] to-[#D10046] hover:from-[#CC0046] hover:to-[#B8003C] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_20px_-6px_rgba(230,0,80,0.45)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              <span>PLAN YOUR CAMPAIGN</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-slate-500 italic sm:text-right">
          *Impressions and passenger data are estimates based on average bus passenger volumes and
          campaign coverage.
        </p>
      </div>
    </section>
  );
});

export default LandingHowItWorks;
