"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

const ROUTES = [
  { from: "Airport",    to: "Kicukiro",    km: "City South" },
  { from: "Remera",     to: "City Centre",  km: "Gasabo" },
  { from: "Muhima",     to: "Nyabugogo",   km: "Nyarugenge" },
  { from: "City Centre",to: "Kimironko",   km: "KN1 / KN2" },
  { from: "Nyabugogo",  to: "Downtown",    km: "Main Hub" },
  { from: "Kimironko",  to: "Remera",      km: "East Loop" },
];

export default function LandingNetwork() {
  return (
    <section id="network" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#FF004F]/5 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">

          {/* Left: Map visual placeholder */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#080C16] aspect-[4/3] shadow-2xl shadow-black/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kigali-bus-fleet.jpg"
                alt="Accelerate Media Bus Fleet — Kigali, Rwanda"
                className="w-full h-full object-cover object-top opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/70 to-transparent pointer-events-none" />

              {/* Route count badge */}
              <div className="absolute bottom-6 left-6 px-5 py-3 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15">
                <div className="text-[10px] font-black text-[#FF004F] uppercase tracking-widest font-mono">Kigali Coverage</div>
                <div className="text-2xl font-black text-white mt-0.5" style={{ fontFamily: "Montserrat, sans-serif" }}>8 Corridors</div>
                <div className="text-xs text-slate-400 mt-0.5">Kigali Metro Network</div>
              </div>
            </div>
          </div>

          {/* Right: Narrative */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start space-y-8">
            <span
              className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Our Network
            </span>

            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[0.92]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Across<br />
              Kigali<br />
              <span className="text-[#FF004F]">and beyond.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-md">
              500+ contracted buses operating across Kigali&apos;s busiest urban corridors —
              delivering your brand message on the city&apos;s highest-traffic transit routes.
            </p>

            {/* Route list */}
            <div className="w-full grid grid-cols-2 gap-2">
              {ROUTES.map((r) => (
                <div
                  key={r.to}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-[#FF004F]/30 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F]" />
                    <span>{r.from}</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                    <span className="text-white">{r.to}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{r.km}</span>
                </div>
              ))}
            </div>

            <a
              href="#enquire"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-white/20 hover:border-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:text-[#FF004F] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Enquire About Routes
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
