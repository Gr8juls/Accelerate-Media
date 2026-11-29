import React, { memo } from "react";
import {
  Mail,
  MapPin,
  BusFront,
  Users,
  CalendarDays,
  FileText,
  MonitorPlay,
  CalendarCheck,
  Headphones,
  MessageCircle,
} from "lucide-react";
import GetOnBoardForm from "./GetOnBoardForm";

const HEADER_STATS = [
  { icon: BusFront, top: "200+", bottom: "Buses" },
  { icon: Users, top: "300,000+", bottom: "Daily Reach" },
  { icon: MapPin, top: "Across", bottom: "Kigali" },
  { icon: CalendarDays, top: "7 Days", bottom: "Per Week" },
];

const NEXT_STEPS = [
  {
    num: "1",
    icon: FileText,
    title: "We review your enquiry",
    desc: "Within 24 hours.",
  },
  {
    num: "2",
    icon: MonitorPlay,
    title: "You receive a tailored proposal",
    desc: "With recommended bus coverage, duration and pricing.",
  },
  {
    num: "3",
    icon: CalendarCheck,
    title: "Let’s plan your campaign",
    desc: "Confirm details, creatives and go live across our in-bus network.",
  },
];

const LandingGetOnBoard = memo(function LandingGetOnBoard() {
  return (
    <section
      id="get-on-board"
      className="relative py-12 sm:py-16 lg:py-20 bg-[#060308] text-white overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 44% 48% at 76% 24%, rgba(255,0,90,0.18) 0%, rgba(160,0,60,0.06) 54%, transparent 76%)",
      }}
    >
      {/* Clean bottom horizon accent strictly below cards */}
      <svg
        viewBox="0 0 1440 36"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-7 sm:h-9 pointer-events-none opacity-75"
        aria-hidden="true"
      >
        <path
          d="M 0 26 C 460 6, 980 34, 1440 10"
          stroke="#FF0055"
          strokeWidth="2"
          strokeOpacity="0.55"
        />
      </svg>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-8 sm:space-y-10">
        {/* ─── UPPER HEADER SPLIT: Title + 4 Divided KPIs ─── */}
        <div
          id="inquiry-form-container"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FF0055] font-heading">
                GET ON BOARD
              </span>
              <span className="w-24 sm:w-32 h-[2.5px] rounded-full bg-[#FF0055]" />
            </div>

            <h2 className="text-[clamp(1.85rem,4.6vw,3.35rem)] font-black tracking-tight leading-[1.06] font-heading">
              <span className="text-white">Let&apos;s Put Your Brand </span>
              <span className="text-[#FF0055]">in Motion.</span>
            </h2>

            <div className="flex items-stretch gap-3 max-w-2xl pt-0.5">
              <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal">
                Tell us about your campaign and our team will help you find the right advertising
                solution across Kigali&apos;s in-bus network.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 min-[460px]:grid-cols-4 min-[460px]:divide-x divide-white/25 gap-y-3 py-1">
              {HEADER_STATS.map(({ icon: StatIcon, top, bottom }) => (
                <div
                  key={top}
                  className="flex flex-col items-center justify-center text-center px-2.5 py-1"
                >
                  <StatIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF0055] mb-1.5" strokeWidth={1.9} />
                  <span className="text-sm sm:text-base font-black text-white leading-none tabular-nums font-heading">
                    {top}
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] font-medium text-slate-300 mt-1">
                    {bottom}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── MAIN SPLIT: Interactive Campaign Form + 3 Dark Info Cards ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <GetOnBoardForm />

          {/* RIGHT SIDEBAR (4 cols): 3 Dark Stacked Cards (0 KB JS) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {/* Card 1: What Happens Next? */}
            <div className="rounded-2xl bg-[#0D080F] border border-[#FF0055]/35 p-5 shadow-md space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white font-heading">
                What Happens Next?
              </h3>

              <div className="relative space-y-4">
                <div
                  className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-[#FF0055]/60 pointer-events-none"
                  aria-hidden="true"
                />
                {NEXT_STEPS.map(({ num, icon: StepIcon, title, desc }) => (
                  <div key={num} className="relative z-10 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FF0055] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {num}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#1A0812] border border-[#FF0055]/45 flex items-center justify-center text-[#FF2E79] shrink-0">
                      <StepIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                        {title}
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Prefer to Speak With Us? */}
            <div className="rounded-2xl bg-[#0D080F] border border-white/20 p-5 shadow-md space-y-3.5">
              <div className="flex items-center justify-center gap-2.5">
                <Headphones className="w-5 h-5 text-[#FF0055]" />
                <h3 className="text-sm sm:text-base font-black text-white font-heading">
                  Prefer to Speak With Us?
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%20Rwanda%2C%20I%20would%20like%20to%20discuss%20advertising%20across%20Kigali%20buses."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1DB954] text-slate-950 font-bold text-xs shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="mailto:hello@acceleratemedia.rw"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#14070D] hover:bg-[#220916] border border-[#FF0055]/60 text-white font-bold text-xs transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF0055]" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Card 3: Follow Our Journey */}
            <div className="rounded-2xl bg-[#0D080F] border border-white/20 p-5 shadow-md flex items-center justify-between gap-4">
              <div className="flex items-stretch gap-2.5 min-w-0">
                <span className="w-1 shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white leading-tight font-heading">
                    Follow Our Journey
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-snug mt-1">
                    Follow us for campaign launches, network updates and what&apos;s next.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="https://instagram.com/acceleratemedia.rw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Accelerate Media Instagram"
                  className="w-10 h-10 rounded-xl bg-[#14070E] border border-[#FF0055]/65 hover:bg-[#FF0055] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/accelerate-media-rwanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Accelerate Media LinkedIn"
                  className="w-10 h-10 rounded-xl bg-[#14070E] border border-[#FF0055]/65 hover:bg-[#FF0055] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default LandingGetOnBoard;
