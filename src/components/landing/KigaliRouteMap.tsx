"use client";

import React, { useState, useId, memo } from "react";
import { MapPin, Plane, Navigation, Bus, Users, Route, X } from "lucide-react";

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
  activeBuses: string;
  dailyCommuters: string;
  peakDwell: string;
  screenCount: string;
  keyLandmarks: string;
  labelAlign?: "top" | "bottom" | "left" | "right";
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
    x: 332,
    y: 162,
    activeBuses: "32+ Buses",
    dailyCommuters: "85,000+ Riders/Day",
    peakDwell: "38 Min Avg Ride",
    screenCount: "64 Dual-HD Displays",
    keyLandmarks: "ULK University, Gisozi Commercial Hub, Kagugu Link",
    labelAlign: "left",
  },
  {
    id: "remera",
    name: "Remera",
    hubType: "Amahoro Stadium & Kisimenti Interchange",
    corridor: "Southern & Eastern Express Routes",
    routeCategory: "southern",
    x: 454,
    y: 138,
    activeBuses: "48+ Buses",
    dailyCommuters: "135,000+ Riders/Day",
    peakDwell: "42 Min Avg Ride",
    screenCount: "96 Dual-HD Displays",
    keyLandmarks: "Amahoro National Stadium, BK Arena, Giporoso Transit Park",
    labelAlign: "top",
  },
  {
    id: "kacyiru",
    name: "Kacyiru",
    hubType: "Government & Diplomatic Corridor",
    corridor: "City Centre & Northern Corridors",
    routeCategory: "city-centre",
    x: 590,
    y: 196,
    activeBuses: "44+ Buses",
    dailyCommuters: "110,000+ Riders/Day",
    peakDwell: "35 Min Avg Ride",
    screenCount: "88 Dual-HD Displays",
    keyLandmarks: "Ministries District, US Embassy, Kigali Public Library",
    labelAlign: "top",
  },
  {
    id: "nyabugogo",
    name: "Nyabugogo",
    hubType: "Kigali Primary Mega-Terminal",
    corridor: "Northern & Eastern Mainlines",
    routeCategory: "northern",
    x: 735,
    y: 202,
    activeBuses: "75+ Buses",
    dailyCommuters: "250,000+ Riders/Day",
    peakDwell: "44 Min Avg Ride",
    screenCount: "150+ Dual-HD Displays",
    keyLandmarks: "Nyabugogo Mega Taxi Park, Muhima Markets, Regional Bus Hub",
    labelAlign: "top",
  },
  {
    id: "kimironko",
    name: "Kimironko",
    hubType: "Eastern Residential & Market Hub",
    corridor: "City Centre & Western Loop",
    routeCategory: "city-centre",
    x: 678,
    y: 278,
    activeBuses: "46+ Buses",
    dailyCommuters: "140,000+ Riders/Day",
    peakDwell: "40 Min Avg Ride",
    screenCount: "92 Dual-HD Displays",
    keyLandmarks: "Kimironko Market, Simba Center, ALU & Adventist Corridors",
    labelAlign: "right",
  },
  {
    id: "kigali-cbd",
    name: "Kigali CBD",
    hubType: "Central Business & Financial Core",
    corridor: "All 6 Network Corridors Converge",
    routeCategory: "city-centre",
    x: 425,
    y: 422,
    activeBuses: "85+ Buses",
    dailyCommuters: "260,000+ Riders/Day",
    peakDwell: "36 Min Avg Ride",
    screenCount: "170+ Dual-HD Displays",
    keyLandmarks: "Kigali City Tower, Bank of Kigali HQ, M Peace Plaza, CHIC",
    labelAlign: "bottom",
  },
  {
    id: "nyamirambo",
    name: "Nyamirambo",
    hubType: "High-Density Consumer Community",
    corridor: "Eastern & City Centre Spurs",
    routeCategory: "eastern",
    x: 222,
    y: 425,
    activeBuses: "38+ Buses",
    dailyCommuters: "115,000+ Riders/Day",
    peakDwell: "45 Min Avg Ride",
    screenCount: "76 Dual-HD Displays",
    keyLandmarks: "Kigali Pelé Stadium, Biryogo Retail Mile, Cosmos Junction",
    labelAlign: "top",
  },
  {
    id: "nyakabanda",
    name: "Nyakabanda",
    hubType: "South-Western Commuter Belt",
    corridor: "Southern & City Centre Corridors",
    routeCategory: "southern",
    x: 454,
    y: 500,
    activeBuses: "30+ Buses",
    dailyCommuters: "78,000+ Riders/Day",
    peakDwell: "40 Min Avg Ride",
    screenCount: "60 Dual-HD Displays",
    keyLandmarks: "Nyakabanda Junction, Kimisagara Youth Centre Corridor",
    labelAlign: "left",
  },
  {
    id: "kicukiro",
    name: "Kicukiro",
    hubType: "Industrial, Education & Suburban Hub",
    corridor: "Western Corridor & Sonatubes Link",
    routeCategory: "western",
    x: 708,
    y: 388,
    activeBuses: "42+ Buses",
    dailyCommuters: "120,000+ Riders/Day",
    peakDwell: "43 Min Avg Ride",
    screenCount: "84 Dual-HD Displays",
    keyLandmarks: "Kicukiro Centre, IPRC Kigali, Sonatubes Business Park",
    labelAlign: "top",
  },
  {
    id: "airport",
    name: "Kigali International Airport",
    hubType: "International Arrivals & Kanombe Gateway",
    corridor: "Dedicated Airport Shuttle Express",
    routeCategory: "airport",
    x: 822,
    y: 562,
    activeBuses: "18+ Express Shuttles",
    dailyCommuters: "42,000+ Travelers & Staff/Day",
    peakDwell: "34 Min Avg Ride",
    screenCount: "36 Dual-HD Displays",
    keyLandmarks: "Kigali International Airport, Kanombe Terminal, Remera Link",
    labelAlign: "right",
  },
];

// Deterministic organic Kigali City perimeter path (matching the scalloped district outline in the mockup)
const KIGALI_BOUNDARY_PATH = `
  M 538 36
  C 552 38, 566 56, 582 54
  C 598 52, 610 68, 616 84
  C 624 102, 614 118, 622 132
  C 634 146, 658 142, 672 154
  C 686 168, 706 164, 720 144
  C 738 122, 756 124, 760 146
  C 764 166, 752 184, 764 198
  C 778 214, 798 206, 808 222
  C 818 238, 806 254, 818 270
  C 832 288, 860 288, 872 308
  C 884 328, 870 348, 886 364
  C 902 380, 932 372, 944 392
  C 956 412, 940 434, 916 446
  C 894 458, 872 478, 856 494
  C 838 512, 812 510, 788 502
  C 762 492, 742 512, 718 522
  C 696 532, 690 562, 668 574
  C 644 586, 626 576, 608 588
  C 588 602, 566 600, 548 584
  C 532 570, 514 558, 492 566
  C 470 574, 460 594, 434 596
  C 408 598, 392 586, 366 592
  C 340 598, 326 606, 298 602
  C 272 598, 260 582, 236 588
  C 214 594, 198 582, 200 558
  C 202 534, 186 520, 176 498
  C 166 476, 172 456, 148 450
  C 122 444, 102 458, 82 442
  C 62 426, 72 400, 58 378
  C 46 358, 34 344, 48 318
  C 62 292, 84 294, 96 272
  C 108 248, 92 224, 114 206
  C 138 186, 166 200, 182 184
  C 198 168, 196 146, 218 134
  C 240 122, 268 128, 286 114
  C 304 100, 296 76, 320 62
  C 344 48, 372 64, 392 54
  C 412 44, 420 26, 444 26
  C 466 26, 480 42, 504 38
  C 518 36, 528 35, 538 36 Z
`;

const ROUTE_POLYLINES: Array<{
  category: Exclude<RouteCategory, "all">;
  color: string;
  strokeWidth?: number;
  isDashed?: boolean;
  d: string;
}> = [
  // Minor City Centre pink ring & arterial branches
  {
    category: "city-centre",
    color: "#FF0055",
    strokeWidth: 4.5,
    d: "M 332 162 C 378 138, 420 132, 454 138 C 482 144, 535 162, 590 196 C 632 224, 658 250, 678 278 M 332 162 C 358 212, 396 276, 440 330 M 590 196 C 562 238, 548 272, 560 315 M 678 278 C 638 292, 598 302, 560 315 M 164 432 C 194 422, 208 424, 222 425 C 268 428, 340 442, 425 422 C 472 412, 514 384, 560 315 M 425 422 C 455 446, 464 472, 454 500 C 446 524, 426 554, 405 588 M 310 434 L 284 486 M 454 500 C 490 480, 526 456, 558 432 C 594 406, 616 420, 652 442",
  },
  // Northern Route (bright gold)
  {
    category: "northern",
    color: "#FACC15",
    strokeWidth: 4.5,
    d: "M 735 202 C 696 218, 658 216, 636 250 C 618 282, 608 320, 588 358 M 735 202 C 742 174, 738 148, 725 130 M 588 358 C 562 394, 534 402, 492 384 C 452 368, 412 374, 384 384",
  },
  // Eastern Route (warm gold / amber)
  {
    category: "eastern",
    color: "#F59E0B",
    strokeWidth: 4.2,
    d: "M 426 374 C 368 386, 326 408, 296 446 C 276 472, 250 452, 222 425 M 588 358 C 570 398, 542 424, 522 448",
  },
  // Western Route (emerald green)
  {
    category: "western",
    color: "#22C55E",
    strokeWidth: 4.5,
    d: "M 588 358 C 636 372, 678 380, 708 388 C 756 406, 804 446, 846 472 M 644 374 L 634 422",
  },
  // Southern Route (sky blue)
  {
    category: "southern",
    color: "#0EA5E9",
    strokeWidth: 4.5,
    d: "M 454 138 C 472 174, 488 202, 494 234 M 494 234 C 522 232, 548 238, 566 256 M 494 234 C 470 264, 434 292, 400 282 C 362 270, 322 296, 282 324 C 244 350, 214 364, 178 344 M 494 234 C 504 284, 514 334, 492 384 C 476 420, 488 446, 514 468 C 546 494, 578 524, 628 544",
  },
  // Airport Shuttle (dashed pink + white corridor leading to Kanombe terminal)
  {
    category: "airport",
    color: "#FF0055",
    strokeWidth: 4.5,
    isDashed: true,
    d: "M 425 422 C 476 424, 526 432, 574 456 C 632 486, 686 520, 742 544 C 770 556, 792 560, 816 562",
  },
];

// Secondary subtle white junction dots matching map intersections in mockup
const JUNCTION_DOTS = [
  { x: 440, y: 330 },
  { x: 560, y: 315 },
  { x: 588, y: 358 },
  { x: 494, y: 234 },
  { x: 566, y: 256 },
  { x: 492, y: 384 },
  { x: 354, y: 214 },
  { x: 304, y: 434 },
  { x: 522, y: 448 },
  { x: 642, y: 490 },
  { x: 758, y: 416 },
];

const KigaliRouteMap = memo(function KigaliRouteMap() {
  const uid = useId().replace(/:/g, "");
  const clipId = `kigali-city-clip-${uid}`;
  const glowFilterId = `kigali-pink-glow-${uid}`;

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
      {/* Main Band 2 Grid: Left Title Rail + Right Map & KEY ROUTES Legend */}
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

        {/* ─── Right Column: Interactive Map Track + Dedicated Top-Right Legend Column ─── */}
        <div className="lg:col-span-9 flex flex-col">
          <div className="sm:grid sm:grid-cols-[minmax(0,1fr)_184px] md:grid-cols-[minmax(0,1fr)_206px] xl:grid-cols-[minmax(0,1fr)_218px] sm:items-start sm:gap-3 lg:gap-4">
            {/* Interactive SVG Kigali Silhouette + Terrain + Corridors + Pins */}
            <div className="relative w-full aspect-[1000/645] max-w-[920px] mx-auto select-none">
            <svg
              viewBox="0 0 1000 645"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Interactive Kigali Network Coverage Map showing key bus routes and districts"
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={KIGALI_BOUNDARY_PATH} />
                </clipPath>

                <filter id={glowFilterId} x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow
                    dx="0"
                    dy="0"
                    stdDeviation="5"
                    floodColor="#FF0055"
                    floodOpacity="0.85"
                  />
                </filter>
              </defs>

              {/* Soft Airport runway graphic extending out of SE corridor */}
              <g opacity="0.72" transform="translate(680, 502) rotate(22)">
                <rect
                  x="0"
                  y="14"
                  width="210"
                  height="26"
                  rx="4"
                  fill="#0B2214"
                  stroke="#365E38"
                  strokeWidth="1.2"
                />
                <line
                  x1="12"
                  y1="27"
                  x2="196"
                  y2="27"
                  stroke="#D4AF37"
                  strokeWidth="1.8"
                  strokeDasharray="10 7"
                />
                <rect x="42" y="42" width="90" height="8" rx="2" fill="#1C3522" />
              </g>

              {/* Deep emerald satellite city terrain clipped cleanly inside Kigali City outline */}
              <g clipPath={`url(#${clipId})`}>
                <rect x="20" y="15" width="940" height="600" fill="#0A2B14" />
                <image
                  href="/images/routes/kigali-terrain-clean.webp"
                  x="20"
                  y="15"
                  width="940"
                  height="600"
                  preserveAspectRatio="xMidYMid slice"
                  opacity="0.92"
                />
                {/* Subtle dark center vignette so pink/yellow/blue route lines pop */}
                <radialGradient id={`vignette-${uid}`} cx="48%" cy="50%" r="58%">
                  <stop offset="0%" stopColor="#041208" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#030A05" stopOpacity="0.52" />
                </radialGradient>
                <rect
                  x="20"
                  y="15"
                  width="940"
                  height="600"
                  fill={`url(#vignette-${uid})`}
                />
              </g>

              {/* Glowing Neon Magenta Kigali Perimeter Border */}
              <path
                d={KIGALI_BOUNDARY_PATH}
                fill="none"
                stroke="#FF0055"
                strokeWidth="7"
                opacity="0.28"
                strokeLinejoin="round"
              />
              <path
                d={KIGALI_BOUNDARY_PATH}
                fill="none"
                stroke="#FF0055"
                strokeWidth="3.2"
                strokeLinejoin="round"
                filter={`url(#${glowFilterId})`}
              />

              {/* Arterial Bus Route Lines */}
              {ROUTE_POLYLINES.map((line, idx) => {
                const isSelected =
                  activeCategory === "all" || activeCategory === line.category;
                const opacity = isSelected ? 0.96 : 0.22;
                return (
                  <g
                    key={`${line.category}-${idx}`}
                    style={{ opacity }}
                    className="transition-opacity duration-300"
                  >
                    {/* Soft glow halo under active line */}
                    <path
                      d={line.d}
                      fill="none"
                      stroke={line.color}
                      strokeWidth={(line.strokeWidth ?? 4.2) + 4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={activeCategory === line.category ? 0.35 : 0.16}
                    />
                    {line.isDashed ? (
                      <>
                        <path
                          d={line.d}
                          fill="none"
                          stroke="#FF0055"
                          strokeWidth="4.8"
                          strokeLinecap="round"
                        />
                        <path
                          d={line.d}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2.8"
                          strokeDasharray="10 12"
                          strokeLinecap="round"
                        />
                      </>
                    ) : (
                      <path
                        d={line.d}
                        fill="none"
                        stroke={line.color}
                        strokeWidth={line.strokeWidth ?? 4.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                  </g>
                );
              })}

              {/* Secondary Junction White Glow Dots */}
              {JUNCTION_DOTS.map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="7" fill="#FFFFFF" opacity="0.22" />
                  <circle cx={pt.x} cy={pt.y} r="3.6" fill="#FFFFFF" />
                </g>
              ))}

              {/* Interactive Hub Dots on Map */}
              {KIGALI_KEY_ROUTES.filter((h) => h.id !== "airport").map((hub) => {
                const isActive =
                  selectedHub?.id === hub.id || activeCategory === hub.routeCategory;
                return (
                  <g
                    key={hub.id}
                    className="cursor-pointer"
                    onClick={() => selectHub(hub)}
                  >
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isActive ? 11 : 8}
                      fill={hub.routeCategory === "city-centre" ? "#FF0055" : "#FFFFFF"}
                      opacity={isActive ? 0.36 : 0.2}
                    />
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isActive ? 5.5 : 4.5}
                      fill="#FFFFFF"
                      stroke="#FF0055"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              {/* Center "Kigali" Pin Emblem */}
              <g transform="translate(465, 290)" className="pointer-events-none">
                <path
                  d="M 0 0 C -13 -14, -22 -24, -22 -36 A 22 22 0 1 1 22 -36 C 22 -24, 13 -14, 0 0 Z"
                  fill="#FF0055"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-36" r="7.5" fill="#0B070D" />
                <text
                  x="30"
                  y="-24"
                  fill="#FFFFFF"
                  fontSize="36"
                  fontWeight="800"
                  fontFamily="Montserrat, sans-serif"
                  letterSpacing="-0.5"
                >
                  Kigali
                </text>
              </g>
            </svg>

            {/* ─── Crisp Clickable District Pill Badges (desktop/tablet positioned accurately around nodes) ─── */}
            <div className="hidden sm:block absolute inset-0 pointer-events-none">
              {KIGALI_KEY_ROUTES.map((hub) => {
                const isSelected = selectedHub?.id === hub.id;
                const matchesCategory = activeCategory === hub.routeCategory;

                if (hub.id === "airport") {
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => selectHub(hub)}
                      style={{ left: "77.5%", top: "82%" }}
                      className={`pointer-events-auto absolute -translate-x-1/4 flex items-center gap-2 rounded-xl bg-[#100A13]/95 border px-2.5 md:px-3 py-1.5 text-left shadow-[0_8px_24px_rgba(0,0,0,0.85)] transition-[transform,border-color,box-shadow] duration-200 cursor-pointer hover:scale-105 ${
                        isSelected || matchesCategory
                          ? "border-[#FF0055] ring-1 ring-[#FF0055]/60 shadow-[0_0_20px_rgba(255,0,85,0.45)]"
                          : "border-[#FF0055]/55 hover:border-[#FF0055]"
                      }`}
                    >
                      <span className="w-7 h-7 rounded-full bg-[#FF0055] text-white flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(255,0,85,0.7)]">
                        <Plane className="w-3.5 h-3.5 fill-current -rotate-45" />
                      </span>
                      <span className="text-[10px] md:text-[11px] font-extrabold text-white leading-[1.12] whitespace-nowrap">
                        Kigali
                        <br />
                        International
                        <br />
                        Airport
                      </span>
                    </button>
                  );
                }

                // Positioning offsets cleanly above/below each coordinate
                const offsetMap: Record<string, { left: string; top: string }> = {
                  gisozi: { left: "26%", top: "17.5%" },
                  remera: { left: "44%", top: "11%" },
                  kacyiru: { left: "56%", top: "18.5%" },
                  nyabugogo: { left: "77%", top: "21.5%" },
                  kimironko: { left: "71%", top: "38.5%" },
                  "kigali-cbd": { left: "41%", top: "61.5%" },
                  nyamirambo: { left: "19%", top: "58.5%" },
                  nyakabanda: { left: "34%", top: "77.5%" },
                  kicukiro: { left: "74.5%", top: "58%" },
                };

                const pos = offsetMap[hub.id] || { left: "50%", top: "50%" };
                const dimmed =
                  activeCategory !== "all" && !matchesCategory && !isSelected;

                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => selectHub(hub)}
                    style={{ left: pos.left, top: pos.top }}
                    aria-pressed={isSelected}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-2.5 md:px-3 py-1 rounded-md text-[11px] md:text-xs font-bold tracking-wide text-white border transition-[transform,opacity,background-color,border-color] duration-200 cursor-pointer whitespace-nowrap shadow-[0_6px_16px_rgba(0,0,0,0.8)] hover:scale-105 ${
                      isSelected || matchesCategory
                        ? "bg-[#FF0055] border-white shadow-[0_0_16px_rgba(255,0,85,0.65)] opacity-100"
                        : "bg-[#120B13]/92 border-[#FF0055]/60 hover:border-[#FF0055]"
                    } ${dimmed ? "opacity-50" : "opacity-100"}`}
                  >
                    {hub.name}
                  </button>
                );
              })}
            </div>
            </div>

            {/* Dedicated Top-Right Legend Column + North Compass on sm+ screens (never overlaps map pins) */}
            <div className="hidden sm:flex flex-col items-end gap-4 pt-1">
              <div className="w-full rounded-xl bg-[#0B090E]/92 backdrop-blur-sm border border-white/25 px-3 md:px-3.5 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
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

          {/* ─── Mobile Controls: Clean Tap-to-Filter Key Routes + District Chips (zero tiny SVG text clutter on < 640px) ─── */}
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

          {/* ─── Optional Interactive Route / Hub Details Drawer when a user clicks a pin or route ─── */}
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
