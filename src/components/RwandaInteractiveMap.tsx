"use client";

import React, { useState, useMemo } from "react";
import {
  RWANDA_ROUTES,
  RWANDA_HUB_KIGALI,
  NETWORK_TOTALS,
  RouteData,
} from "@/data/networkRoutes";
import { Bus, Tv, Users, Calendar, ArrowRight, Clock, Layers } from "lucide-react";

interface RwandaInteractiveMapProps {
  onSelectRouteForProposal?: (route: RouteData) => void;
}

function RwandaInteractiveMap({
  onSelectRouteForProposal,
}: RwandaInteractiveMapProps) {
  const [selectedRoute, setSelectedRoute] = useState<RouteData>(
    RWANDA_ROUTES[0]
  );
  const [activeFilter, setActiveFilter] = useState<
    "all" | "high_demand" | "intercity"
  >("all");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const filteredRoutes = useMemo(
    () =>
      RWANDA_ROUTES.filter((route) => {
        if (activeFilter === "high_demand")
          return route.status === "HIGH_DEMAND";
        if (activeFilter === "intercity") return route.distanceKm > 70;
        return true;
      }),
    [activeFilter]
  );

  return (
    <div className="bg-[#0A0F1C] border border-[#232D42] rounded-2xl overflow-hidden shadow-2xl">
      {/* Map Header Controls */}
      <div className="p-4 sm:p-6 md:p-8 bg-[#0D1424] border-b border-[#1E273D] flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider mb-2">
            National Arterial Network
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-white font-heading">
            Interactive Network Coverage: 11 Commercial Districts
          </h3>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Click on any route or district node to inspect fleet capacity, screen hardware, and audited passenger reach.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#141A2A] p-1.5 rounded-lg border border-[#232D42] self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeFilter === "all"
                ? "bg-[#FF004F] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All 11 Districts
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("high_demand")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeFilter === "high_demand"
                ? "bg-[#FF004F] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            High Frequency Arterials
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("intercity")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeFilter === "intercity"
                ? "bg-[#FF004F] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Long-Haul Express
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Interactive SVG Map Canvas (7 Cols) */}
        <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 bg-[#090D1A] flex flex-col items-center justify-center relative min-h-[340px] sm:min-h-[480px]">
          {/* Subtle Grid overlay for high-tech corporate look */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#FFFFFF 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Compass & Legend */}
          <div className="w-full sm:w-auto sm:absolute sm:top-4 sm:left-4 z-10 mb-3 sm:mb-0 bg-[#0E1526]/95 border border-[#232D42] rounded-lg p-3 text-[11px] text-slate-300 space-y-1.5 shadow-md">
            <div className="font-bold text-white uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-[#FF004F]" />
              Route Telemetry Legend
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] shadow-sm shadow-[#FF004F]"></span>
              <span>Kigali Central Transit Hub</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
              <span>Active Destination District</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#FF004F]"></span>
              <span>Express Artery (Daily Fleet)</span>
            </div>
          </div>

          {/* Vector SVG Map of Rwanda */}
          <div className="w-full max-w-[650px] aspect-[4/3] relative">
            <svg
              viewBox="100 150 700 600"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Simplified stylized outline of Rwanda */}
              <path
                d="M 220 280 
                   Q 300 200 450 210 
                   Q 580 220 680 300 
                   Q 780 400 760 520 
                   Q 730 650 630 680 
                   Q 520 710 400 720 
                   Q 300 700 280 620 
                   Q 220 540 240 430 
                   Q 180 340 220 280 Z"
                fill="#121A2C"
                stroke="#25324B"
                strokeWidth="2.5"
                className="transition-colors duration-300"
              />

              {/* District Regional Subtle Borders */}
              <path
                d="M 380 210 L 450 350 L 500 440 L 410 490 L 420 650"
                fill="none"
                stroke="#1B263C"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 500 440 L 640 440 L 760 520"
                fill="none"
                stroke="#1B263C"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Route connecting lines from Kigali to each destination */}
              {filteredRoutes.map((route) => {
                const isSelected = selectedRoute.id === route.id;
                const isHovered = hoveredNode === route.id;

                return (
                  <g key={`line-${route.id}`}>
                    <line
                      x1={RWANDA_HUB_KIGALI.coordinates.x}
                      y1={RWANDA_HUB_KIGALI.coordinates.y}
                      x2={route.coordinates.x}
                      y2={route.coordinates.y}
                      stroke={
                        isSelected
                          ? "#FF004F"
                          : isHovered
                          ? "#38BDF8"
                          : "#2E3F5F"
                      }
                      strokeWidth={isSelected ? "3.5" : "2"}
                      strokeDasharray={isSelected ? "none" : "3 3"}
                      strokeLinecap="round"
                      className="transition-colors duration-200 cursor-pointer"
                      onClick={() => setSelectedRoute(route)}
                    />
                  </g>
                );
              })}

              {/* Destination District Nodes */}
              {filteredRoutes.map((route) => {
                const isSelected = selectedRoute.id === route.id;
                const isHovered = hoveredNode === route.id;

                return (
                  <g
                    key={`node-${route.id}`}
                    className="cursor-pointer"
                    onClick={() => setSelectedRoute(route)}
                    onMouseEnter={() => setHoveredNode(route.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Highlight halo on selected */}
                    {isSelected && (
                      <circle
                        cx={route.coordinates.x}
                        cy={route.coordinates.y}
                        r="14"
                        fill="none"
                        stroke="#FF004F"
                        strokeWidth="2"
                        className="opacity-70"
                      />
                    )}

                    {/* Outer node circle */}
                    <circle
                      cx={route.coordinates.x}
                      cy={route.coordinates.y}
                      r={isSelected ? "9" : "7"}
                      fill={
                        isSelected
                          ? "#FF004F"
                          : isHovered
                          ? "#38BDF8"
                          : "#1B273E"
                      }
                      stroke={isSelected ? "#FFFFFF" : "#3B4D70"}
                      strokeWidth="2"
                      className="transition-colors duration-200"
                    />

                    {/* Node label */}
                    <text
                      x={route.coordinates.x}
                      y={route.coordinates.y - 14}
                      fill={
                        isSelected
                          ? "#FFFFFF"
                          : isHovered
                          ? "#38BDF8"
                          : "#94A3B8"
                      }
                      fontSize={isSelected ? "14" : "12"}
                      fontWeight={isSelected ? "bold" : "600"}
                      textAnchor="middle"
                      className="select-none font-heading transition-colors duration-200"
                    >
                      {route.destination}
                    </text>
                  </g>
                );
              })}

              {/* Kigali Central Hub Node */}
              <g
                className="cursor-pointer"
                onClick={() => setSelectedRoute(RWANDA_ROUTES[0])}
              >
                <circle
                  cx={RWANDA_HUB_KIGALI.coordinates.x}
                  cy={RWANDA_HUB_KIGALI.coordinates.y}
                  r="18"
                  fill="none"
                  stroke="#FF004F"
                  strokeWidth="2"
                  className="opacity-70"
                />
                <circle
                  cx={RWANDA_HUB_KIGALI.coordinates.x}
                  cy={RWANDA_HUB_KIGALI.coordinates.y}
                  r="11"
                  fill="#FF004F"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text
                  x={RWANDA_HUB_KIGALI.coordinates.x}
                  y={RWANDA_HUB_KIGALI.coordinates.y + 26}
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="select-none font-heading"
                >
                  KIGALI (CENTRAL HUB)
                </text>
              </g>
            </svg>
          </div>

          <div className="text-center mt-3 text-xs text-slate-400">
            Click any node on the map or select from the route list to view corridor telemetry
          </div>
        </div>

        {/* Right Active Corridor Telemetry Panel (5 Cols) */}
        <div className="lg:col-span-5 p-4 sm:p-6 md:p-8 bg-[#0D1424] border-t lg:border-t-0 lg:border-l border-[#1E273D] flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {/* Active Corridor Card */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                  selectedRoute.status === 'HIGH_DEMAND'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {selectedRoute.status.replace('_', ' ')}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#FF004F]" />
                  {selectedRoute.durationMins} Mins Transit
                </span>
              </div>

              <h4 className="text-2xl font-extrabold text-white font-heading">
                {selectedRoute.name}
              </h4>
              <p className="text-xs text-[#FF004F] font-semibold uppercase tracking-wider mt-0.5">
                {selectedRoute.corridor}
              </p>
            </div>

            {/* Crucial Metrics Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-xl bg-[#141C2E] border border-[#232F46]">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Bus className="w-4 h-4 text-[#FF004F]" />
                  <span>Active Buses</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">
                  {selectedRoute.activeBuses} <span className="text-xs font-normal text-slate-400">Coaches</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#141C2E] border border-[#232F46]">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Tv className="w-4 h-4 text-[#FF004F]" />
                  <span>Active Screens</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">
                  {selectedRoute.screensTotal} <span className="text-xs font-normal text-slate-400">Screens</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#141C2E] border border-[#232F46]">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Users className="w-4 h-4 text-[#FF004F]" />
                  <span>Daily Audience</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">
                  {selectedRoute.dailyAudience.toLocaleString()}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#141C2E] border border-[#232F46]">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Calendar className="w-4 h-4 text-[#FF004F]" />
                  <span>Monthly Impressions</span>
                </div>
                <div className="text-2xl font-extrabold text-[#FF004F] font-heading">
                  {selectedRoute.monthlyImpressions}
                </div>
              </div>
            </div>

            {/* Demographic & Screen Specs Detail */}
            <div className="p-4 rounded-xl bg-[#12192A] border border-[#232F46] space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-medium block mb-1">
                  Audience Demographic Cross-Section:
                </span>
                <span className="text-slate-200 font-semibold leading-relaxed">
                  {selectedRoute.passengersDemographics}
                </span>
              </div>

              <div className="pt-2 border-t border-[#1D273D] flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-400">Display Hardware:</span>
                <span className="text-slate-300 font-mono font-medium">
                  {selectedRoute.primeScreenResolution}
                </span>
              </div>

              <div className="pt-2 border-t border-[#1D273D]">
                <span className="text-slate-400 block mb-1">Key Commercial Stops:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRoute.keyStops.map((stop, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 rounded bg-[#1C263A] text-slate-300 text-[11px] border border-[#2C3B57]"
                    >
                      {stop}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="pt-6 border-t border-[#1E273D] space-y-2.5">
            <button
              type="button"
              onClick={() => onSelectRouteForProposal && onSelectRouteForProposal(selectedRoute)}
              className="w-full py-3 px-4 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-md shadow-[#FF004F]/30 transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm text-center"
            >
              <span>Book Space on {selectedRoute.destination} Corridor</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <p className="text-[11px] text-center text-slate-500">
              Guaranteed flighting slot confirmation in 24 business hours
            </p>
          </div>
        </div>
      </div>

      {/* Network Overview Ticker Footer */}
      <div className="bg-[#0B101E] border-t border-[#1E273D] px-4 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-xs text-slate-400">Total National Buses</div>
          <div className="text-lg font-bold text-white font-heading">{NETWORK_TOTALS.totalBuses}+</div>
        </div>
        <div>
          <div className="text-xs text-slate-400">Total Digital Screens</div>
          <div className="text-lg font-bold text-white font-heading">{NETWORK_TOTALS.totalScreens}+</div>
        </div>
        <div>
          <div className="text-xs text-slate-400">Daily Est. Reach</div>
          <div className="text-lg font-bold text-[#FF004F] font-heading">{NETWORK_TOTALS.dailyEstimatedAudience}</div>
        </div>
        <div>
          <div className="text-xs text-slate-400">Monthly Gross Impressions</div>
          <div className="text-lg font-bold text-white font-heading">{NETWORK_TOTALS.monthlyEstimatedImpressions}</div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(RwandaInteractiveMap);
