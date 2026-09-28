"use client";

import React, { useState } from "react";
import { MapPin, ArrowRight, Bus, Navigation } from "lucide-react";

const ROUTES = [
  {
    id: "kicukiro",
    name: "Kicukiro Corridor",
    path: "Airport → Kicukiro → City Centre",
    color: "#FF004F",
    accent: "text-[#FF004F]",
    glow: "bg-[#FF004F]/10",
    border: "border-[#FF004F]/30",
    activeBorder: "border-[#FF004F]",
    description: "Connecting the international gateway with Kigali's fastest-growing district.",
  },
  {
    id: "gasabo",
    name: "Gasabo Corridor",
    path: "Remera → Kimihurura → City Centre",
    color: "#00C2FF",
    accent: "text-cyan-400",
    glow: "bg-cyan-500/10",
    border: "border-cyan-500/25",
    activeBorder: "border-cyan-400",
    description: "The premier business and diplomatic corridor through Kigali's upscale districts.",
  },
  {
    id: "nyarugenge",
    name: "Nyarugenge Corridor",
    path: "Muhima → City Centre → Nyabugogo",
    color: "#34D399",
    accent: "text-emerald-400",
    glow: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    activeBorder: "border-emerald-400",
    description: "The central spine connecting Kigali's commercial heart with high-density zones.",
  },
  {
    id: "kn1-kn2",
    name: "KN1 / KN2 Route",
    path: "City Centre → Kacyiru → Kimironko",
    color: "#FBBF24",
    accent: "text-amber-400",
    glow: "bg-amber-500/10",
    border: "border-amber-500/25",
    activeBorder: "border-amber-400",
    description: "Rwanda's busiest administrative and residential corridor serving thousands daily.",
  },
  {
    id: "nyabugogo-downtown",
    name: "Nyabugogo → Downtown",
    path: "Nyabugogo Hub → City Centre",
    color: "#A78BFA",
    accent: "text-purple-400",
    glow: "bg-purple-500/10",
    border: "border-purple-500/25",
    activeBorder: "border-purple-400",
    description: "Rwanda's largest transport interchange connecting commuters to the city centre.",
  },
  {
    id: "kimironko-remera",
    name: "Kimironko → Remera",
    path: "Kimironko Market → Remera",
    color: "#F87171",
    accent: "text-rose-400",
    glow: "bg-rose-500/10",
    border: "border-rose-500/25",
    activeBorder: "border-rose-400",
    description: "A high-frequency suburban route serving one of Kigali's most populous sectors.",
  },
  {
    id: "east-kigali",
    name: "East Kigali → Business Hubs",
    path: "Kayonza → Rwamagana → Kigali",
    color: "#6EE7B7",
    accent: "text-teal-400",
    glow: "bg-teal-500/10",
    border: "border-teal-500/25",
    activeBorder: "border-teal-400",
    description: "Linking eastern Rwanda's growing commercial centres with Kigali's economic core.",
  },
  {
    id: "additional",
    name: "Additional Routes",
    path: "Additional Routes Across Kigali & Surrounding Areas",
    color: "#94A3B8",
    accent: "text-slate-400",
    glow: "bg-slate-500/10",
    border: "border-slate-500/25",
    activeBorder: "border-slate-400",
    description: "Expanding coverage across all major districts and surrounding areas of Kigali.",
  },
];

export default function LandingRoutes() {
  const [activeRoute, setActiveRoute] = useState<string>("kicukiro");

  const selected = ROUTES.find((r) => r.id === activeRoute) ?? ROUTES[0];

  return (
    <section id="routes" className="py-24 md:py-32 bg-[#080C17] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#FF004F]/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/4 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
            <MapPin className="w-3.5 h-3.5" />
            Route Coverage
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Wide Route Coverage{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
                  Across Kigali
                </span>
              </h2>
              <p className="text-sm text-slate-300 mt-3 max-w-xl leading-relaxed">
                Strategic placement across Kigali&apos;s most travelled corridors — connecting
                your brand with commuters on every major route.
              </p>
            </div>
            <a
              href="#consultation-form"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-[#FF004F] border border-white/15 hover:border-[#FF004F] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Advertise on These Routes</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Route network visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: route list */}
          <div className="lg:col-span-5 space-y-2">
            {ROUTES.map((route) => (
              <button
                key={route.id}
                id={`route-${route.id}`}
                onClick={() => setActiveRoute(route.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 group ${
                  activeRoute === route.id
                    ? `${route.activeBorder} bg-[#0D1424]`
                    : `border-white/8 bg-[#0A0F1C]/50 hover:border-white/20 hover:bg-[#0D1424]/60`
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: route.color,
                      boxShadow: activeRoute === route.id ? `0 0 8px ${route.color}80` : "none",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-black uppercase tracking-wide ${
                        activeRoute === route.id ? route.accent : "text-slate-200"
                      }`}
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {route.name}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 font-mono truncate">
                      {route.path}
                    </div>
                  </div>
                  {activeRoute === route.id && (
                    <Navigation className={`w-3.5 h-3.5 shrink-0 ${route.accent}`} />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: visual map / route detail */}
          <div className="lg:col-span-7">
            <div
              className={`h-full min-h-[400px] rounded-2xl border ${selected.activeBorder} bg-[#0A0F1C] relative overflow-hidden flex flex-col`}
            >
              {/* Map visualization */}
              <div className="flex-1 relative p-8">
                {/* Animated route indicator */}
                <div className="absolute inset-0">
                  <svg
                    viewBox="0 0 600 400"
                    className="w-full h-full opacity-20"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    {/* Grid lines */}
                    {[100, 200, 300, 400, 500].map((x) => (
                      <line
                        key={`v${x}`}
                        x1={x}
                        y1="0"
                        x2={x}
                        y2="400"
                        stroke="#1E273D"
                        strokeWidth="1"
                      />
                    ))}
                    {[80, 160, 240, 320].map((y) => (
                      <line
                        key={`h${y}`}
                        x1="0"
                        y1={y}
                        x2="600"
                        y2={y}
                        stroke="#1E273D"
                        strokeWidth="1"
                      />
                    ))}
                    {/* Background routes */}
                    {ROUTES.filter((r) => r.id !== activeRoute).map((r, i) => (
                      <path
                        key={r.id}
                        d={`M${60 + i * 60},${360 - i * 30} Q${200 + i * 30},${200 - i * 20} ${500 - i * 20},${100 + i * 35}`}
                        stroke={r.color}
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.3"
                      />
                    ))}
                    {/* Active route — prominent */}
                    <path
                      d="M80,340 Q200,220 350,180 T560,100"
                      stroke={selected.color}
                      strokeWidth="3"
                      fill="none"
                      opacity="0.9"
                      strokeLinecap="round"
                    />
                    {/* Route nodes */}
                    {[
                      { cx: 80, cy: 340 },
                      { cx: 200, cy: 250 },
                      { cx: 350, cy: 180 },
                      { cx: 480, cy: 130 },
                      { cx: 560, cy: 100 },
                    ].map((pt, i) => (
                      <g key={i}>
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="6"
                          fill={selected.color}
                          opacity="0.9"
                        />
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="12"
                          fill={selected.color}
                          opacity="0.2"
                        />
                      </g>
                    ))}
                    {/* City Centre label */}
                    <text x="310" y="175" fill={selected.color} fontSize="10" fontWeight="bold" opacity="0.8">
                      City Centre
                    </text>
                  </svg>
                </div>

                {/* Route detail card */}
                <div className="relative z-10 mt-auto flex flex-col gap-4 justify-end h-full">
                  <div className="mt-auto">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${selected.glow} border ${selected.border} ${selected.accent} text-[10px] font-black uppercase tracking-wider mb-3`}
                    >
                      <Bus className="w-3 h-3" />
                      Active Route
                    </div>
                    <h3
                      className={`text-2xl sm:text-3xl font-black text-white mb-2`}
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {selected.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: selected.color }}
                      />
                      <span className="text-xs font-mono text-slate-300">{selected.path}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{selected.description}</p>
                  </div>
                </div>
              </div>

              {/* Bottom stat bar */}
              <div className="border-t border-white/8 px-6 py-4 flex items-center justify-between bg-[#080C17]/50">
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: selected.color }}
                  />
                  <span className="text-xs text-slate-400 font-mono uppercase">
                    Route {ROUTES.findIndex((r) => r.id === activeRoute) + 1} of {ROUTES.length}
                  </span>
                </div>
                <span className="text-xs font-bold text-white">
                  {ROUTES.length} Total Corridors
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
