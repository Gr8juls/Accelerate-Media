"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Bus,
  Clock,
  Users,
  ArrowRight,
  Radio,
  Map,
  Zap,
} from "lucide-react";

export interface TransitRoute {
  id: string;
  name: string;
  hubName: string;
  terminalCode: string;
  hubTag: string;
  destination: string;
  hasAirport?: boolean;
  x: number;
  y: number;
  path: string;
  arrowTip: { x: number; y: number };
  passengers: string;
  avgDwell: string;
  fleet: string;
  screens: string;
  image: string;
  caption: string;
  targetSectors: string[];
}

export const KIGALI_KEY_ROUTES: TransitRoute[] = [
  {
    id: "nyabugogo",
    name: "Kigali ⇄ Nyabugogo Gateway",
    hubName: "Nyabugogo Central Bus Terminal",
    terminalCode: "TERMINAL 01",
    hubTag: "National Transit & Intercity Gateway",
    destination: "NYABUGOGO",
    x: 180,
    y: 285,
    path: "M 450 220 Q 310 260 180 285",
    arrowTip: { x: 135, y: 300 },
    passengers: "165,000+ daily",
    avgDwell: "55 mins",
    fleet: "60+ Active Buses",
    screens: "120+ Digital Displays",
    image: "/media/hub-nyabugogo-aerial.jpg",
    caption:
      "Rwanda's highest-density transit interchange. Connects intercity express routes with metropolitan Kigali city lines. Unmatched audience density and mass consumer footprint across all demographics.",
    targetSectors: [
      "Mobile Money & FinTech",
      "Telecommunications",
      "Fast-Moving Consumer Goods (FMCG)",
      "Beverages & Food",
    ],
  },
  {
    id: "nyarugenge",
    name: "Kigali ⇄ Nyarugenge CBD Spine",
    hubName: "Downtown Nyarugenge Bus Terminal",
    terminalCode: "TERMINAL 02",
    hubTag: "Financial & Corporate Center",
    destination: "NYARUGENGE",
    x: 550,
    y: 320,
    path: "M 450 220 Q 500 280 550 320",
    arrowTip: { x: 595, y: 360 },
    passengers: "140,000+ daily",
    avgDwell: "45 mins",
    fleet: "50+ Active Buses",
    screens: "100+ Digital Displays",
    image: "/media/hub-nyarugenge-sign.jpg",
    caption:
      "Direct access to corporate headquarters, banking towers, government ministries, and central retail markets in downtown Kigali. High concentration of working professionals and commercial traders.",
    targetSectors: [
      "Corporate Banking",
      "Insurance & Investment",
      "B2B Technology",
      "Professional Services",
    ],
  },
  {
    id: "kimironko",
    name: "Kigali ⇄ Kimironko Commercial Express",
    hubName: "Kimironko Commercial Terminal",
    terminalCode: "TERMINAL 03",
    hubTag: "Retail & Consumer Epicenter",
    destination: "KIMIRONKO",
    x: 175,
    y: 170,
    path: "M 450 220 Q 300 190 175 170",
    arrowTip: { x: 130, y: 155 },
    passengers: "125,000+ daily",
    avgDwell: "40 mins",
    fleet: "45+ Active Buses",
    screens: "90+ Digital Displays",
    image: "/media/hub-kimironko-buses.jpg",
    caption:
      "Home to Kigali's premier commercial open-air market and shopping complexes. High-frequency consumer traffic connecting residential neighborhoods to vital retail hubs.",
    targetSectors: [
      "Retail & Supermarkets",
      "Dairy & Food Products",
      "Smartphones & Devices",
      "Microfinance",
    ],
  },
  {
    id: "kacyiru",
    name: "Kigali ⇄ Kacyiru Ministries Belt",
    hubName: "Kacyiru Government & Diplomatic Terminal",
    terminalCode: "TERMINAL 04",
    hubTag: "Ministries, Embassies & Media",
    destination: "KACYIRU",
    x: 675,
    y: 120,
    path: "M 450 220 Q 570 160 675 120",
    arrowTip: { x: 720, y: 95 },
    passengers: "95,000+ daily",
    avgDwell: "35 mins",
    fleet: "35+ Active Buses",
    screens: "70+ Digital Displays",
    image: "/media/hub-kacyiru-cbd-night.jpg",
    caption:
      "Servicing ministerial staff, diplomats, international NGOs, and Rwanda Revenue Authority. Captures upper-middle-class civil servants and policy influencers traveling on major boulevards.",
    targetSectors: [
      "Public Awareness & GovTech",
      "Higher Education",
      "Health & Wellness",
      "Corporate Mobility",
    ],
  },
  {
    id: "kimihurura",
    name: "Kigali ⇄ Kimihurura / KCC Corridor",
    hubName: "Kimihurura / Convention Hub",
    terminalCode: "TERMINAL 05",
    hubTag: "Conventions, Dining & Kigali Heights",
    destination: "KIMIHURURA",
    x: 715,
    y: 215,
    path: "M 450 220 Q 590 220 715 215",
    arrowTip: { x: 765, y: 215 },
    passengers: "90,000+ daily",
    avgDwell: "35 mins",
    fleet: "32+ Active Buses",
    screens: "65+ Digital Displays",
    image: "/media/hub-kimihurura-arena.jpg",
    caption:
      "Direct transit corridor past Kigali Convention Centre (KCC), Kigali Heights, and upscale dining nodes. Premium exposure for tech brands, conferences, and high-purchasing-power audiences.",
    targetSectors: [
      "Hospitality & Tourism",
      "Premium Consumer Brands",
      "FinTech & Mobile Banking",
      "Automotive",
    ],
  },
  {
    id: "kanombe",
    name: "Kigali ⇄ Kanombe Airport Corridor",
    hubName: "Kanombe Terminal & International Airport",
    terminalCode: "TERMINAL 06",
    hubTag: "Airport Gateway & East Metropolis",
    destination: "KANOMBE",
    hasAirport: true,
    x: 755,
    y: 335,
    path: "M 450 220 Q 620 285 755 335",
    arrowTip: { x: 800, y: 370 },
    passengers: "80,000+ daily",
    avgDwell: "50 mins",
    fleet: "30+ Active Buses",
    screens: "60+ Digital Displays",
    image: "/media/hub-kanombe-yutong.jpg",
    caption:
      "Direct corridor linking international passengers, airport personnel, Rwanda Military Hospital, and affluent residential Kanombe. High-dwell exposure along the eastern transit corridor.",
    targetSectors: [
      "Airlines & Travel",
      "Cross-Border Remittances",
      "Hospitality & Hotels",
      "Duty-Free & Luxury",
    ],
  },
  {
    id: "kicukiro",
    name: "Kigali ⇄ Kicukiro Centre & Tech Belt",
    hubName: "Kicukiro Centre Bus Park",
    terminalCode: "TERMINAL 07",
    hubTag: "Residential Density & Universities",
    destination: "KICUKIRO",
    x: 360,
    y: 350,
    path: "M 450 220 Q 400 295 360 350",
    arrowTip: { x: 320, y: 395 },
    passengers: "110,000+ daily",
    avgDwell: "45 mins",
    fleet: "40+ Active Buses",
    screens: "80+ Digital Displays",
    image: "/media/hub-kicukiro-depot.jpg",
    caption:
      "A dynamic urban corridor connecting IPRC Kigali, major academic campuses, tech incubators, and high-density family residential communities.",
    targetSectors: [
      "Youth Mobile Packages",
      "E-Commerce & Delivery",
      "Higher Education",
      "Consumer Electronics",
    ],
  },
  {
    id: "gisozi",
    name: "Kigali ⇄ Gisozi Commercial Link",
    hubName: "Gisozi Transit Hub",
    terminalCode: "TERMINAL 08",
    hubTag: "Trade, Timber & Academic Centers",
    destination: "GISOZI",
    x: 490,
    y: 95,
    path: "M 450 220 Q 470 155 490 95",
    arrowTip: { x: 510, y: 50 },
    passengers: "85,000+ daily",
    avgDwell: "40 mins",
    fleet: "28+ Active Buses",
    screens: "55+ Digital Displays",
    image: "/media/hub-gisozi-fleet.jpg",
    caption:
      "Commercial link connecting northern Kigali, ULK (Kigali Independent University), and the capital's largest furniture and construction material trade centers.",
    targetSectors: [
      "Construction & Hardware",
      "Consumer Services",
      "Banking & Microloans",
      "Higher Education",
    ],
  },
  {
    id: "gacuriro",
    name: "Kigali ⇄ Gacuriro & Vision City Route",
    hubName: "Gacuriro / Estate Boulevard",
    terminalCode: "TERMINAL 09",
    hubTag: "Affluent Residential & Vision City",
    destination: "GACURIRO",
    x: 275,
    y: 110,
    path: "M 450 220 Q 345 155 275 110",
    arrowTip: { x: 235, y: 80 },
    passengers: "70,000+ daily",
    avgDwell: "35 mins",
    fleet: "25+ Active Buses",
    screens: "50+ Digital Displays",
    image: "/media/hub-gacuriro-night-road.jpg",
    caption:
      "Exclusive upper-income residential corridor serving Vision City, Nyarutarama golf club vicinity, and high-net-worth households with strong purchasing power.",
    targetSectors: [
      "Real Estate & Luxury Housing",
      "Private Wealth Banking",
      "Automotive & Insurance",
      "Premium Lifestyle",
    ],
  },
];

export default function KigaliRouteMap() {
  const [activeRoute, setActiveRoute] = useState<TransitRoute>(KIGALI_KEY_ROUTES[0]);
  const [hoveredRouteId, setHoveredRouteId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"telemetry" | "poster">("telemetry");

  return (
    <div className="rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 overflow-hidden shadow-2xl backdrop-blur-2xl space-y-0">
      
      {/* ─── Map Header Strip ────────────────────────────────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] border-b border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[10px] font-black text-[#FF004F] uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping" />
            <span>Kigali Metropolitan Fleet Telemetry &amp; Terminal Corridors</span>
          </div>
          <h3
            className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3 flex-wrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Live Terminal &amp; Transit Route Visualizer</span>
            <span className="text-xs px-3 py-1 rounded-full bg-[#FF004F]/20 text-[#FF004F] border border-[#FF004F]/30 font-bold uppercase tracking-wider">
              9 Key Routes
            </span>
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl">
            Select any of Kigali&apos;s 9 key transit hubs radiating from central Kigali to inspect verified passenger reach, average dwell times, and live terminal views.
          </p>
        </div>

        {/* Controls right strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 self-stretch md:self-auto shrink-0">
          {/* View mode toggle */}
          <div className="flex items-center gap-1 p-1 bg-[#060913] rounded-2xl border border-white/10 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setViewMode("telemetry")}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "telemetry"
                  ? "bg-[#FF004F] text-white shadow-lg shadow-[#FF004F]/30"
                  : "text-slate-400 hover:text-white"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span><span className="hidden min-[420px]:inline">Interactive </span>Telemetry</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("poster")}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "poster"
                  ? "bg-[#FF004F] text-white shadow-lg shadow-[#FF004F]/30"
                  : "text-slate-400 hover:text-white"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <Map className="w-3.5 h-3.5 shrink-0" />
              <span><span className="hidden min-[420px]:inline">Official </span>Poster</span>
            </button>
          </div>

          {/* Selected route live indicator */}
          <div className="flex items-center gap-3 bg-[#060913] px-4 py-2 rounded-2xl border border-white/10 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] animate-pulse" />
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Corridor</div>
              <div className="text-xs font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                {activeRoute.destination} • {activeRoute.passengers}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Main Content: Interactive Vector Map OR Official Network Poster ─── */}
      {viewMode === "poster" ? (
        <div className="p-6 sm:p-10 bg-[#070B16] border-b border-white/10 relative overflow-hidden">
          {/* Subtle grid background */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: `24px 24px`,
            }}
          />

          <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black/60 group">
            <div className="relative aspect-[4/3] sm:aspect-[1.42/1] w-full">
              <Image
                src="/kigali-key-routes-reach.jpg"
                alt="Accelerate Media Kigali Key Routes Greater Reach Official Map"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain sm:object-cover object-center group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

              {/* Verified Network Badge Overlay */}
              <div className="absolute top-3 left-3 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#FF004F]/40 text-[9px] sm:text-[10px] font-black text-white uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping" />
                  Official Network Poster
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-bold text-slate-200 uppercase tracking-wider">
                  100% Arterial Road Coverage
                </span>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 sm:gap-3 text-white">
                <div>
                  <div className="text-[9px] sm:text-[10px] font-black text-[#FF004F] uppercase tracking-widest">
                    Metropolitan Fleet Radius
                  </div>
                  <h4
                    className="text-xs sm:text-xl font-black uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Connecting Brands Across Every Major Kigali Corridor
                  </h4>
                  <p className="text-xs text-slate-300 max-w-xl mt-1 hidden md:block">
                    High-density radiating corridors connecting Nyabugogo, Nyarugenge CBD, Kimironko, Kacyiru, Kimihurura, Kanombe Airport, Kicukiro, Gisozi, and Gacuriro.
                  </p>
                </div>
                <div className="shrink-0 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-left sm:text-right hidden sm:block">
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Audience Footprint</div>
                  <div className="text-sm sm:text-base font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    1.2M+ Monthly Reach
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Split Screen: Interactive Vector Map + Real Terminal Photography */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-white/10">
          
          {/* Left (7 cols): The Vector Route Network Map (Matching Client Graphic) */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#070B16] relative flex flex-col justify-between overflow-hidden">
            
            {/* Subtle grid background */}
            <div 
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: `24px 24px`,
              }}
            />

            {/* Map Telemetry Legend */}
            <div className="absolute top-4 left-4 z-10 hidden sm:block bg-[#0A0F1E]/90 border border-white/10 backdrop-blur-md rounded-2xl p-3 text-[10px] text-slate-300 space-y-1.5 shadow-xl">
              <div className="font-black text-white uppercase tracking-wider text-[9px] flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-[#FF004F]" />
                <span>Transit Arterial Telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] shadow-sm shadow-[#FF004F]" />
                <span>Central Kigali Origin</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 rounded-full bg-[#FF004F]" />
                <span>9 Radiating Destination Corridors</span>
              </div>
            </div>

            {/* Vector SVG Kigali Map (Exact Replica of Client Graphic Geometry) */}
            <div className="w-full aspect-[16/11] max-h-[420px] relative my-auto">
              <svg
                viewBox="80 30 760 380"
                className="w-full h-full drop-shadow-2xl select-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Glowing filter for active transit artery */}
                  <filter id="corridorGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>

                  {/* Arrow marker for line ends */}
                  <marker
                    id="arrowhead"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="4"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 4, 0 8" fill="#FF004F" />
                  </marker>
                </defs>

                {/* Stylized Kigali City Boundary Contour (Night Silhouette) */}
                <path
                  d="M 120 180 
                     Q 240 70 450 80 
                     Q 660 70 780 150 
                     Q 830 250 790 350 
                     Q 650 420 460 410 
                     Q 280 420 160 360 
                     Q 90 270 120 180 Z"
                  fill="#0B1120"
                  stroke="#1E293B"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* Concentric Sonar Waves radiating from Central Kigali Hub */}
                <circle cx="450" cy="220" r="35" fill="none" stroke="#FF004F" strokeWidth="1.5" className="animate-ping opacity-30" />
                <circle cx="450" cy="220" r="65" fill="none" stroke="#FF004F" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />
                <circle cx="450" cy="220" r="105" fill="none" stroke="#FF004F" strokeWidth="0.75" strokeDasharray="6 6" opacity="0.15" />
                <circle cx="450" cy="220" r="150" fill="none" stroke="#FF004F" strokeWidth="0.5" strokeDasharray="8 8" opacity="0.1" />

                {/* ─── Transit Arterial Lines (Radiating Outward to 9 Hubs) ─── */}
                {KIGALI_KEY_ROUTES.map((route) => {
                  const isActive = route.id === activeRoute.id;
                  const isHovered = route.id === hoveredRouteId;

                  return (
                    <g
                      key={route.id}
                      className="cursor-pointer"
                      onClick={() => setActiveRoute(route)}
                      onMouseEnter={() => setHoveredRouteId(route.id)}
                      onMouseLeave={() => setHoveredRouteId(null)}
                    >
                      {/* Active glowing backdrop line */}
                      {(isActive || isHovered) && (
                        <path
                          d={route.path}
                          fill="none"
                          stroke="#FF004F"
                          strokeWidth="8"
                          strokeOpacity={isActive ? "0.6" : "0.3"}
                          strokeLinecap="round"
                          filter="url(#corridorGlow)"
                        />
                      )}

                      {/* Main Arterial Stroke */}
                      <path
                        d={route.path}
                        fill="none"
                        stroke={isActive ? "#FF004F" : isHovered ? "#FF3370" : "#E11D48"}
                        strokeWidth={isActive ? "3.5" : "2"}
                        strokeOpacity={isActive ? "1" : "0.55"}
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />

                      {/* Directional Terminal Arrow pointing outward */}
                      <line
                        x1={route.x}
                        y1={route.y}
                        x2={route.arrowTip.x}
                        y2={route.arrowTip.y}
                        stroke="#FF004F"
                        strokeWidth={isActive ? "3" : "1.8"}
                        strokeOpacity={isActive ? "1" : "0.65"}
                        markerEnd="url(#arrowhead)"
                      />
                    </g>
                  );
                })}

                {/* ─── Central Origin Node: KIGALI ─────────────────── */}
                <g className="cursor-default">
                  {/* Central Hub Pin Glow */}
                  <circle cx="450" cy="220" r="14" fill="#FF004F" opacity="0.9" />
                  <circle cx="450" cy="220" r="6" fill="#FFFFFF" />

                  {/* KIGALI Badge */}
                  <g transform="translate(450, 240)">
                    <rect
                      x="-36"
                      y="0"
                      width="72"
                      height="20"
                      rx="10"
                      fill="#060913"
                      stroke="#FF004F"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="14"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="900"
                      textAnchor="middle"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      KIGALI
                    </text>
                  </g>
                </g>

                {/* ─── 9 Destination Terminal Nodes (Pill Badges from Graphic) ─── */}
                {KIGALI_KEY_ROUTES.map((route) => {
                  const isActive = route.id === activeRoute.id;
                  const isHovered = route.id === hoveredRouteId;

                  // Text width estimation for pill sizing
                  const textLength = route.destination.length;
                  const pillWidth = route.hasAirport ? textLength * 7.5 + 44 : textLength * 7.5 + 24;
                  const pillHeight = 22;

                  return (
                    <g
                      key={route.id}
                      className="cursor-pointer transition-transform duration-200"
                      onClick={() => setActiveRoute(route)}
                      onMouseEnter={() => setHoveredRouteId(route.id)}
                      onMouseLeave={() => setHoveredRouteId(null)}
                    >
                      {/* Active pulse ring */}
                      {isActive && (
                        <circle
                          cx={route.x}
                          cy={route.y}
                          r="18"
                          fill="none"
                          stroke="#FF004F"
                          strokeWidth="1.5"
                          className="animate-ping opacity-70"
                        />
                      )}

                      {/* Node Pin Marker */}
                      <circle
                        cx={route.x}
                        cy={route.y}
                        r={isActive ? "7" : "5"}
                        fill={isActive ? "#FFFFFF" : "#FF004F"}
                        stroke="#FF004F"
                        strokeWidth="2"
                        className="transition-all duration-200"
                      />

                      {/* Pill Badge Container */}
                      <g transform={`translate(${route.x - pillWidth / 2}, ${route.y - 30})`}>
                        <rect
                          x="0"
                          y="0"
                          width={pillWidth}
                          height={pillHeight}
                          rx={pillHeight / 2}
                          fill={isActive ? "#FF004F" : "#060913"}
                          stroke={isActive ? "#FFFFFF" : isHovered ? "#FF004F" : "rgba(255,255,255,0.25)"}
                          strokeWidth={isActive ? "2" : "1"}
                          className="transition-all duration-200 shadow-xl"
                        />

                        {/* Airport Icon if Kanombe */}
                        {route.hasAirport && (
                          <text
                            x="12"
                            y="15"
                            fill="#FFFFFF"
                            fontSize="11"
                            fontWeight="bold"
                          >
                            ✈
                          </text>
                        )}

                        {/* Label Text */}
                        <text
                          x={route.hasAirport ? pillWidth / 2 + 7 : pillWidth / 2}
                          y="15"
                          fill="#FFFFFF"
                          fontSize="9.5"
                          fontWeight={isActive ? "900" : "800"}
                          textAnchor="middle"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                          className="select-none tracking-wide"
                        >
                          {route.destination}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Map Telemetry Bar */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF004F]" />
                <span>Kigali Central Origin: 1°57&apos;S 30°04&apos;E</span>
              </span>
              <span className="text-[#FF004F] font-bold">● Active Fleet Telemetry</span>
            </div>

          </div>

          {/* Right (5 cols): Real Terminal / Bus Park Photo View */}
          <div className="lg:col-span-5 relative bg-[#090D1A] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            
            {/* Dynamic Image Container */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/15 shadow-2xl mb-6">
              <Image
                key={activeRoute.image}
                src={activeRoute.image}
                alt={activeRoute.hubName}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
              
              {/* Top Status Bar: Terminal Badge + Official Brand Logo Pill */}
              <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2 pointer-events-none z-10">
                {/* Terminal Code Badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[9px] sm:text-[10px] font-black text-white uppercase tracking-wider shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{activeRoute.terminalCode}</span>
                </div>

                {/* Brand Logo Watermark */}
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-lg shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/accelerate-symbol.png"
                    alt="Accelerate Media"
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span
                    className="text-[9px] sm:text-[9.5px] font-black tracking-wider uppercase text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    <span className="hidden min-[380px]:inline">Accelerate </span>
                    <span className="text-[#FF004F]">Network</span>
                  </span>
                </div>
              </div>

              {/* Active Hub Details at bottom of photo */}
              <div className="absolute bottom-4 left-4 right-4 space-y-0.5">
                <div className="text-[10px] font-bold text-[#FF004F] uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  <span>{activeRoute.hubTag}</span>
                </div>
                <div
                  className="text-lg sm:text-xl font-black text-white uppercase leading-snug"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {activeRoute.hubName}
                </div>
              </div>
            </div>

            {/* Description & Target Industries */}
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {activeRoute.caption}
              </p>

              <div className="pt-3 border-t border-white/10 space-y-2">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Priority Advertiser Sectors:</span>
                  <span className="text-emerald-400 font-bold">High Commercial Fit</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeRoute.targetSectors.map((sec) => (
                    <span
                      key={sec}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ─── 9 Route Selector Pills & Live Metrics ───────────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] space-y-6">
        
        {/* Route Tabs (All 9 Destined Corridors) */}
        <div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
            <span>Select Corridor To Inspect Telemetry:</span>
            <span className="text-[#FF004F] font-bold">9 Certified Corridors</span>
          </div>

          <div
            role="tablist"
            aria-label="Kigali transit route corridors"
            className="flex flex-wrap items-center gap-2"
          >
            {KIGALI_KEY_ROUTES.map((route) => {
              const isActive = route.id === activeRoute.id;
              return (
                <button
                  key={route.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveRoute(route)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "bg-[#FF004F] text-white shadow-lg shadow-[#FF004F]/40 scale-105"
                      : "bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border border-white/10"
                  }`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {route.hasAirport && <span>✈</span>}
                  <span>{route.destination}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Route Telemetry Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          
          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Users className="w-3.5 h-3.5 text-[#FF004F]" />
              <span>Daily Commuter Footprint</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeRoute.passengers}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Average In-Bus Dwell</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeRoute.avgDwell}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Bus className="w-3.5 h-3.5 text-emerald-400" />
              <span>Digital Screen Inventory</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeRoute.screens}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10 flex flex-col justify-center">
            <a
              href="#get-on-board"
              className="w-full py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-[#FF004F] text-black hover:text-white text-[11px] font-black uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all shadow-xl cursor-pointer"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Book {activeRoute.destination} Flight</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}