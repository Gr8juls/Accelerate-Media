"use client";

import React, { useState, memo } from "react";
import Image from "next/image";
import { MapPin, Navigation, Bus, Users, Route, X } from "lucide-react";

export type RouteCategory =
  | "all"
  | "city-centre"
  | "northern"
  | "eastern"
  | "western"
  | "southern"
  | "airport";

export interface RouteLegendItem {
  id: Exclude<RouteCategory, "all">;
  label: string;
  color: string;
  isDashed?: boolean;
  corridorSummary: string;
  activeBuses: string;
  dailyReach: string;
  keyStops: string;
}

export interface TransitRoute {
  id: string;
  name: string;
  hubType: string;
  corridor: string;
  routeCategory: Exclude<RouteCategory, "all">;
  x: number;
  y: number;
  leftPct: string;
  topPct: string;
  wPct: string;
  hPct: string;
  activeBuses: string;
  dailyCommuters: string;
  peakDwell: string;
  screenCount: string;
  keyLandmarks: string;
}

export const KEY_ROUTE_LEGEND: RouteLegendItem[] = [
  {
    id: "city-centre",
    label: "City Centre Route",
    color: "#FF0055",
    corridorSummary: "Downtown Loop • CBD — Nyarugenge — Kacyiru — Kimironko",
    activeBuses: "85+ Buses",
    dailyReach: "260,000+ Riders/Day",
    keyStops: "CBD Roundabout, CHIC, Kigali Heights, Kimironko Terminal",
  },
  {
    id: "northern",
    label: "Northern Route",
    color: "#FACC15",
    corridorSummary: "Northern Artery • Nyabugogo — Kacyiru — Gisozi Ridge",
    activeBuses: "50+ Buses",
    dailyReach: "185,000+ Riders/Day",
    keyStops: "Nyabugogo Taxi Park, UR Gikondo/Nyarugenge Links, ULK Gisozi",
  },
  {
    id: "eastern",
    label: "Eastern Route",
    color: "#F59E0B",
    corridorSummary: "East–West Spine • Nyabugogo — Central — Nyamirambo",
    activeBuses: "45+ Buses",
    dailyReach: "145,000+ Riders/Day",
    keyStops: "Nyabugogo Interchange, Muhima, Biryogo, Nyamirambo",
  },
  {
    id: "western",
    label: "Western Route",
    color: "#22C55E",
    corridorSummary: "East–South Suburbia • Kimironko — Sonatubes — Kicukiro",
    activeBuses: "40+ Buses",
    dailyReach: "120,000+ Riders/Day",
    keyStops: "Sonatubes, Rwandex, IPRC Kicukiro, Kanombe Corridor",
  },
  {
    id: "southern",
    label: "Southern Route",
    color: "#0EA5E9",
    corridorSummary: "Cross-City Connector • Remera — Central — Nyakabanda",
    activeBuses: "38+ Buses",
    dailyReach: "110,000+ Riders/Day",
    keyStops: "Remera Gisimenti, Kinamba, Downtown CBD, Nyakabanda",
  },
  {
    id: "airport",
    label: "Airport Shuttle",
    color: "#FF0055",
    isDashed: true,
    corridorSummary: "Executive Express • CBD — Convention Centre — Kanombe Airport",
    activeBuses: "18+ Express Buses",
    dailyReach: "42,000+ Travelers & Staff/Day",
    keyStops: "Kigali CBD, KCC Roundabout, Remera, Kigali International Airport",
  },
];

export const KIGALI_KEY_ROUTES: TransitRoute[] = [
  {
    id: "gisozi",
    name: "Gisozi",
    hubType: "Northern Hill & University District",
    corridor: "Northern & City Centre Corridors",
    routeCategory: "city-centre",
    x: 246,
    y: 96,
    leftPct: "24.1%",
    topPct: "21.1%",
    wPct: "13%",
    hPct: "8.5%",
    activeBuses: "32+ Buses",
    dailyCommuters: "85,000+ Riders/Day",
    peakDwell: "38 Min Avg Ride",
    screenCount: "64 Dual-HD Displays",
    keyLandmarks: "ULK University, Gisozi Commercial Hub, Kagugu Link",
  },
  {
    id: "remera",
    name: "Remera",
    hubType: "Amahoro Stadium & Kisimenti Interchange",
    corridor: "Southern & Eastern Express Routes",
    routeCategory: "southern",
    x: 388,
    y: 62,
    leftPct: "44.5%",
    topPct: "13.6%",
    wPct: "14%",
    hPct: "8.5%",
    activeBuses: "48+ Buses",
    dailyCommuters: "135,000+ Riders/Day",
    peakDwell: "42 Min Avg Ride",
    screenCount: "96 Dual-HD Displays",
    keyLandmarks: "Amahoro National Stadium, BK Arena, Giporoso Transit Park",
  },
  {
    id: "kacyiru",
    name: "Kacyiru",
    hubType: "Government & Diplomatic Corridor",
    corridor: "City Centre & Northern Corridors",
    routeCategory: "city-centre",
    x: 496,
    y: 100,
    leftPct: "60.1%",
    topPct: "21.9%",
    wPct: "13%",
    hPct: "8.5%",
    activeBuses: "44+ Buses",
    dailyCommuters: "110,000+ Riders/Day",
    peakDwell: "35 Min Avg Ride",
    screenCount: "88 Dual-HD Displays",
    keyLandmarks: "Ministries District, US Embassy, Kigali Public Library",
  },
  {
    id: "nyabugogo",
    name: "Nyabugogo",
    hubType: "Kigali Primary Mega-Terminal",
    corridor: "Northern & Eastern Mainlines",
    routeCategory: "northern",
    x: 598,
    y: 105,
    leftPct: "74.7%",
    topPct: "23.0%",
    wPct: "16%",
    hPct: "8.5%",
    activeBuses: "75+ Buses",
    dailyCommuters: "250,000+ Riders/Day",
    peakDwell: "44 Min Avg Ride",
    screenCount: "150+ Dual-HD Displays",
    keyLandmarks: "Nyabugogo Mega Taxi Park, Muhima Markets, Regional Bus Hub",
  },
  {
    id: "kimironko",
    name: "Kimironko",
    hubType: "Eastern Residential & Market Hub",
    corridor: "City Centre & Western Loop",
    routeCategory: "city-centre",
    x: 588,
    y: 166,
    leftPct: "73.3%",
    topPct: "36.4%",
    wPct: "16%",
    hPct: "8.5%",
    activeBuses: "46+ Buses",
    dailyCommuters: "140,000+ Riders/Day",
    peakDwell: "40 Min Avg Ride",
    screenCount: "92 Dual-HD Displays",
    keyLandmarks: "Kimironko Market, Simba Center, ALU & Adventist Corridors",
  },
  {
    id: "nyamirambo",
    name: "Nyamirambo",
    hubType: "High-Density Consumer Community",
    corridor: "Eastern & City Centre Spurs",
    routeCategory: "eastern",
    x: 214,
    y: 235,
    leftPct: "19.5%",
    topPct: "51.5%",
    wPct: "18%",
    hPct: "8.5%",
    activeBuses: "38+ Buses",
    dailyCommuters: "115,000+ Riders/Day",
    peakDwell: "45 Min Avg Ride",
    screenCount: "76 Dual-HD Displays",
    keyLandmarks: "Kigali Pelé Stadium, Biryogo Retail Mile, Cosmos Junction",
  },
  {
    id: "kigali-cbd",
    name: "Kigali CBD",
    hubType: "Central Business & Financial Core",
    corridor: "All 6 Network Corridors Converge",
    routeCategory: "city-centre",
    x: 348,
    y: 255,
    leftPct: "38.8%",
    topPct: "55.9%",
    wPct: "15%",
    hPct: "8.5%",
    activeBuses: "85+ Buses",
    dailyCommuters: "260,000+ Riders/Day",
    peakDwell: "36 Min Avg Ride",
    screenCount: "170+ Dual-HD Displays",
    keyLandmarks: "Kigali City Tower, Bank of Kigali HQ, M Peace Plaza, CHIC",
  },
  {
    id: "nyakabanda",
    name: "Nyakabanda",
    hubType: "South-Western Commuter Belt",
    corridor: "Southern & City Centre Corridors",
    routeCategory: "southern",
    x: 322,
    y: 315,
    leftPct: "35.1%",
    topPct: "69.1%",
    wPct: "17%",
    hPct: "8.5%",
    activeBuses: "30+ Buses",
    dailyCommuters: "78,000+ Riders/Day",
    peakDwell: "40 Min Avg Ride",
    screenCount: "60 Dual-HD Displays",
    keyLandmarks: "Nyakabanda Junction, Kimisagara Youth Centre Corridor",
  },
  {
    id: "kicukiro",
    name: "Kicukiro",
    hubType: "Industrial, Education & Suburban Hub",
    corridor: "Western Corridor & Sonatubes Link",
    routeCategory: "western",
    x: 602,
    y: 232,
    leftPct: "75.3%",
    topPct: "50.9%",
    wPct: "14%",
    hPct: "8.5%",
    activeBuses: "42+ Buses",
    dailyCommuters: "120,000+ Riders/Day",
    peakDwell: "43 Min Avg Ride",
    screenCount: "84 Dual-HD Displays",
    keyLandmarks: "Kicukiro Centre, IPRC Kigali, Sonatubes Business Park",
  },
  {
    id: "airport",
    name: "Kigali International Airport",
    hubType: "International Arrivals & Kanombe Gateway",
    corridor: "Dedicated Airport Shuttle Express",
    routeCategory: "airport",
    x: 688,
    y: 384,
    leftPct: "87.6%",
    topPct: "84.2%",
    wPct: "22%",
    hPct: "15%",
    activeBuses: "18+ Express Shuttles",
    dailyCommuters: "42,000+ Travelers & Staff/Day",
    peakDwell: "34 Min Avg Ride",
    screenCount: "36 Dual-HD Displays",
    keyLandmarks: "Kigali International Airport, Kanombe Terminal, Remera Link",
  },
];

const KigaliRouteMap = memo(function KigaliRouteMap() {
  const [activeCategory, setActiveCategory] = useState<RouteCategory>("all");
  const [selectedHub, setSelectedHub] = useState<TransitRoute | null>(null);

  const toggleCategory = (cat: Exclude<RouteCategory, "all">) => {
    setSelectedHub(null);
    setActiveCategory((prev) => (prev === cat ? "all" : cat));
  };

  const selectHub = (hub: TransitRoute) => {
    setSelectedHub((prev) => (prev?.id === hub.id ? null : hub));
    setActiveCategory(hub.routeCategory);
  };

  const resetFilter = () => {
    setActiveCategory("all");
    setSelectedHub(null);
  };

  const activeLegendInfo =
    activeCategory !== "all"
      ? KEY_ROUTE_LEGEND.find((item) => item.id === activeCategory) ?? null
      : null;

  return (
    <div id="kigali-route-map" className="relative w-full">
      {/* Main Band 2 Grid: Left Title Rail + Exact Client Kigali Map & Dedicated KEY ROUTES Track */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
        {/* ─── Left Column: KIGALI NETWORK COVERAGE ─── */}
        <div className="lg:col-span-3 space-y-3 sm:space-y-4 z-10 text-left">
          <div className="space-y-0.5">
            <span
              className="block text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#FF0055]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              KIGALI
            </span>
            <h3
              className="text-2xl sm:text-3xl lg:text-[2.1rem] xl:text-[2.3rem] font-black uppercase leading-[1.04] tracking-tight text-white"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              NETWORK
              <br />
              COVERAGE
            </h3>
          </div>

          <div className="w-16 h-1.5 rounded-full bg-[#FF0055] shadow-[0_0_16px_rgba(255,0,85,0.65)]" />

          <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[280px]">
            Strategic coverage across all major routes, key districts and
            high-traffic areas.
          </p>
        </div>

        {/* ─── Right Column: Exact Client Map Artwork + Interactive Hotspot Overlays + Top-Right KEY ROUTES ─── */}
        <div className="lg:col-span-9 flex flex-col">
          <div className="sm:grid sm:grid-cols-[minmax(0,1fr)_184px] md:grid-cols-[minmax(0,1fr)_206px] xl:grid-cols-[minmax(0,1fr)_218px] sm:items-start sm:gap-3 lg:gap-4">
            {/* Exact Client Map Artwork (1392x912 aspect ~ 1.526:1) */}
            <div className="relative w-full aspect-[1392/912] max-w-[920px] mx-auto select-none overflow-hidden rounded-xl">
              <Image
                src="/images/routes/kigali-exact-map.webp"
                alt="Interactive Kigali Network Coverage Map showing City Centre, Northern, Eastern, Western, Southern, and Airport Shuttle routes across all districts"
                fill
                loading="lazy"
                decoding="async"
                quality={88}
                sizes="(max-width: 640px) 96vw, (max-width: 1024px) 78vw, 900px"
                className="object-contain object-center"
              />

              {/* Subtle Interactive Hub Hotspots aligned accurately over the client's map badges */}
              <div className="hidden sm:block absolute inset-0">
                {KIGALI_KEY_ROUTES.map((hub) => {
                  const isSelected = selectedHub?.id === hub.id;
                  const matchesCategory = activeCategory === hub.routeCategory;
                  const isHighlighted = isSelected || matchesCategory;

                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => selectHub(hub)}
                      aria-label={`View ${hub.name} corridor details`}
                      aria-pressed={isSelected}
                      style={{
                        left: hub.leftPct,
                        top: hub.topPct,
                        width: hub.wPct,
                        height: hub.hPct,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg cursor-pointer transition-[box-shadow,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isHighlighted
                          ? "bg-[#FF0055]/15 ring-2 ring-white/90 shadow-[0_0_20px_rgba(255,0,85,0.8)]"
                          : "hover:bg-[#FF0055]/10 hover:ring-1 hover:ring-[#FF0055]/85"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Dedicated Top-Right Legend Column + North Compass on sm+ screens (never overlaps map) */}
            <div className="hidden sm:flex flex-col items-end gap-4 pt-1">
              <div className="w-full rounded-xl bg-[#0B090E]/96 border border-white/25 px-3 md:px-3.5 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
                <div
                  className="text-[11px] font-black uppercase tracking-[0.18em] text-white text-center pb-2 mb-2 border-b border-white/15"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  KEY ROUTES
                </div>
                <ul className="space-y-1.5">
                  {KEY_ROUTE_LEGEND.map((item) => {
                    const isActive = activeCategory === item.id;
                    const isDimmed = activeCategory !== "all" && !isActive;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleCategory(item.id)}
                          aria-pressed={isActive}
                          className={`w-full flex items-center gap-2 md:gap-2.5 text-left px-1.5 py-0.5 rounded-md transition-opacity duration-200 cursor-pointer hover:bg-white/10 ${
                            isActive ? "bg-white/10 ring-1 ring-[#FF0055]/60" : ""
                          } ${isDimmed ? "opacity-45 hover:opacity-90" : "opacity-100"}`}
                        >
                          {item.isDashed ? (
                            <span className="inline-flex items-center w-6 md:w-7 shrink-0 gap-0.5">
                              <span className="h-[2.5px] w-2 md:w-2.5 rounded-full bg-[#FF0055]" />
                              <span className="h-[2.5px] w-1 md:w-1.5 rounded-full bg-white" />
                              <span className="h-[2.5px] w-1.5 md:w-2 rounded-full bg-[#FF0055]" />
                            </span>
                          ) : (
                            <span
                              className="h-[3px] w-6 md:w-7 rounded-full shrink-0"
                              style={{ backgroundColor: item.color }}
                            />
                          )}
                          <span className="text-[11px] md:text-[11.5px] font-medium text-slate-100 whitespace-nowrap">
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* North Compass Arrow cleanly aligned beneath KEY ROUTES */}
              <div
                className="flex flex-col items-center gap-0.5 pr-4 select-none pointer-events-none"
                aria-hidden="true"
              >
                <span
                  className="text-xs font-extrabold text-white/85 tracking-widest"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  N
                </span>
                <Navigation className="w-3.5 h-3.5 text-white fill-white -rotate-45" />
              </div>
            </div>
          </div>

          {/* ─── Mobile Controls: Clean Tap-to-Filter Key Routes + District Chips (< 640px) ─── */}
          <div className="sm:hidden mt-3 space-y-3">
            <div className="rounded-xl bg-[#0D0A10]/90 border border-white/15 p-3">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-[11px] font-black uppercase tracking-[0.16em] text-white"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  KEY ROUTES
                </span>
                {activeCategory !== "all" && (
                  <button
                    type="button"
                    onClick={resetFilter}
                    className="text-[11px] font-bold text-[#FF0055] underline cursor-pointer"
                  >
                    Show All
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-1.5">
                {KEY_ROUTE_LEGEND.map((item) => {
                  const isActive = activeCategory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCategory(item.id)}
                      className={`flex items-center gap-2 px-2 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#FF0055]/15 border-[#FF0055] text-white"
                          : "bg-white/[0.03] border-white/10 text-slate-200"
                      }`}
                    >
                      {item.isDashed ? (
                        <span className="inline-flex items-center w-5 shrink-0 gap-0.5">
                          <span className="h-[2.5px] w-2 bg-[#FF0055]" />
                          <span className="h-[2.5px] w-1 bg-white" />
                          <span className="h-[2.5px] w-1.5 bg-[#FF0055]" />
                        </span>
                      ) : (
                        <span
                          className="h-[3px] w-5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                      )}
                      <span className="text-[11px] font-semibold truncate">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {KIGALI_KEY_ROUTES.map((hub) => {
                const isSelected = selectedHub?.id === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => selectHub(hub)}
                    className={`px-2.5 py-1.5 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#FF0055] border-white text-white"
                        : "bg-[#140E18] border-[#FF0055]/45 text-slate-100"
                    }`}
                  >
                    {hub.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── Booking Availability Notice (matches mockup below map) ─── */}
          <div className="mt-4 sm:mt-5 flex items-center justify-center gap-2 text-center px-2">
            <MapPin className="w-4 h-4 text-[#FF0055] shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] italic text-slate-300">
              Routes are subject to availability and confirmed at the campaign
              booking stage.
            </p>
          </div>

          {/* ─── Optional Interactive Route / Hub Details Drawer when a user clicks a hub or route ─── */}
          {(selectedHub || activeLegendInfo) && (
            <div className="mt-4 rounded-xl bg-[#110C15]/95 border border-[#FF0055]/45 p-4 sm:px-5 sm:py-4 shadow-[0_12px_36px_rgba(255,0,85,0.18)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-[#FF0055]" />
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF0055]"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {selectedHub ? selectedHub.hubType : "Active Network Corridor"}
                    </span>
                  </div>
                  <h4
                    className="text-base sm:text-lg font-extrabold text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {selectedHub ? selectedHub.name : activeLegendInfo?.label}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {selectedHub
                      ? selectedHub.keyLandmarks
                      : activeLegendInfo?.corridorSummary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetFilter}
                  aria-label="Reset route selection"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <Bus className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span className="font-semibold">
                    {selectedHub
                      ? selectedHub.activeBuses
                      : activeLegendInfo?.activeBuses}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <Users className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span className="font-semibold">
                    {selectedHub
                      ? selectedHub.dailyCommuters
                      : activeLegendInfo?.dailyReach}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <Route className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <span className="truncate font-semibold">
                    {selectedHub ? selectedHub.corridor : activeLegendInfo?.keyStops}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default KigaliRouteMap;
