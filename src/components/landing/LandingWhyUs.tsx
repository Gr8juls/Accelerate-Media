"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Clock, RotateCcw, Zap, ArrowRight } from "lucide-react";

const BENEFITS = [
  {
    icon: Users,
    title: "Diverse audience",
    desc: "Reaching working professionals, university students, business owners, and shoppers across all key Kigali demographics.",
  },
  {
    icon: Clock,
    title: "Extended dwell time",
    desc: "Average transit journey of 20 to 45 minutes delivers unskippable, sustained attention with zero ad-blockers.",
  },
  {
    icon: RotateCcw,
    title: "Repeated exposure",
    desc: "Daily morning and evening commute routines generate natural multi-touch frequency and high message recall.",
  },
  {
    icon: Zap,
    title: "Drive action",
    desc: "Direct commuters to action with QR codes, shortcodes, website visits, app downloads, and physical store visits.",
  },
];

export default function LandingWhyUs() {
  return (
    <section id="why-in-bus" className="py-20 md:py-28 bg-[#050810] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FF004F]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Top 2-Column Split: Narrative & Angled Screen Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            <span
              className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              WHY IN-BUS ADVERTISING
            </span>

            <h2
              className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              A unique and <br className="hidden sm:inline" />
              captive audience.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Unlike highway billboards that rush past in seconds, digital in-bus advertising engages 
              passengers in an environment with high dwell times and zero screen competition.
            </p>

            {/* Red Accent Divider */}
            <div className="w-12 h-1 bg-[#FF004F] rounded-full" />

            <div className="pt-2">
              <Link
                href="#network"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FF004F] hover:bg-[#e00045] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#FF004F]/30 hover:scale-105 active:scale-95"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Our Network
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Image: Angled in-bus screen */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image
                src="/hero-bus-screen-v2.jpg"
                alt="Accelerate Media Digital In-Bus Advertising Screen in Kigali"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Subtle badge on image */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-slate-200">
                1080p Digital Displays • Prime Eyeline Placement
              </div>
            </div>
          </div>

        </div>

        {/* Bottom 4 Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-16 sm:pt-20 border-t border-white/10 mt-16 sm:mt-20">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#FF004F]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  className="text-lg font-black text-white mb-2"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
