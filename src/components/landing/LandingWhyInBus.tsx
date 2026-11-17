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
      className="relative bg-white text-slate-950 pt-7 sm:pt-12 pb-16 sm:pb-24 border-b border-slate-200/80 overflow-hidden"
    >
      {/* Subtle atmospheric radial glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,0,85,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-8 sm:space-y-12">
        {/* Top Heading Block matching reference visual */}
        <div className="max-w-3xl">
          <div
            className="text-xs sm:text-base font-extrabold text-[#E60050] uppercase tracking-wide mb-1.5 sm:mb-2.5"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            WHY IN-BUS?
          </div>
          <h2
            className="text-[19px] sm:text-3xl lg:text-4xl xl:text-[2.65rem] font-black text-slate-950 leading-[1.1] tracking-tight uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            A HIGH-IMPACT WAY TO
            <br />
            REACH RWANDA’S PEOPLE.
          </h2>
          <div className="w-12 sm:w-20 h-1 bg-[#E60050] mt-3 sm:mt-4" />
        </div>

        {/* 4 Pillar Feature Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {CORE_FEATURES.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center p-4 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.07)] hover:border-[#E60050]/45 hover:shadow-[0_18px_38px_-8px_rgba(230,0,80,0.14)] hover:-translate-y-1 transition-all duration-200 ease-in-out group"
            >
              {/* Circular Pink Icon Badge */}
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#E60050]/10 border border-[#E60050]/20 shadow-sm flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 group-hover:bg-[#E60050] group-hover:border-[#E60050] group-hover:shadow-[0_8px_20px_-4px_rgba(230,0,80,0.45)] transition-all duration-200 ease-in-out">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#E60050] group-hover:text-white transition-colors duration-200" />
              </div>

              <h3
                className="text-[11px] sm:text-sm font-black text-slate-950 uppercase tracking-wider mb-1.5 sm:mb-2 group-hover:text-[#E60050] transition-colors duration-200"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {label}
              </h3>

              <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed font-normal">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
