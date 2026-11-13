import React from "react";
import { FileText, MonitorPlay, BarChart3, ChevronRight } from "lucide-react";

const STEPS = [
  {
    num: "1",
    icon: FileText,
    title: "Tell Us Your Objectives",
    desc: "Share your audience, locations and campaign goals.",
  },
  {
    num: "2",
    icon: MonitorPlay,
    title: "Build Your Campaign",
    desc: "We'll recommend the right coverage and format.",
  },
  {
    num: "3",
    icon: BarChart3,
    title: "Launch & Measure",
    desc: "Your campaign goes live with clear performance insights (e.g. QR scans, redemptions, enquiries).",
  },
];

export default function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 sm:py-26 bg-gradient-to-b from-white via-slate-50/60 to-white text-slate-900 border-b border-slate-200/60 overflow-hidden"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[320px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,0,85,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">

        {/* Section Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_12px_rgba(255,0,85,0.45)]" />
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            How It Works
          </h2>
        </div>

        {/* 3 Step Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative items-stretch">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group relative flex flex-col sm:flex-row items-start gap-4 p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-sm border border-slate-200/75 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.05),0_2px_6px_-1px_rgba(15,23,42,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(255,0,85,0.12),0_4px_12px_-2px_rgba(15,23,42,0.05)] hover:border-[#FF0055]/35 hover:-translate-y-1 transition-all duration-200 ease-in-out"
              >
                {/* Circular Icon with Number Badge */}
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF0055]/12 to-[#FF0055]/5 border border-[#FF0055]/15 shadow-sm flex items-center justify-center text-[#FF0055] group-hover:bg-[#FF0055] group-hover:text-white group-hover:shadow-[0_8px_20px_-4px_rgba(255,0,85,0.4)] transition-all duration-200 ease-in-out">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div
                    className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[#FF0055] border-2 border-white text-white text-xs font-black flex items-center justify-center shadow-md shadow-[#FF0055]/40"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-1.5 flex-grow">
                  <h3
                    className="text-base sm:text-lg font-black text-slate-950 tracking-tight group-hover:text-[#FF0055] transition-colors duration-200"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>

                {/* Forward Chevron between steps on desktop */}
                {idx < 2 && (
                  <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200/80 items-center justify-center text-[#FF0055] shadow-md group-hover:border-[#FF0055]/40 group-hover:scale-110 transition-all duration-200 ease-in-out">
                    <ChevronRight className="w-4 h-4 stroke-[3]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
