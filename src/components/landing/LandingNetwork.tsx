"use client";

import React from "react";
import Image from "next/image";
import { Bus, MapPin, Users, TrendingUp } from "lucide-react";

const STATS = [
  { icon: Bus,        value: "200+",       label: "Buses" },
  { icon: MapPin,     value: "Key",        label: "Routes" },
  { icon: Users,      value: "Daily",      label: "Commuters" },
  { icon: TrendingUp, value: "Measurable", label: "Impact" },
];

export default function LandingNetwork() {
  return (
    <section id="network" className="py-20 md:py-28 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column: Narrative & Stats */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            <span
              className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              OUR NETWORK
            </span>

            <h2
              className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.05]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Across <br className="hidden sm:inline" />
              Kigali and beyond.
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Reach a diverse and growing audience through our network of 200+ buses,
              connecting people across Kigali and beyond.
            </p>

            {/* Red Accent Divider */}
            <div className="w-12 h-1 bg-[#FF004F] rounded-full" />

            {/* 4 Icon Metrics in a Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2 w-full">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex flex-col items-start">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#FF004F] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div
                      className="text-lg font-black text-slate-900 leading-none"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: High-Res Kigali Transit Fleet Image */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 group">
              <Image
                src="/kigali-bus-fleet.jpg"
                alt="Accelerate Media Connected Bus Fleet Across Kigali Rwanda"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
