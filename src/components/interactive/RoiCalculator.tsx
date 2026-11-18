"use client";

import React, { useState, useId, useMemo, useCallback } from "react";
import {
  Calculator,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileText,
  ShieldCheck,
  BarChart2,
  Clock,
  Tv,
  Send,
  Loader2,
  CheckCircle,
} from "lucide-react";

const RWF_PER_USD = 1350;
const OPERATING_HOURS_PER_DAY = 14;
const AVG_PASSENGERS_PER_BUS_DAY = 1100;
const SCREENS_PER_BUS = 2;
const BASE_MONTHLY_RATE_PER_BUS = 38000;

const BUS_PRESETS = [
  { label: "50 Buses (Urban)", val: 50 },
  { label: "150 Buses (Intercity)", val: 150 },
  { label: "250 Buses (National)", val: 250 },
  { label: "350 Buses (Dominant)", val: 350 },
] as const;

const SLOT_FORMATS = [
  { id: "15s", label: "15 Seconds", note: "High Frequency Spot" },
  { id: "30s", label: "30 Seconds", note: "Recommended Standard" },
  { id: "60s", label: "60 Seconds", note: "Brand Story / Takeover" },
] as const;

const FREQUENCIES = [
  { f: 6, label: "6x / Hour", sub: "Every 10 mins" },
  { f: 10, label: "10x / Hour", sub: "Every 6 mins (Std)" },
  { f: 15, label: "15x / Hour", sub: "Every 4 mins (Heavy)" },
] as const;

function RoiCalculator() {
  // Calculator Controls
  const [buses, setBuses] = useState<number>(150);
  const [weeks, setWeeks] = useState<number>(4);
  const [slotType, setSlotType] = useState<"15s" | "30s" | "60s">("30s");
  const [frequency, setFrequency] = useState<number>(10);
  const [currency, setCurrency] = useState<"RWF" | "USD">("RWF");

  // Lead Submission Form States
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const busesInputId = useId();
  const weeksInputId = useId();

  const {
    totalDailyPlaysFleet,
    estDailyReach,
    totalCampaignImpressions,
    totalDiscount,
    totalCampaignCostRwf,
    totalCampaignCostUsd,
    cpmRwf,
    cpmUsd,
    recommendedPackage,
  } = useMemo(() => {
    const dailyPlaysPerBus = frequency * OPERATING_HOURS_PER_DAY;
    const fleetPlays = dailyPlaysPerBus * buses * SCREENS_PER_BUS;
    const dailyReach = buses * AVG_PASSENGERS_PER_BUS_DAY;
    const totalDays = weeks * 7;
    const impressions = Math.round(dailyReach * totalDays * 0.85);

    const slotMultiplier =
      slotType === "15s" ? 0.7 : slotType === "30s" ? 1.0 : 1.6;
    const freqMultiplier = frequency / 10;

    let volumeDiscount = 0;
    if (buses >= 250) volumeDiscount = 0.2;
    else if (buses >= 150) volumeDiscount = 0.12;
    else if (buses >= 80) volumeDiscount = 0.06;

    let durationDiscount = 0;
    if (weeks >= 12) durationDiscount = 0.15;
    else if (weeks >= 8) durationDiscount = 0.08;

    const discount = Math.min(volumeDiscount + durationDiscount, 0.3);
    const monthlyFleetCost =
      buses *
      BASE_MONTHLY_RATE_PER_BUS *
      slotMultiplier *
      freqMultiplier *
      (1 - discount);
    const costRwf = Math.round((monthlyFleetCost / 4) * weeks);
    const costUsd = Math.round(costRwf / RWF_PER_USD);

    const calcCpmRwf =
      impressions > 0 ? ((costRwf / impressions) * 1000).toFixed(0) : "0";
    const calcCpmUsd =
      impressions > 0 ? ((costUsd / impressions) * 1000).toFixed(2) : "0.00";

    let pkg = "Metro Growth Loop";
    if (buses >= 250) pkg = "Full Fleet Exclusive Takeover";
    else if (buses >= 100) pkg = "National Network Prime";

    return {
      totalDailyPlaysFleet: fleetPlays,
      estDailyReach: dailyReach,
      totalCampaignImpressions: impressions,
      totalDiscount: discount,
      totalCampaignCostRwf: costRwf,
      totalCampaignCostUsd: costUsd,
      cpmRwf: calcCpmRwf,
      cpmUsd: calcCpmUsd,
      recommendedPackage: pkg,
    };
  }, [buses, weeks, slotType, frequency]);

  const handleLeadSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitting(true);
      setSubmitError("");

      try {
        const payload = {
          companyName,
          contactName,
          email,
          phone,
          objective: `ROI Calculator Model: ${buses} Buses, ${weeks} Weeks, ${slotType} Slot, est. ${totalCampaignImpressions.toLocaleString()} impressions`,
          targetRoutes:
            buses >= 250
              ? ["National Network"]
              : buses >= 100
              ? ["Key Corridors"]
              : ["Kigali Metro"],
          budget:
            currency === "RWF"
              ? `${totalCampaignCostRwf.toLocaleString()} RWF`
              : `$${totalCampaignCostUsd.toLocaleString()} USD`,
          durationWeeks: weeks,
          estimatedImpressions: totalCampaignImpressions,
          notes: `Calculated Indicative CPM: ${currency === "RWF" ? `${cpmRwf} RWF` : `$${cpmUsd} USD`}. ${notes}`,
        };

        const res = await fetch("/api/leads/proposal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok)
          throw new Error("Failed to submit request. Please try again.");

        setSubmitSuccess(true);
      } catch (err: unknown) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Network error. Please try again or reach out on WhatsApp."
        );
      } finally {
        setSubmitting(false);
      }
    },
    [
      companyName,
      contactName,
      email,
      phone,
      buses,
      weeks,
      slotType,
      totalCampaignImpressions,
      currency,
      totalCampaignCostRwf,
      totalCampaignCostUsd,
      cpmRwf,
      cpmUsd,
      notes,
    ]
  );

  return (
    <div className="space-y-12">
      {/* Interactive Tool Container */}
      <div className="rounded-2xl bg-[#0E1526] border border-[#232F46] p-4 sm:p-6 lg:p-10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#1E273D]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider mb-2">
              <Calculator className="w-3.5 h-3.5" />
              Dynamic Media Planner &amp; ROI Engine
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white font-heading">
              Plan Your Campaign Reach &amp; Indicative Budget
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Adjust parameters to project impressions, daily reach, and indicative CPM benchmarks in Rwanda.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-2 bg-[#0A0F1C] p-1.5 rounded-xl border border-[#232F46] self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setCurrency("RWF")}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                currency === "RWF"
                  ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              RWF (Frw)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                currency === "USD"
                  ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* 2-Column Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-6 min-w-0 space-y-8">
            {/* Control 1: Fleet Size */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label
                  htmlFor={busesInputId}
                  className="text-sm font-bold text-slate-200 flex items-center gap-2"
                >
                  <Tv className="w-4 h-4 text-[#FF004F]" />
                  Active Fleet Size (Buses)
                </label>
                <span className="text-lg font-extrabold text-[#FF004F] font-heading font-mono">
                  {buses} Buses{" "}
                  <span className="text-xs text-slate-400 font-normal">
                    ({buses * 2} screens)
                  </span>
                </span>
              </div>
              <input
                id={busesInputId}
                type="range"
                min="20"
                max="350"
                step="10"
                value={buses}
                onChange={(e) => setBuses(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-[#1A2338] rounded-lg appearance-none cursor-pointer accent-[#FF004F]"
              />
              <div className="flex justify-between gap-2 text-[10px] sm:text-[11px] text-slate-500 font-mono">
                <span>20 (Starter)</span>
                <span>150 (Corridors)</span>
                <span>350+ (Dominance)</span>
              </div>
              {/* Quick Presets */}
              <div className="flex flex-wrap gap-2 pt-1">
                {BUS_PRESETS.map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setBuses(preset.val)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      buses === preset.val
                        ? "bg-[#FF004F]/20 border-[#FF004F] text-[#FF004F] font-bold"
                        : "bg-[#141C2E] border-[#232F46] text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Duration (Weeks) */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label
                  htmlFor={weeksInputId}
                  className="text-sm font-bold text-slate-200 flex items-center gap-2"
                >
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Campaign Duration
                </label>
                <span className="text-lg font-extrabold text-cyan-400 font-heading font-mono">
                  {weeks} Weeks{" "}
                  <span className="text-xs text-slate-400 font-normal">
                    ({weeks * 7} days)
                  </span>
                </span>
              </div>
              <input
                id={weeksInputId}
                type="range"
                min="2"
                max="24"
                step="2"
                value={weeks}
                onChange={(e) => setWeeks(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-[#1A2338] rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between gap-2 text-[10px] sm:text-[11px] text-slate-500 font-mono">
                <span>2w Sprint</span>
                <span>4w (1 Mo)</span>
                <span>12w (Qtr)</span>
                <span>24w (6 Mo)</span>
              </div>
            </div>

            {/* Control 3: Slot Format */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-200 block">
                Broadcast Creative Format
              </label>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2.5 sm:gap-3">
                {SLOT_FORMATS.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSlotType(slot.id)}
                    className={`p-3 sm:p-3.5 rounded-xl border text-left transition-colors ${
                      slotType === slot.id
                        ? "bg-[#FF004F]/15 border-[#FF004F] text-white shadow-md shadow-[#FF004F]/10"
                        : "bg-[#141C2E] border-[#232F46] text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <div className="font-extrabold text-sm text-white font-heading">
                      {slot.label}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {slot.note}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Control 4: Hourly Frequency */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-200 block">
                Playback Frequency (Per Bus / Hour)
              </label>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2.5 sm:gap-3">
                {FREQUENCIES.map((item) => (
                  <button
                    key={item.f}
                    type="button"
                    onClick={() => setFrequency(item.f)}
                    className={`p-3 rounded-xl border text-center transition-colors ${
                      frequency === item.f
                        ? "bg-emerald-500/15 border-emerald-500 text-white shadow-md shadow-emerald-500/10"
                        : "bg-[#141C2E] border-[#232F46] text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <div className="font-extrabold text-sm text-white font-mono">
                      {item.label}
                    </div>
                    <div className="text-[10px] text-slate-400">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Applied Volume / Duration Discount Badge */}
            {totalDiscount > 0 && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  Volume &amp; Multi-Week Discount Applied:{" "}
                  <strong>{(totalDiscount * 100).toFixed(0)}% Off</strong>{" "}
                  standard single-route rates.
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Output Summary & Financial Projection */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="rounded-2xl bg-[#090D18] border border-[#232F46] p-4 sm:p-8 space-y-6 relative overflow-hidden shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E273D] pb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Campaign Projection Summary
                </span>
                <span className="px-2.5 py-1 rounded bg-[#FF004F]/20 text-[#FF004F] text-xs font-bold font-mono">
                  {recommendedPackage}
                </span>
              </div>

              {/* Core Output Metrics Grid */}
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4">
                <div className="p-4 rounded-xl bg-[#121A2C] border border-[#1E273D]">
                  <div className="text-xs text-slate-400">Total Est. Impressions</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-heading font-mono mt-1">
                    {totalCampaignImpressions.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Gross screen contacts</div>
                </div>

                <div className="p-4 rounded-xl bg-[#121A2C] border border-[#1E273D]">
                  <div className="text-xs text-slate-400">Daily Fleet Reach</div>
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 font-heading font-mono mt-1">
                    {estDailyReach.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Daily unique commuters</div>
                </div>

                <div className="p-4 rounded-xl bg-[#121A2C] border border-[#1E273D]">
                  <div className="text-xs text-slate-400">Daily Screen Playbacks</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-heading font-mono mt-1">
                    {totalDailyPlaysFleet.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Across all onboard screens</div>
                </div>

                <div className="p-4 rounded-xl bg-[#121A2C] border border-[#1E273D]">
                  <div className="text-xs text-slate-400">Indicative CPM</div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 font-heading font-mono mt-1">
                    {currency === "RWF" ? `${cpmRwf} RWF` : `$${cpmUsd}`}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Cost per 1,000 views</div>
                </div>
              </div>

              {/* Total Indicative Investment Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-[#182337] to-[#0F1626] border border-[#2B3A54] space-y-2">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Indicative Media Budget ({weeks} Weeks)
                  </span>
                  <span className="text-[11px] text-slate-400">Excl. 18% VAT</span>
                </div>
                <div className="text-2xl sm:text-4xl font-black font-heading tracking-tight font-mono text-[#FF004F] break-words">
                  {currency === "RWF"
                    ? `${totalCampaignCostRwf.toLocaleString()} RWF`
                    : `$${totalCampaignCostUsd.toLocaleString()} USD`}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">
                  Includes creative scheduling, daily broadcast telemetry monitoring, and end-of-campaign proof-of-performance certificate.
                </p>
              </div>

              {/* Fast Inline RFP Trigger */}
              <div className="pt-2">
                <a
                  href="#rfp-section"
                  className="w-full py-3.5 sm:py-4 px-4 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl transition-colors shadow-lg shadow-[#FF004F]/30 flex items-center justify-center gap-2 text-xs sm:text-sm text-center"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Lock in These Parameters &amp; Request Formal Proposal</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Benchmark Comparison: In-Bus DOOH vs Billboards vs Social */}
            <div className="rounded-xl bg-[#0B101E] border border-[#1E273D] p-4 sm:p-5 space-y-3 text-xs">
              <div className="font-bold text-slate-200 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                How In-Bus DOOH Compares to Alternate Channels
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center pt-2">
                <div className="p-2.5 rounded-lg bg-[#141C2E] border border-[#232F46]">
                  <div className="text-[10px] text-slate-400">In-Bus DOOH</div>
                  <div className="text-sm font-extrabold text-white mt-0.5">
                    {currency === "RWF" ? `~${cpmRwf} Frw` : `~$${cpmUsd}`}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Captive Dwell (45m+)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0F1422] border border-[#1E273D]">
                  <div className="text-[10px] text-slate-400">Static Highway OOH</div>
                  <div className="text-sm font-extrabold text-slate-300 mt-0.5">
                    {currency === "RWF" ? "~5,500 Frw" : "~$4.20"}
                  </div>
                  <div className="text-[10px] text-amber-400 mt-0.5">Fleeting Glance (3s)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0F1422] border border-[#1E273D]">
                  <div className="text-[10px] text-slate-400">Social Video Ads</div>
                  <div className="text-sm font-extrabold text-slate-300 mt-0.5">
                    {currency === "RWF" ? "~4,200 Frw" : "~$3.10"}
                  </div>
                  <div className="text-[10px] text-rose-400 mt-0.5">Skippable (42% Block)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Package Tier Comparison Table */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl font-extrabold text-white font-heading">
            Pre-Configured Enterprise Fleet Packages
          </h3>
          <p className="text-sm text-slate-400">
            Choose a standardized fleet commitment or request custom route carve-outs for specific regional objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier 1 */}
          <div className="rounded-2xl bg-[#0D1424] border border-[#232F46] p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Starter Tier</span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">80 Buses</span>
              </div>
              <h4 className="text-xl font-bold text-white font-heading">Metro Growth Loop</h4>
              <p className="text-xs text-slate-400">
                Ideal for fast-moving consumer products and retail brands targeting urban Kigali corridors and daily suburban commuters.
              </p>
              <div className="text-2xl font-black text-white font-mono">
                3,500,000 <span className="text-xs text-slate-400 font-normal">RWF / mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1E273D]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Kigali Urban + Muhanga Express</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>15-second visual placement</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Bi-weekly performance reporting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Creative asset review & format support</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setBuses(80);
                setWeeks(4);
                setSlotType("15s");
                const el = document.getElementById("rfp-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-3 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white text-xs font-bold rounded-xl border border-[#2B3A54] transition-colors"
            >
              Select Metro Growth
            </button>
          </div>

          {/* Tier 2 (Popular) */}
          <div className="rounded-2xl bg-gradient-to-b from-[#141E34] to-[#0D1424] border-2 border-[#FF004F] p-6 mt-3 md:mt-0 space-y-6 flex flex-col justify-between relative shadow-xl shadow-[#FF004F]/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#FF004F] text-white text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
              Most Popular Corporate Tier
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center pt-2">
                <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">Executive Tier</span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-[#FF004F]/20 text-[#FF004F] font-mono">250 Buses</span>
              </div>
              <h4 className="text-xl font-bold text-white font-heading">National Network Prime</h4>
              <p className="text-xs text-slate-300">
                Full 11-district Rwanda intercity reach connecting Kigali, Musanze, Rubavu, Huye, and Rusizi with prime 30-second motion spots.
              </p>
              <div className="text-2xl font-black text-white font-mono">
                8,900,000 <span className="text-xs text-slate-400 font-normal">RWF / mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1E273D]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Full 11-District National Coverage</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>30-second HD commercial spot</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Audio-enabled in-terminal departure loops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Weekly proof-of-performance audit logs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Dedicated corporate account manager</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setBuses(250);
                setWeeks(4);
                setSlotType("30s");
                const el = document.getElementById("rfp-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-colors"
            >
              Select National Prime
            </button>
          </div>

          {/* Tier 3 */}
          <div className="rounded-2xl bg-[#0D1424] border border-[#232F46] p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Domination Tier</span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">500+ Buses</span>
              </div>
              <h4 className="text-xl font-bold text-white font-heading">Full Fleet Takeover</h4>
              <p className="text-xs text-slate-400">
                Complete category exclusivity across every screen in the Accelerate Media national network. The ultimate brand statement.
              </p>
              <div className="text-2xl font-black text-white font-mono">
                Custom Retainer <span className="text-xs text-slate-400 font-normal">/ quarterly</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1E273D]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>100% Industry Category Exclusivity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Co-branded news, weather &amp; football widgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Real-time dynamic QR campaign tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Quarterly commuter brand recall study</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setBuses(350);
                setWeeks(12);
                setSlotType("60s");
                const el = document.getElementById("rfp-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-3 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white text-xs font-bold rounded-xl border border-[#2B3A54] transition-colors"
            >
              Inquire About Exclusive Takeover
            </button>
          </div>
        </div>
      </div>

      {/* Proof of Performance & Verification Assurance */}
      <div className="rounded-2xl bg-[#090D18] border border-[#1E273D] p-5 sm:p-6 lg:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white font-heading">
              Our 100% Verified Proof-of-Performance Commitment
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Every broadcast on the Accelerate Media network is logged with high-precision IoT telemetry. You receive automated timestamp logs, bus registration tags, and GPS coordinates confirming exact playback times. If screen uptime falls below our 99% SLA target on your scheduled slots, we issue guaranteed make-good broadcast credits.
            </p>
          </div>
        </div>
      </div>

      {/* Inline RFP / Proposal Form Section */}
      <div id="rfp-section" className="rounded-2xl bg-[#0E1526] border border-[#232F46] p-4 sm:p-6 lg:p-10 shadow-2xl space-y-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider mb-2">
            Formal Corporate RFP
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Submit Your Media Brief With Modeled Parameters
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Our enterprise media team will prepare a formal commercial proposal within 24 hours, including detailed route breakdowns and discount incentives.
          </p>
        </div>

        {submitSuccess ? (
          <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white font-heading">Proposal Request Received</h4>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Thank you, {contactName || "partner"}. We have received your parameters ({buses} Buses, {weeks} Weeks, {slotType} slot). An Accelerate Media account executive will send a formal proposal to {email} within 24 business hours.
            </p>
            <button
              onClick={() => setSubmitSuccess(false)}
              className="px-6 py-2 rounded-lg bg-[#1E273D] text-white text-xs font-semibold hover:bg-[#253350] transition-colors"
            >
              Configure Another Campaign
            </button>
          </div>
        ) : (
          <form onSubmit={handleLeadSubmit} className="space-y-6">
            {submitError && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Enterprise Brand or Agency Name"
                  className="w-full px-4 py-3 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-sm focus:outline-none focus:border-[#FF004F] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full Name & Job Title"
                  className="w-full px-4 py-3 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-sm focus:outline-none focus:border-[#FF004F] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Corporate Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.rw"
                  className="w-full px-4 py-3 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-sm focus:outline-none focus:border-[#FF004F] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Phone Number (WhatsApp preferred) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+250 78X XXX XXX"
                  className="w-full px-4 py-3 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-sm focus:outline-none focus:border-[#FF004F] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                Campaign Objectives & Route Focus (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention target provinces (e.g. Northern Province, Western Province), target demographics, or expected campaign start date."
                className="w-full px-4 py-3 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-sm focus:outline-none focus:border-[#FF004F] transition-colors resize-none"
              />
            </div>

            {/* Parameter Confirmation Pill */}
            <div className="p-4 rounded-xl bg-[#0A0F1C] border border-[#1E273D] text-xs text-slate-400 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF004F]" />
                <span>Selected Model:</span>
                <span className="text-white font-semibold">{buses} Buses</span>
                <span>•</span>
                <span className="text-white font-semibold">{weeks} Weeks</span>
                <span>•</span>
                <span className="text-white font-semibold">{slotType} Spot</span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold font-mono">
                  {currency === "RWF" ? `${totalCampaignCostRwf.toLocaleString()} RWF` : `$${totalCampaignCostUsd.toLocaleString()}`}
                </span>
              </div>
              <span className="text-[11px] text-slate-500">Includes SLAs & Verification</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-[#FF004F] hover:bg-[#E60046] disabled:opacity-60 text-white font-bold rounded-xl transition-colors shadow-xl shadow-[#FF004F]/30 flex items-center justify-center gap-2 text-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Transmitting Media Request...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit RFP &amp; Request Formal Contract Proposal</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default React.memo(RoiCalculator);
