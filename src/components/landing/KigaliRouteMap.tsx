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
  ChevronDown,
  Layers,
  LayoutGrid,
  Calendar,
} from "lucide-react";

export interface TransitRoute {
  id: string;
  name: string;
  hubName: string;
  terminalCode: string;
  hubTag: string;
  destination: string;
  title: string;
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
    name: "Nyabugogo Gateway",
    hubName: "Nyabugogo Central Bus Terminal",
    terminalCode: "TERMINAL 01",
    hubTag: "National Transit & Intercity Gateway",
    destination: "NYABUGOGO",
    title: "Nyabugogo",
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
      "A key transport hub with strong connectivity across multiple routes.",
    targetSectors: [
      "Mobile Money & FinTech",
      "Telecommunications",
      "Fast-Moving Consumer Goods (FMCG)",
      "Beverages & Food",
    ],
  },
  {
    id: "nyarugenge",
    name: "Nyarugenge CBD Spine",
    hubName: "Downtown Nyarugenge Bus Terminal",
    terminalCode: "TERMINAL 02",
    hubTag: "Financial & Corporate Center",
    destination: "NYARUGENGE",
    title: "Nyarugenge",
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
      "Direct access to corporate headquarters, banking towers, government ministries, and central retail markets in downtown. High concentration of working professionals and commercial traders.",
    targetSectors: [
      "Corporate Banking",
      "Insurance & Investment",
      "B2B Technology",
      "Professional Services",
    ],
  },
  {
    id: "kimironko",
    name: "Kimironko Commercial Express",
    hubName: "Kimironko Commercial Terminal",
    terminalCode: "TERMINAL 03",
    hubTag: "Retail & Consumer Epicenter",
    destination: "KIMIRONKO",
    title: "Kimironko",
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
      "Home to premier commercial open-air markets and shopping complexes. High-frequency consumer traffic connecting residential neighborhoods to vital retail hubs.",
    targetSectors: [
      "Retail & Supermarkets",
      "Dairy & Food Products",
      "Smartphones & Devices",
      "Microfinance",
    ],
  },
  {
    id: "kacyiru",
    name: "Kacyiru Ministries Belt",
    hubName: "Kacyiru Government & Diplomatic Terminal",
    terminalCode: "TERMINAL 04",
    hubTag: "Ministries, Embassies & Media",
    destination: "KACYIRU",
    title: "Kacyiru",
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
    name: "Kimihurura / KCC Corridor",
    hubName: "Kimihurura / Convention Hub",
    terminalCode: "TERMINAL 05",
    hubTag: "Conventions, Dining & Heights",
    destination: "KIMIHURURA",
    title: "Kimihurura",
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
      "Direct transit corridor past Kigali Convention Centre (KCC), Heights, and upscale dining nodes. Premium exposure for tech brands, conferences, and high-purchasing-power audiences.",
    targetSectors: [
      "Hospitality & Tourism",
      "Premium Consumer Brands",
      "FinTech & Mobile Banking",
      "Automotive",
    ],
  },
  {
    id: "kanombe",
    name: "Kanombe Airport Corridor",
    hubName: "Kanombe Terminal & International Airport",
    terminalCode: "TERMINAL 06",
    hubTag: "Airport Gateway & East Metropolis",
    destination: "KANOMBE",
    title: "Kanombe",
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
    name: "Kicukiro Centre & Tech Belt",
    hubName: "Kicukiro Centre Bus Park",
    terminalCode: "TERMINAL 07",
    hubTag: "Residential Density & Universities",
    destination: "KICUKIRO",
    title: "Kicukiro",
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
      "A dynamic urban corridor connecting IPRC, major academic campuses, tech incubators, and high-density family residential communities.",
    targetSectors: [
      "Youth Mobile Packages",
      "E-Commerce & Delivery",
      "Higher Education",
      "Consumer Electronics",
    ],
  },
  {
    id: "gisozi",
    name: "Gisozi Commercial Link",
    hubName: "Gisozi Transit Hub",
    terminalCode: "TERMINAL 08",
    hubTag: "Trade, Timber & Academic Centers",
    destination: "GISOZI",
    title: "Gisozi",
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
      "Commercial link connecting northern districts, ULK (Independent University), and major furniture and construction material trade centers.",
    targetSectors: [
      "Construction & Hardware",
      "Consumer Services",
      "Banking & Microloans",
      "Higher Education",
    ],
  },
  {
    id: "gacuriro",
    name: "Gacuriro & Vision City Route",
    hubName: "Gacuriro / Estate Boulevard",
    terminalCode: "TERMINAL 09",
    hubTag: "Affluent Residential & Vision City",
    destination: "GACURIRO",
    title: "Gacuriro",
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

const PIN_BOUNDS: Record<string, { left: string; top: string; width: string; height: string }> = {
  gacuriro:   { left: "37.5%", top: "15.0%", width: "17%", height: "9%" },
  gisozi:     { left: "70.0%", top: "16.0%", width: "15%", height: "9%" },
  kacyiru:    { left: "90.0%", top: "27.0%", width: "16%", height: "9%" },
  kimihurura: { left: "86.5%", top: "46.0%", width: "21%", height: "9%" },
  nyarugenge: { left: "73.5%", top: "62.0%", width: "21%", height: "9%" },
  kanombe:    { left: "85.0%", top: "77.0%", width: "18%", height: "9%" },
  kicukiro:   { left: "38.5%", top: "74.0%", width: "17%", height: "9%" },
  nyabugogo:  { left: "25.0%", top: "52.8%", width: "21.5%", height: "9.6%" },
  kimironko:  { left: "29.0%", top: "31.0%", width: "18%", height: "9%" },
};

export default function KigaliRouteMap() {
  const [activeRoute, setActiveRoute] = useState<TransitRoute>(KIGALI_KEY_ROUTES[0]);
  const [hoveredRouteId, setHoveredRouteId] = useState<string | null>(null);

  return (
    <div className="rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 overflow-hidden shadow-2xl space-y-0">
      
      {/* ─── Map Header Strip (Client Spec 3) ────────────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] border-b border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
            <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse" />
            <span>Route Coverage</span>
          </div>
          <h3
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Key Routes. <span className="text-[#FF004F]">Greater Reach.</span>
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl">
            Connecting brands across key transport corridors.
          </p>
        </div>

        {/* Controls right strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 self-stretch md:self-auto shrink-0">
          <div className="flex items-center gap-3 bg-[#060913] px-4 py-2.5 rounded-2xl border border-white/10 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] animate-pulse" />
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Corridor</div>
              <div className="text-xs font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                {activeRoute.title} • {activeRoute.passengers}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Main Content: Interactive Vector Map + Real Terminal Photography ─── */}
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
            <div className="absolute top-4 left-4 z-10 hidden sm:block bg-[#0A0F1E] border border-white/10 rounded-2xl p-3 text-[10px] text-slate-300 space-y-1.5 shadow-xl">
              <div className="font-black text-white uppercase tracking-wider text-[9px] flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-[#FF004F]" />
                <span>Transit Arterial Telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 rounded-full bg-[#FF004F]" />
                <span>9 Radiating Destination Corridors</span>
              </div>
            </div>

            {/* ─── Route Network Map (Exact Visual from Client Spec) ─── */}
            <div className="w-full aspect-[990/576] relative my-auto rounded-3xl overflow-hidden border border-[#FF004F]/40 shadow-[0_0_50px_rgba(255,0,79,0.25)] bg-[#070B16] select-none group">
              {/* Authentic Neon Route Map Graphic with Next.js modern WebP/AVIF compression */}
              <Image
                src="/media/kigali-neon-map.jpg"
                alt="Transit Route Network"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center pointer-events-none"
              />

              {/* Ambient radial vignette */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#070B16]/30 via-transparent to-transparent" />

              {/* 9 Interactive Destination Corridor Hotspots (Framing the Graphic Pills Without Duplicate Text) */}
              {KIGALI_KEY_ROUTES.map((route) => {
                const bounds = PIN_BOUNDS[route.id];
                if (!bounds) return null;
                const isActive = route.id === activeRoute.id;
                const isHovered = route.id === hoveredRouteId;

                return (
                  <button
                    key={route.id}
                    onClick={() => setActiveRoute(route)}
                    onMouseEnter={() => setHoveredRouteId(route.id)}
                    onMouseLeave={() => setHoveredRouteId(null)}
                    aria-label={`Inspect ${route.title} corridor`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 rounded-full transition-all duration-300 focus:outline-none ${
                      isActive
                        ? "border-2 border-white ring-4 ring-[#FF004F] shadow-[0_0_25px_#FF004F] bg-[#FF004F]/25 scale-105"
                        : isHovered
                        ? "border-2 border-[#FF004F] shadow-[0_0_15px_#FF004F] bg-[#FF004F]/15 scale-102"
                        : "border border-transparent hover:border-[#FF004F]/40"
                    }`}
                    style={{
                      left: bounds.left,
                      top: bounds.top,
                      width: bounds.width,
                      height: bounds.height,
                    }}
                  >
                    {/* Active Pulsing Radar Beacon */}
                    {isActive && (
                      <span className="absolute -inset-1 rounded-full bg-[#FF004F] animate-ping opacity-40 pointer-events-none" />
                    )}

                    {/* Active Telemetry Tooltip Badge below the pill */}
                    {isActive && (
                      <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 bg-[#0A0F1E] border border-[#FF004F] px-2.5 py-0.5 rounded-full text-[9px] font-mono text-white whitespace-nowrap shadow-xl pointer-events-none flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{route.passengers}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Map Telemetry Bar */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF004F]" />
                <span>Fleet GPS Telemetry: 1°57&apos;S 30°04&apos;E</span>
              </span>
              <span className="text-[#FF004F] font-bold">● Active Fleet Telemetry</span>
            </div>

          </div>

          {/* Right (5 cols): "Explore Route Coverage" Panel (Matching Client Spec 3) */}
          <div className="lg:col-span-5 relative bg-[#090D1A] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
            
            <div className="space-y-5">
              {/* Card Header */}
              <div>
                <h4
                  className="text-xl sm:text-2xl font-black text-white leading-tight"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Explore Route Coverage
                </h4>
              </div>

              {/* Interactive Dropdown Selector */}
              <div className="relative">
                <select
                  value={activeRoute.id}
                  onChange={(e) => {
                    const found = KIGALI_KEY_ROUTES.find((r) => r.id === e.target.value);
                    if (found) setActiveRoute(found);
                  }}
                  className="w-full appearance-none px-4 py-3.5 rounded-2xl bg-[#060913] border border-[#FF004F]/40 text-white font-bold text-sm focus:outline-none focus:border-[#FF004F] transition-all cursor-pointer pr-10"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {KIGALI_KEY_ROUTES.map((route) => (
                    <option key={route.id} value={route.id} className="bg-[#0A0F1C] text-white">
                      {route.title}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#FF004F]">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>

              {/* Route Summary Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeRoute.caption}
              </p>

              {/* Photo & Terminal View */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-white/15 shadow-xl group">
                <Image
                  key={activeRoute.image}
                  src={activeRoute.image}
                  alt={activeRoute.hubName}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                
                {/* Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/90 border border-white/20 text-[9px] font-black text-white uppercase tracking-wider shrink-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activeRoute.terminalCode}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/90 border border-white/20 text-white shadow-lg shrink-0">
                    <span className="text-[9px] font-black tracking-wider uppercase text-white">
                      accelerate <span className="text-[#FF004F]">Network</span>
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-[9px] font-bold text-[#FF004F] uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{activeRoute.hubTag}</span>
                  </div>
                  <div className="text-sm sm:text-base font-black text-white uppercase leading-snug">
                    {activeRoute.hubName}
                  </div>
                </div>
              </div>

              {/* Other Key Routes Pills Grid */}
              <div className="pt-2">
                <div className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-2.5">
                  Other Key Routes
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {KIGALI_KEY_ROUTES.filter((r) => r.id !== activeRoute.id).map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setActiveRoute(r)}
                      className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#FF004F]/40 text-left text-xs font-bold text-slate-200 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      <span className="truncate">{r.title}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-[#FF004F] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      {/* ─── Bottom Bar: 4 Features + CTA (Client Spec 3) ─────────────── */}
      <div className="p-6 sm:p-8 bg-[#0D1426] border-t border-white/10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[#FF004F]" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                City-Wide Visibility
              </div>
              <div className="text-[10px] text-slate-400">Total network presence</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#FF004F]" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Targeted Locations
              </div>
              <div className="text-[10px] text-slate-400">Key commercial hubs</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center shrink-0">
              <LayoutGrid className="w-5 h-5 text-[#FF004F]" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Flexible Fleet Packages
              </div>
              <div className="text-[10px] text-slate-400">Tailored bus volume</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-[#FF004F]" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Tailored Planning
              </div>
              <div className="text-[10px] text-slate-400">Custom flight schedules</div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="col-span-2 lg:col-span-1 flex justify-end">
            <a
              href="#get-on-board"
              className="w-full lg:w-auto px-6 py-3.5 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white text-xs font-black uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#FF004F]/30"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Plan Your Campaign</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}