"use client";

import React, { useState, useCallback } from "react";
import {
  AUDIENCE_OVERVIEW_METRICS,
  DEMOGRAPHICS_DATA,
  PEAK_VIEWING_TIMES,
  COMMUTER_ENGAGEMENT_METRICS,
  ROUTE_PERFORMANCE_METRICS,
} from "@/data/audienceInsights";
import { TrendingUp, Clock, Download } from "lucide-react";

function AudienceCharts() {
  const [activeDemographicTab, setActiveDemographicTab] = useState<
    "age" | "income" | "sectors"
  >("age");

  const handleExportCsv = useCallback(() => {
    const headers = [
      "Express Corridor,Daily Commuters,Active Screens,Avg Duration (mins),Peak Occupancy,Audience Composition",
    ];
    const rows = ROUTE_PERFORMANCE_METRICS.map(
      (row) =>
        `"${row.route}",${row.dailyPassengers},${row.screensCount},${row.avgTransitMins},"${row.peakOccupancyRate}","${row.dominantClass}"`
    );
    const csvContent =
      "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Accelerate_Media_Transit_Telemetry_2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <div className="space-y-8">
      {/* Top 4 KPI Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AUDIENCE_OVERVIEW_METRICS.map((metric, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#384869] transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-medium">{metric.label}</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                {metric.change}
              </span>
            </div>
            <div className="text-3xl font-extrabold text-white font-heading tracking-tight mb-1">
              {metric.value}
            </div>
            <div className="text-[11px] text-slate-400 leading-snug">
              {metric.description}
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics Visualizations Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Peak Viewing Times Commuter Curve Chart (7 Cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-bold uppercase tracking-wider mb-1">
                Hourly Commuter Index
              </div>
              <h4 className="text-lg font-bold text-white font-heading">
                Peak Commuter Viewing Hours & Cabin Density
              </h4>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#FF004F]" />
              Audited 24-Hour Telemetry
            </span>
          </div>

          {/* Custom SVG Bar & Curve Graph */}
          <div className="overflow-x-auto pb-1">
            <div className="h-64 min-w-[440px] sm:min-w-0 w-full flex items-end justify-between gap-1.5 pt-8 pb-2 border-b border-[#232F46] relative">
              {/* Guide Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="border-b border-dashed border-slate-400 w-full text-[10px] text-slate-400 pl-1">
                  100% (Peak Rush)
                </div>
                <div className="border-b border-dashed border-slate-400 w-full text-[10px] text-slate-400 pl-1">
                  75% (Core Transit)
                </div>
                <div className="border-b border-dashed border-slate-400 w-full text-[10px] text-slate-400 pl-1">
                  50% (Inter-District)
                </div>
                <div className="border-b border-dashed border-slate-400 w-full text-[10px] text-slate-400 pl-1">
                  25%
                </div>
              </div>

              {PEAK_VIEWING_TIMES.map((time, idx) => {
                const isPeak = time.passengersIndex >= 90;
                return (
                  <div
                    key={idx}
                    className="flex-1 flex flex-col items-center gap-2 group h-full justify-end z-10 relative"
                  >
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1B273E] text-white text-[10px] py-1 px-2 rounded border border-[#304163] shadow-lg pointer-events-none whitespace-nowrap z-20">
                      {time.hour}: {time.passengersIndex}% ({time.category})
                    </div>

                    {/* Bar */}
                    <div
                      style={{ height: `${time.passengersIndex}%` }}
                      className={`w-full max-w-[28px] rounded-t transition-colors duration-300 ${
                        isPeak
                          ? "bg-gradient-to-t from-[#B80039] to-[#FF004F] group-hover:brightness-125 shadow-sm shadow-[#FF004F]/40"
                          : "bg-[#1E2C44] group-hover:bg-[#2F4468]"
                      }`}
                    />
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white">
                      {time.hour}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#141C2E] border border-[#232F46]">
              <div className="text-slate-400 text-[11px]">Morning Prime</div>
              <div className="text-sm font-bold text-white font-heading">
                06:30 – 09:30
              </div>
              <div className="text-[10px] text-emerald-400">
                98% Avg Seating Index
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#141C2E] border border-[#232F46]">
              <div className="text-slate-400 text-[11px]">Midday Business</div>
              <div className="text-sm font-bold text-white font-heading">
                11:30 – 14:00
              </div>
              <div className="text-[10px] text-slate-300">
                Regional Traders & Freight
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#141C2E] border border-[#232F46]">
              <div className="text-slate-400 text-[11px]">Evening Prime</div>
              <div className="text-sm font-bold text-white font-heading">
                16:30 – 20:00
              </div>
              <div className="text-[10px] text-[#FF004F] font-bold">
                100% Maximum Surge
              </div>
            </div>
          </div>
        </div>

        {/* Right: Demographics Interactive Visualizer (5 Cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-lg font-bold text-white font-heading">
              Audience Demographics
            </h4>
            <div className="flex items-center gap-1 bg-[#141A2A] p-1 rounded-md border border-[#232F46]">
              <button
                type="button"
                onClick={() => setActiveDemographicTab("age")}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  activeDemographicTab === "age"
                    ? "bg-[#FF004F] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Age
              </button>
              <button
                type="button"
                onClick={() => setActiveDemographicTab("income")}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  activeDemographicTab === "income"
                    ? "bg-[#FF004F] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => setActiveDemographicTab("sectors")}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  activeDemographicTab === "sectors"
                    ? "bg-[#FF004F] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sectors
              </button>
            </div>
          </div>

          {/* Demographic Tab View: Age */}
          {activeDemographicTab === 'age' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Primary ridership consists of working professionals, decision makers, and students:
              </p>
              <div className="space-y-3">
                {DEMOGRAPHICS_DATA.ageDistribution.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-white font-semibold">{item.bracket} Years</span>
                      <span className="text-[#FF004F] font-bold font-mono">{item.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#182337] rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${item.percentage}%` }}
                        className="h-full bg-[#FF004F] rounded-full"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demographic Tab View: Income */}
          {activeDemographicTab === 'income' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Monthly household purchasing capacity across intercity travelers (RWF):
              </p>
              <div className="space-y-3">
                {DEMOGRAPHICS_DATA.monthlyHouseholdIncomeRwf.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-white font-semibold">{item.tier}</span>
                      <span className="text-emerald-400 font-bold font-mono">{item.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#182337] rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${item.percentage}%` }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demographic Tab View: Sectors */}
          {activeDemographicTab === 'sectors' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Dominant professional sectors represented in express cabins:
              </p>
              <div className="space-y-3">
                {DEMOGRAPHICS_DATA.occupationSectors.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-white font-semibold">{item.sector}</span>
                      <span className="text-cyan-400 font-bold font-mono">{item.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#182337] rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${item.percentage}%` }}
                        className="h-full bg-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Smartphone & Fintech Penetration Pills */}
          <div className="pt-4 border-t border-[#1E273D] grid grid-cols-2 gap-2 text-xs">
            {DEMOGRAPHICS_DATA.deviceUsageAndFintech.map((fin, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-[#141C2E] border border-[#232F46]">
                <div className="text-[10px] text-slate-400">{fin.metric}</div>
                <div className="text-base font-extrabold text-white font-mono mt-0.5">{fin.rate}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commuter Engagement Benchmarks */}
      <div className="p-6 md:p-8 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-bold uppercase tracking-wider mb-2">
            Independent Verification
          </div>
          <h4 className="text-xl font-bold text-white font-heading">
            Commuter Engagement & Retention Benchmarks
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            Proven biometric and recall studies contrasting in-bus transit screens with traditional outdoor and mobile social channels.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMMUTER_ENGAGEMENT_METRICS.map((eng, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-[#12192A] border border-[#232F46] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">{eng.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#1C273D] text-[#FF004F] font-bold font-mono">
                  {eng.benchmark}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white font-heading">
                  {eng.percentage}%
                </span>
                <span className="text-xs text-emerald-400 font-semibold">Verified Rate</span>
              </div>

              <div className="h-1.5 w-full bg-[#1A2438] rounded-full overflow-hidden">
                <div 
                  style={{ width: `${eng.percentage}%` }}
                  className="h-full bg-gradient-to-r from-[#FF004F] to-[#FF457E] rounded-full"
                />
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                {eng.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Route Performance Data Table */}
      <div className="rounded-2xl bg-[#0D1424] border border-[#232F46] overflow-hidden">
        <div className="p-6 border-b border-[#1E273D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-bold text-white font-heading">
              Route-by-Route Performance Telemetry
            </h4>
            <p className="text-xs text-slate-400">
              Live capacity and ridership metrics logged across core intercity transit lines.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-[#141C2E] hover:bg-[#1E273D] border border-[#2A3750] rounded-lg transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Download className="w-3.5 h-3.5 text-[#FF004F]" />
            Export Telemetry (CSV)
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#12192A] text-slate-400 uppercase tracking-wider font-semibold border-b border-[#1E273D]">
              <tr>
                <th className="py-3 px-5">Express Corridor</th>
                <th className="py-3 px-4">Daily Commuters</th>
                <th className="py-3 px-4">Active Screens</th>
                <th className="py-3 px-4">Avg Duration</th>
                <th className="py-3 px-4">Peak Occupancy</th>
                <th className="py-3 px-5">Audience Composition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E273D] text-slate-300">
              {ROUTE_PERFORMANCE_METRICS.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#131C2E] transition-colors">
                  <td className="py-3.5 px-5 font-bold text-white font-heading flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF004F]" />
                    {row.route}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-200">
                    {row.dailyPassengers.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    {row.screensCount} Screens
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">
                    {row.avgTransitMins} mins
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold font-mono">
                      {row.peakOccupancyRate}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-slate-400">
                    {row.dominantClass}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default React.memo(AudienceCharts);
