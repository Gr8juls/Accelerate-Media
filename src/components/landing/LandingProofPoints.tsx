"use client";

import React from "react";
import { Bus, MapPin, Eye, Zap } from "lucide-react";

const PROOF_POINTS = [
  { icon: Eye,    value: "0% Skip",     label: "Non-Skippable Attention" },
  { icon: Zap,    value: "45–120 min",  label: "Seated Commuter Dwell Time" },
  { icon: MapPin, value: "Phase 1",     label: "Kigali Economic Corridors" },
  { icon: Bus,    value: "Founding",    label: "Partner Slots Open" },
];

export default function LandingProofPoints() {
  return (
    <section className="bg-[#0A0F1C] border-y border-white/[0.06] py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
          {PROOF_POINTS.map((pt, i) => {
            const Icon = pt.icon;
            return (
              <div
                key={pt.label}
                className={`flex items-center gap-4 px-6 py-6 bg-[#0A0F1C] hover:bg-[#0D1424] transition-colors ${i < 3 ? "lg:border-r border-white/[0.06]" : ""} ${i < 2 ? "border-r border-white/[0.06]" : ""}`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div
                    className="text-xl font-black text-white leading-none"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {pt.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-medium">{pt.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
