"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Bus, Clock, Users, Layers, Sparkles, ArrowRight, Eye, ShieldCheck, CheckCircle2 } from "lucide-react";

interface CorridorNode {
  id: string;
  name: string;
  x: number;
  y: number;
  tag: string;
  isHub?: boolean;
}

interface TransitLine {
  id: string;
  name: string;
  hubName: string;
  from: string;
  to: string;
  color: string;
  passengers: string;
  avgDwell: string;
  fleet: string;
  screens: string;
  path: string; // SVG path d
  image: string;
  caption: string;
  targetSectors: string[];
}

const KIGALI_HUBS: CorridorNode[] = [
  { id: "nyabugogo",  name: "Nyabugogo Hub",        x: 180, y: 190, tag: "Central Transit Gateway", isHub: true },
  { id: "cbd",        name: "Downtown CBD",          x: 290, y: 260, tag: "Financial District",      isHub: true },
  { id: "kacyiru",    name: "Kacyiru Ministries",    x: 420, y: 170, tag: "Government & Embassies" },
  { id: "remera",     name: "Remera / BK Arena",     x: 580, y: 230, tag: "Commercial & Sports",     isHub: true },
  { id: "airport",    name: "Kigali Int. Airport",   x: 740, y: 270, tag: "International Gateway" },
  { id: "kimironko",  name: "Kimironko Market",      x: 620, y: 130, tag: "Dense Retail Hub" },
  { id: "kicukiro",   name: "Kicukiro Centre",       x: 480, y: 380, tag: "Residential & Tech Spine" },
  { id: "nyamirambo", name: "Nyamirambo Core",       x: 210, y: 390, tag: "Vibrant Consumer Heart" },
];

const TRANSIT_LINES: TransitLine[] = [
  {
    id: "artery-1",
    name: "Nyabugogo ⇄ CBD ⇄ Remera Express",
    hubName: "Nyabugogo Central Bus Terminal",
    from: "Nyabugogo Hub",
    to: "Remera / BK Arena",
    color: "#FF004F",
    passengers: "145,000+ daily",
    avgDwell: "55 mins",
    fleet: "50+ Active Buses",
    screens: "100+ Digital Displays",
    path: "M 180 190 Q 240 240 290 260 T 420 170 T 580 230",
    image: "/kigali-bus-fleet.jpg",
    caption: "Rwanda's highest-density terminal. Mass commuter boarding for inter-city and metropolitan routes.",
    targetSectors: ["FinTech & Mobile Money", "Telecommunications", "FMCG Brands"],
  },
  {
    id: "artery-2",
    name: "Downtown CBD ⇄ Airport Corridor",
    hubName: "Downtown / Nyarugenge Bus Terminal",
    from: "Downtown CBD",
    to: "Kigali Int. Airport",
    color: "#38BDF8",
    passengers: "85,000+ daily",
    avgDwell: "45 mins",
    fleet: "35+ Active Buses",
    screens: "70+ Digital Displays",
    path: "M 290 260 Q 440 280 580 230 T 740 270",
    image: "/media/scene5-skyline-pullback.jpg",
    caption: "Connecting Kigali's central financial towers directly with the international airport corridor.",
    targetSectors: ["Corporate Banking", "Airlines & Travel", "Premium Services"],
  },
  {
    id: "artery-3",
    name: "Kacyiru ⇄ Kimironko Market Artery",
    hubName: "Kimironko Commercial Terminal",
    from: "Kacyiru Ministries",
    to: "Kimironko Market",
    color: "#F59E0B",
    passengers: "95,000+ daily",
    avgDwell: "40 mins",
    fleet: "30+ Active Buses",
    screens: "60+ Digital Displays",
    path: "M 420 170 Q 520 120 620 130",
    image: "/media/scene1-aerial-kigali.jpg",
    caption: "The retail heart of Kigali. High shopping frequency connecting suburban families to major food & goods markets.",
    targetSectors: ["Retail & Supermarkets", "Beverages & Dairy", "Consumer Tech"],
  },
  {
    id: "artery-4",
    name: "Remera ⇄ BK Arena & Airport Hub",
    hubName: "Remera / Giporoso Bus Park",
    from: "Remera / BK Arena",
    to: "Kigali Int. Airport",
    color: "#10B981",
    passengers: "110,000+ daily",
    avgDwell: "45 mins",
    fleet: "40+ Active Buses",
    screens: "80+ Digital Displays",
    path: "M 580 230 Q 660 250 740 270",
    image: "/media/v2-scene2-bus-street.jpg",
    caption: "High-income sports and entertainment hub. Servicing BK Arena events, national stadium fixtures & airport travelers.",
    targetSectors: ["Sports & Entertainment", "Tourism & Events", "Media & Streaming"],
  },
  {
    id: "artery-5",
    name: "In-Bus Passenger Environment",
    hubName: "Captive Interior Screen Network",
    from: "In-Bus Fleet",
    to: "All Corridors",
    color: "#A855F7",
    passengers: "850,000+ monthly",
    avgDwell: "45–90 mins",
    fleet: "Full Kigali Fleet",
    screens: "Synchronized HD Audio/Video",
    path: "M 180 190 Q 160 300 210 390",
    image: "/hero-bus-center-aisle.jpg",
    caption: "Actual passenger perspective inside our active transit fleet. 100% captive attention with zero ad-skip ability.",
    targetSectors: ["App Launches", "National Campaigns", "Multi-Sector Exposure"],
  },
];

export default function KigaliRouteMap() {
  const [activeLine, setActiveLine] = useState<TransitLine>(TRANSIT_LINES[0]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className="rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 overflow-hidden shadow-2xl backdrop-blur-2xl space-y-0">
      
      {/* ─── Map Header Strip ────────────────────────────────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] border-b border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[10px] font-black text-[#FF004F] uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-ping" />
            <span>Kigali Metropolitan Fleet Telemetry &amp; Terminal Imagery</span>
          </div>
          <h3
            className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Live Terminal &amp; Transit Route Visualizer
          </h3>
          <p className="text-xs text-slate-400">
            Click any terminal or transit line below to view real terminal photos, passenger footfall, and screen inventory.
          </p>
        </div>

        {/* Selected route metrics badge */}
        <div className="flex items-center gap-3 bg-[#060913] px-4 py-2.5 rounded-2xl border border-white/10 self-start md:self-auto">
          <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: activeLine.color }} />
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Audience Reach</div>
            <div className="text-xs font-black text-white">{activeLine.passengers}</div>
          </div>
        </div>
      </div>

      {/* ─── Split Screen: Real Bus Park Photography + Interactive Vector Map ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-white/10">
        
        {/* Left (7 cols): The Vector Route Network Map */}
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
              <Layers className="w-3 h-3 text-[#FF004F]" />
              <span>Corridor Telemetry</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF004F] shadow-sm shadow-[#FF004F]" />
              <span>Kigali Central Transit Hub</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 rounded-full bg-[#38BDF8]" />
              <span>Active Screen Corridor</span>
            </div>
          </div>

          {/* Vector SVG Kigali Map */}
          <div className="w-full aspect-[16/10] max-h-[380px] relative my-auto">
            <svg
              viewBox="100 80 720 360"
              className="w-full h-full drop-shadow-2xl"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="routeGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Stylized Kigali City Boundary Contour */}
              <path
                d="M 140 180 
                   Q 260 90 420 100 
                   Q 600 90 730 160 
                   Q 800 240 760 340 
                   Q 650 420 480 410 
                   Q 300 420 180 370 
                   Q 110 280 140 180 Z"
                fill="#0D1322"
                stroke="#1C273E"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Transit Route Lines */}
              {TRANSIT_LINES.map((line) => {
                const isActive = line.id === activeLine.id;
                return (
                  <g key={line.id} className="cursor-pointer" onClick={() => setActiveLine(line)}>
                    {isActive && (
                      <path
                        d={line.path}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="8"
                        strokeOpacity="0.4"
                        strokeLinecap="round"
                        filter="url(#routeGlow)"
                      />
                    )}
                    <path
                      d={line.path}
                      fill="none"
                      stroke={isActive ? line.color : "#22314D"}
                      strokeWidth={isActive ? "4" : "2"}
                      strokeLinecap="round"
                      strokeDasharray={isActive ? "none" : "4 4"}
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}

              {/* Corridor Nodes / Transit Hubs */}
              {KIGALI_HUBS.map((node) => {
                const isSelected = activeLine.from === node.name || activeLine.to === node.name;
                const isHovered = hoveredNode === node.id;
                
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {(isSelected || node.isHub) && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.isHub ? "16" : "12"}
                        fill="none"
                        stroke={isSelected ? activeLine.color : "#FF004F"}
                        strokeWidth="1.5"
                        className="animate-ping opacity-60"
                      />
                    )}

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? "9" : node.isHub ? "7" : "5"}
                      fill={isSelected ? "#FFFFFF" : node.isHub ? "#FF004F" : "#1A263D"}
                      stroke={isSelected ? activeLine.color : "#38BDF8"}
                      strokeWidth="2.5"
                      className="transition-all duration-200"
                    />

                    <text
                      x={node.x}
                      y={node.y - 14}
                      fill={isSelected ? "#FFFFFF" : isHovered ? "#38BDF8" : "#94A3B8"}
                      fontSize={isSelected ? "13" : "11"}
                      fontWeight={isSelected ? "900" : "700"}
                      textAnchor="middle"
                      className="select-none transition-all duration-200"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>🗺️ Coordinates: 1°57'S 30°04'E</span>
            <span>⚡ Certified DOOH Broadcast</span>
          </div>

        </div>

        {/* Right (5 cols): Real Terminal / Bus Park Photo View (Changes Dynamically!) */}
        <div className="lg:col-span-5 relative bg-[#090D1A] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
          
          {/* Dynamic Image Container */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/15 shadow-2xl mb-6">
            <Image
              key={activeLine.image}
              src={activeLine.image}
              alt={activeLine.hubName}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            
            {/* Live Terminal Badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-black text-white uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Real Terminal View</span>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="text-[10px] font-bold text-[#FF004F] uppercase tracking-wider">
                Active Location
              </div>
              <div
                className="text-lg font-black text-white uppercase leading-snug"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {activeLine.hubName}
              </div>
            </div>
          </div>

          {/* Description & Advertisers */}
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {activeLine.caption}
            </p>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                Ideal Industries For This Corridor:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeLine.targetSectors.map((sec) => (
                  <span
                    key={sec}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-white uppercase tracking-wider"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ─── Corridor Switcher Tabs & Live Metrics ───────────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] space-y-6">
        
        {/* Corridor Pill Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {TRANSIT_LINES.map((line) => {
            const isActive = line.id === activeLine.id;
            return (
              <button
                key={line.id}
                onClick={() => setActiveLine(line)}
                className={`px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-white text-black shadow-xl scale-105"
                    : "bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10"
                }`}
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: line.color }} />
                <span>{line.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Line Telemetry Metrics Card */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Users className="w-3.5 h-3.5 text-[#FF004F]" />
              <span>Daily Commuters</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeLine.passengers}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Average Dwell</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeLine.avgDwell}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase font-bold">
              <Bus className="w-3.5 h-3.5 text-emerald-400" />
              <span>Screen Inventory</span>
            </div>
            <div className="text-xl font-black text-white mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              {activeLine.screens}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#060913] border border-white/10 flex flex-col justify-center">
            <a
              href="#get-on-board"
              className="w-full py-2.5 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white text-[11px] font-black uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-[#FF004F]/30"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Lock In Route</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
