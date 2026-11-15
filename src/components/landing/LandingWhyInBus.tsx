import React from "react";
import { Users, TrendingUp, QrCode, BarChart3 } from "lucide-react";

// 4 Pillar Features matching client reference image 2 exactly
const CORE_FEATURES = [
  {
    icon: Users,
    label: "REACH COMMUTERS",
    desc: "Connect with a large, diverse audience across Kigali.",
  },
  {
    icon: TrendingUp,
    label: "HIGH VISIBILITY",
    desc: "Put your brand in front of people during their daily journeys.",
  },
  {
    icon: QrCode,
    label: "DRIVE ENGAGEMENT",
    desc: "Use QR codes, offers and promotions to take action.",
  },
  {
    icon: BarChart3,
    label: "MEASURABLE RESULTS",
    desc: "Track scans, sign-ups and campaign performance with clear reporting.",
  },
];

export default function LandingWhyInBus() {
  return (
    <section
      id="why-in-bus"
      className="relative bg-white text-slate-950 py-20 sm:py-24 border-b border-slate-200/80 overflow-hidden"
    >
      {/* Subtle atmospheric radial glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,0,85,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-4 min-w-0 space-y-4 pr-2">
            <div className="w-12 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_12px_rgba(255,0,85,0.35)]" />
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.1rem] xl:text-[2.6rem] 2xl:text-[3.1rem] font-black text-slate-950 leading-[1.05] tracking-tight uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Why<br />
              <span className="text-[#FF0055]">In-Bus</span><br />
              Advertising?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium max-w-md">
              A high-impact way to build brand awareness, drive engagement and deliver
              measurable results.
            </p>
          </div>

          {/* Right Column: 4 Pillar Feature Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CORE_FEATURES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex flex-col items-start sm:items-center text-left sm:text-center p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.07)] hover:border-[#FF0055]/45 hover:shadow-[0_18px_38px_-8px_rgba(255,0,85,0.14)] hover:-translate-y-1 transition-all duration-200 ease-in-out group"
              >
                {/* Circular Pink Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-[#FF0055]/10 border border-[#FF0055]/20 shadow-sm flex items-center justify-center mb-4 group-hover:scale-105 group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_8px_20px_-4px_rgba(255,0,85,0.45)] transition-all duration-200 ease-in-out">
                  <Icon className="w-6 h-6 text-[#FF0055] group-hover:text-white transition-colors duration-200" />
                </div>

                <h3
                  className="text-xs sm:text-sm font-black text-slate-950 uppercase tracking-wider mb-2 group-hover:text-[#FF0055] transition-colors duration-200"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {label}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
