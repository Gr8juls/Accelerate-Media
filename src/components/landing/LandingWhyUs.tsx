"use client";

import React from "react";
import { Clock, Users, RotateCcw, ShieldCheck } from "lucide-react";

const REASONS = [
  {
    icon: Users,
    title: "Captive audience",
    desc: "Passengers are seated and stationary for the entire journey. No screens to compete with, no scroll to escape.",
  },
  {
    icon: Clock,
    title: "Extended dwell time",
    desc: "45 to 120 minutes of uninterrupted exposure — compared to 1.2 seconds on social media.",
  },
  {
    icon: RotateCcw,
    title: "Repeated exposure",
    desc: "Daily commuters encounter your brand message twice per day, building natural frequency and recall.",
  },
  {
    icon: ShieldCheck,
    title: "Zero skip rate",
    desc: "No ad blockers. No skip button. No algorithm. Just your brand on screen for the full journey.",
  },
];

export default function LandingWhyUs() {
  return (
    <section id="why-in-bus" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FF004F]/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left: Bus interior visual */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[3/4] shadow-2xl shadow-black/60 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-bus-screen-v2.jpg"
                alt="In-bus digital advertising screen — Kigali commuters"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/70 to-transparent pointer-events-none" />

              {/* Overlay stat */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 space-y-1">
                <div className="text-[10px] font-mono font-bold text-[#FF004F] uppercase tracking-widest">Dwell Time</div>
                <div className="text-4xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  45–120<span className="text-2xl text-slate-400"> min</span>
                </div>
                <div className="text-xs text-slate-400">Per intercity journey</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start space-y-10">
            <div className="space-y-5">
              <span
                className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Why In-Bus
              </span>
              <h2
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[0.92]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                A unique &amp;<br />
                <span className="text-[#FF004F]">captive audience.</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-lg">
                Unlike any other medium, in-bus advertising puts your brand in front of a 
                physically captive audience — with nowhere else to look.
              </p>
            </div>

            {/* 4 reason cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {REASONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#FF004F]/35 transition-all duration-300 hover:-translate-y-0.5 flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className="text-sm font-black text-white mb-1.5"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
