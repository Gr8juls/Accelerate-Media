"use client";

import React, { useState } from "react";
import {
  Bus,
  TrendingUp,
  Clock,
  Eye,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

interface FleetTier {
  id: string;
  name: string;
  buses: string;
  tagline: string;
  monthlyImpressions: string;
  dailyPlays: string;
  targetAudience: string;
  corridors: string[];
  features: string[];
  popular?: boolean;
}

const FLEET_TIERS: FleetTier[] = [
  {
    id: "corridor",
    name: "Corridor Launch",
    buses: "10 Active Buses",
    tagline: "Targeted High-Density Route Domination",
    monthlyImpressions: "140,000+",
    dailyPlays: "3,200 Daily Plays",
    targetAudience: "Commuters on a specific commercial transit artery",
    corridors: ["Nyabugogo Gateway OR Remera ⇄ Downtown"],
    features: [
      "10 Buses on selected high-traffic corridor",
      "Full 1080p FHD video + synchronized audio",
      "Over-The-Air (OTA) weekly creative update",
      "Monthly verified GPS & playback report",
    ],
  },
  {
    id: "arterial",
    name: "City Arterial",
    buses: "25 Active Buses",
    tagline: "Cross-City Commercial Footprint",
    monthlyImpressions: "450,000+",
    dailyPlays: "8,000 Daily Plays",
    targetAudience: "Broad metropolitan workforce, shoppers & university students",
    corridors: ["CBD Financial District", "Remera / BK Arena Hub", "Kimironko Commercial"],
    features: [
      "25 Buses across 3 major municipal corridors",
      "Guaranteed peak-hour commuter frequency",
      "Daypart scheduling (Morning Rush vs. Evening)",
      "Bi-weekly verified telemetry reports",
      "Priority in-house creative adaptation support",
    ],
    popular: true,
  },
  {
    id: "metropolitan",
    name: "Metropolitan Dominance",
    buses: "50+ Full Fleet",
    tagline: "Kigali-Wide Network Monopoly",
    monthlyImpressions: "850,000+",
    dailyPlays: "16,000+ Daily Plays",
    targetAudience: "Mass national reach across all 5 arterial transit hubs",
    corridors: ["All 5 Kigali Transit Corridors + Inter-City Express Lines"],
    features: [
      "Full active network fleet presence",
      "Continuous daily loop rotation on every screen",
      "Custom dayparting & real-time headline swaps",
      "Dedicated account manager & live telemetry dashboard",
      "First right of renewal on exclusive category locks",
    ],
  },
];

export default function LandingFleetCalculator() {
  const [selectedTier, setSelectedTier] = useState<FleetTier>(FLEET_TIERS[1]);

  return (
    <section id="fleet-scale" className="py-24 md:py-32 bg-[#060913] relative overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header ─── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            <Bus className="w-3.5 h-3.5 text-[#FF004F]" />
            Flexible Network Scale
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Scale Your Campaign Across Kigali
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Whether you want to own a single commercial corridor or dominate Kigali&apos;s entire public transport network, our flexible packages are engineered around your marketing objectives.
          </p>
        </div>

        {/* ─── Fleet Scale Cards ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {FLEET_TIERS.map((tier) => {
            const isSelected = selectedTier.id === tier.id;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedTier(tier)}
                className={`relative rounded-[2.5rem] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? "bg-[#0D1326] border-white shadow-[0_20px_50px_rgba(255,0,79,0.22)] -translate-y-2"
                    : "bg-[#090D1A] border-white/10 hover:border-white/20 hover:-translate-y-1"
                }`}
              >
                {/* Popular Pill */}
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#FF004F] text-white text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Popular Fleet Tier</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Tier Title */}
                  <div className="space-y-1">
                    <div className="text-[11px] font-black text-[#FF004F] uppercase tracking-wider">
                      {tier.buses}
                    </div>
                    <h3
                      className="text-2xl font-black text-white uppercase leading-tight"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {tier.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-normal">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Reach Numbers */}
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-400">Monthly Impressions:</span>
                      <span className="text-xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                        {tier.monthlyImpressions}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-white/10 pt-2">
                      <span className="text-xs text-slate-400">Daily Fleet Exposure:</span>
                      <span className="text-xs font-bold text-emerald-400">
                        {tier.dailyPlays}
                      </span>
                    </div>
                  </div>

                  {/* Corridors */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      Corridor Coverage:
                    </div>
                    <div className="space-y-1.5">
                      {tier.corridors.map((corr) => (
                        <div key={corr} className="text-xs text-slate-200 font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] shrink-0" />
                          <span>{corr}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      Campaign Inclusions:
                    </div>
                    <div className="space-y-2">
                      {tier.features.map((feat) => (
                        <div key={feat} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-8">
                  <a
                    href="#get-on-board"
                    className={`w-full py-3.5 rounded-full font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      isSelected
                        ? "bg-[#FF004F] hover:bg-white hover:text-black text-white shadow-lg"
                        : "bg-white/[0.08] hover:bg-white hover:text-black text-white"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    <span>Enquire About {tier.buses}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── Key Performance Standards Strip ─── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-[2rem] bg-white/[0.03] border border-white/10">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-[#FF004F] shrink-0" />
            <div>
              <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                35–45 Mins
              </div>
              <div className="text-[11px] text-slate-400">Average Captive Dwell Time</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Eye className="w-6 h-6 text-[#FF004F] shrink-0" />
            <div>
              <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                0.0% Skip Rate
              </div>
              <div className="text-[11px] text-slate-400">Unskippable Eye-Level Screens</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-[#FF004F] shrink-0" />
            <div>
              <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                &lt; 24h OTA
              </div>
              <div className="text-[11px] text-slate-400">Rapid Cloud Flighting</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#FF004F] shrink-0" />
            <div>
              <div className="text-lg font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                GPS Telemetry
              </div>
              <div className="text-[11px] text-slate-400">Verified Proof of Play</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
