import {
  CheckCircle2,
  XCircle,
  Briefcase,
  GraduationCap,
  ShoppingBag,
  Building,
} from "lucide-react";

const AUDIENCE_SEGMENTS = [
  {
    title: "Young Professionals",
    share: "38%",
    desc: "Salaried workforce commuting daily between residential zones and Kigali's financial and business centers.",
    icon: Briefcase,
    color: "text-[#FF0055]",
    bg: "bg-[#FF0055]/10",
    border: "border-[#FF0055]/30",
  },
  {
    title: "University & College Students",
    share: "26%",
    desc: "Tech-savvy youth commuting to campus hubs in Remera, Kicukiro, and Gikondo — prime for digital services.",
    icon: GraduationCap,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
  },
  {
    title: "Everyday Consumers & Shoppers",
    share: "24%",
    desc: "Active households heading to Kimironko, Nyarugenge, and commercial retail malls ready for purchase decisions.",
    icon: ShoppingBag,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    title: "Entrepreneurs & Business Owners",
    share: "12%",
    desc: "SME operators and business travelers moving between commercial corridors and regional transport terminals.",
    icon: Building,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
];

export default function LandingAudience() {
  return (
    <section id="our-audience" className="relative bg-white text-slate-900 overflow-hidden">
      
      {/* ── Top Wave Entrance: Dark to Crisp White ── */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mt-px bg-[#060913]">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35 L1440,70 L0,70 Z"
            fill="#FFFFFF"
          />
          <path
            d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35"
            stroke="#FF0055"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_#FF0055]"
          />
        </svg>
      </div>

      {/* Subtle Ambient Radial Glow on White */}
      <div
        className="absolute top-1/4 right-1/4 pointer-events-none"
        style={{
          width: "550px",
          height: "550px",
          background: "radial-gradient(circle, rgba(255,0,85,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10 pb-20 sm:pb-28 space-y-20">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-black uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#FF0055]" />
            <span>Audience Demographics</span>
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-slate-950 uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Our <span className="text-[#FF0055]">Audience</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
            A captive, mobile-first audience commuting across Kigali every day. 
            Unlike fleeting billboards or skippable social ads, passengers are relaxed, 
            seated, and engaged throughout their journey.
          </p>
        </div>

        {/* ─── Demographic Stat Cards (Pure White Cards with Contrast Borders) ─ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCE_SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.title}
                className="p-8 rounded-[2rem] bg-white border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(255,0,85,0.12)] hover:border-[#FF0055]/50 transition-all duration-500 space-y-6 flex flex-col justify-between hover:-translate-y-1.5 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-13 h-13 rounded-2xl ${seg.bg} border ${seg.border} ${seg.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-950 group-hover:text-[#FF0055] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {seg.share}
                    </span>
                  </div>

                  <h3
                    className="text-lg font-black text-slate-900 uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {seg.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {seg.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-600 font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>High Purchase Receptivity</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── The Captive Advantage: Comparison Grid ─────────────────── */}
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-slate-50/90 border border-slate-200/90 space-y-10 shadow-xl shadow-slate-100">
          <div className="text-center space-y-2">
            <span className="text-[#FF0055] text-xs font-black uppercase tracking-widest">
              Performance Benchmark
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-slate-950 uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              The Captive Audience <span className="text-[#FF0055]">Advantage</span>
            </h3>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              How in-bus digital screens outperform traditional outdoor and digital marketing channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* In-Bus Digital (Winner) */}
            <div className="p-8 rounded-[2rem] bg-white border-2 border-[#FF0055] space-y-5 relative shadow-[0_15px_40px_rgba(255,0,85,0.15)] group hover:-translate-y-1 transition-transform">
              <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-[#FF0055] text-[10px] font-black text-white uppercase tracking-wider shadow-lg shadow-[#FF0055]/30">
                Unmatched Attention
              </div>
              <div className="text-xl font-black text-slate-950 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                In-Bus Digital Screens
              </div>
              <ul className="space-y-3.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span><strong className="text-slate-950">45–90 mins</strong> average captive journey</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span><strong className="text-slate-950">0% Skip Rate:</strong> Non-skippable digital video</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span><strong className="text-slate-950">84% Recall:</strong> High repetition during commute</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span><strong className="text-slate-950">Direct Action:</strong> Instant QR code scanning</span>
                </li>
              </ul>
            </div>

            {/* Highway Billboards */}
            <div className="p-8 rounded-[2rem] bg-white border border-slate-200/90 space-y-5 shadow-sm">
              <div className="text-xl font-black text-slate-600 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Roadside Billboards
              </div>
              <ul className="space-y-3.5 text-xs text-slate-500 font-medium">
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong className="text-slate-700">2–3 seconds</strong> glance time at high speed</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Static images only — no video motion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>High production &amp; printing replacement costs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>No direct engagement or verified play logs</span>
                </li>
              </ul>
            </div>

            {/* Social Media Feed Ads */}
            <div className="p-8 rounded-[2rem] bg-white border border-slate-200/90 space-y-5 shadow-sm">
              <div className="text-xl font-black text-slate-600 uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Social Media Feed Ads
              </div>
              <ul className="space-y-3.5 text-xs text-slate-500 font-medium">
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong className="text-slate-700">1.2 seconds</strong> average feed scroll dwell time</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong className="text-slate-700">82% Swiped Away</strong> or blocked by ad-blockers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Rising CPM costs with fierce feed clutter</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Audio muted by default on 85% of devices</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>

      {/* ── Bottom Wave Exit: Crisp White back to Dark Section ── */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mb-px">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C360,45 720,50 1080,15 C1260,-5 1380,10 1440,20 L1440,70 L0,70 Z"
            fill="#080C16"
          />
          <path
            d="M0,0 C360,45 720,50 1080,15 C1260,-5 1380,10 1440,20"
            stroke="#FF0055"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_#FF0055]"
          />
        </svg>
      </div>

    </section>
  );
}
