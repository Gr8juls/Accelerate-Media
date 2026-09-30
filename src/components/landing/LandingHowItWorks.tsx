"use client";

import React from "react";
import { MessageSquare, Target, Palette, Send, FileCheck } from "lucide-react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Enquiry",
    desc: "Share your brand goals, target commuters, key routes, and desired campaign timeline.",
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "Objectives & Targeting",
    desc: "We analyze ridership patterns and match your brand to the highest-impact transit corridors.",
    icon: Target,
  },
  {
    num: "03",
    title: "Creative & Approval",
    desc: "We review and optimize your motion graphics and video for crisp 1080p in-bus display screens.",
    icon: Palette,
  },
  {
    num: "04",
    title: "Deployment",
    desc: "Your campaign launches fleet-wide, broadcasting your message continuously to daily passengers.",
    icon: Send,
  },
  {
    num: "05",
    title: "Campaign Report",
    desc: "Receive comprehensive broadcast logs, verified impression counts, and performance metrics.",
    icon: FileCheck,
  },
];

export default function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            FROM STRATEGY TO SCREEN
          </span>

          <h2
            className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            A simple process.
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            From initial strategy to screen deployment across Kigali, we ensure your message 
            reaches the right passengers with speed and technical precision.
          </p>

          <div className="w-12 h-1 bg-[#FF004F] rounded-full mx-auto mt-2" />
        </div>

        {/* 5-Step Connected Timeline */}
        <div className="relative">
          {/* Desktop Connecting Horizontal Line */}
          <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-0.5 bg-slate-200 -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="flex flex-col items-center text-center group bg-white lg:bg-transparent p-6 lg:p-2 rounded-2xl border border-slate-100 lg:border-none shadow-sm lg:shadow-none"
                >
                  {/* Step Number Circle */}
                  <div className="relative mb-6">
                    <div className="w-[88px] h-[88px] rounded-full bg-white border-2 border-slate-200 group-hover:border-[#FF004F] flex flex-col items-center justify-center transition-all duration-300 shadow-md group-hover:shadow-lg group-hover:scale-105">
                      <div className="text-[11px] font-mono font-bold text-[#FF004F] uppercase tracking-wider mb-0.5">
                        {step.num}
                      </div>
                      <Icon className="w-5 h-5 text-slate-700 group-hover:text-[#FF004F] transition-colors" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg font-black text-slate-950 mb-2 group-hover:text-[#FF004F] transition-colors"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
