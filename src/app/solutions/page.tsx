import React from "react";
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import { ADVERTISING_SOLUTIONS } from "@/data/advertisingSolutions";
import {
  Tv,
  Video,
  TrendingUp,
  Rocket,
  Calendar,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Layers,
  ShieldCheck,
  Download,
  Clock,
  Compass,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Advertising Solutions & Format Specs | Accelerate Media Rwanda",
  description:
    "Explore our full suite of in-bus transit advertising solutions in Rwanda — high-definition video spots, brand dominance, launch blitzes, event countdowns, and public service notices.",
  openGraph: {
    title: "Advertising Solutions | Accelerate Media Rwanda",
    description: "Captive transit DOOH screen solutions across Rwanda's major bus fleets.",
    url: "https://acceleratemedia.rw/solutions",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "in-bus-digital": Tv,
  "video-campaigns": Video,
  "brand-awareness-campaigns": TrendingUp,
  "product-launch-campaigns": Rocket,
  "event-promotions": Calendar,
  "public-awareness-campaigns": Megaphone,
};

export default function SolutionsPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              Corporate Portfolio
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">DOOH Formats &amp; Technical Specs</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
              Transit Advertising Solutions Built for <span className="text-[#FF004F]">Enterprise Impact</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              From continuous institutional brand dominance to high-frequency product launch blitzes and civic announcements — configure your broadcast presence across Rwanda&apos;s commercial arteries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/advertise"
              className="px-6 sm:px-7 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-colors text-sm flex items-center gap-2"
            >
              <span>Calculate Campaign ROI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/docs/accelerate-media-rwanda-rate-card-2026.pdf"
              download="Accelerate_Media_Rwanda_Rate_Card_2026.pdf"
              className="px-6 sm:px-7 py-3.5 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white font-semibold rounded-xl border border-[#2B3A54] transition-colors text-sm flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#FF004F]" />
              <span>Download Technical Spec Sheet</span>
            </a>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-16">
          {ADVERTISING_SOLUTIONS.map((solution) => {
            const Icon = iconMap[solution.id] || Tv;

            return (
              <div
                key={solution.id}
                id={solution.id}
                className="scroll-mt-24 rounded-2xl bg-[#0D1424] border border-[#232F46] p-5 sm:p-8 lg:p-12 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left Column: Solution Narrative & Benefits */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold text-[#FF004F] tracking-wider uppercase">
                          {solution.code}
                        </span>
                        <div className="text-xs text-slate-400">{solution.category}</div>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        {solution.headline}
                      </h2>
                      <p className="text-sm font-medium text-slate-300 mt-1 italic">
                        {solution.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {solution.description}
                    </p>

                    {/* Key Strategic Benefits */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                        Strategic Advantages
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {solution.keyBenefits.map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommended Client Types */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Ideal For
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {solution.recommendedFor.map((rec, rIdx) => (
                          <span
                            key={rIdx}
                            className="px-3 py-1 rounded-lg bg-[#141E32] border border-[#2B3A54] text-xs text-slate-300 font-medium"
                          >
                            {rec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Specs & Available Packages Card */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Specifications Box */}
                    <div className="rounded-xl bg-[#080C16] border border-[#1E273D] p-5 space-y-3">
                      <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                        <span>Format Specifications</span>
                        <span className="text-[10px] text-emerald-400 font-mono">1080P SYNC</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                        <div>
                          <div className="text-slate-500 text-[11px]">Resolution</div>
                          <div className="text-slate-200 font-mono font-semibold">{solution.specs.resolution}</div>
                        </div>
                        <div>
                          <div className="text-slate-500 text-[11px]">Slot Length</div>
                          <div className="text-slate-200 font-mono font-semibold">{solution.specs.slotDuration}</div>
                        </div>
                        <div>
                          <div className="text-slate-500 text-[11px]">Loop Frequency</div>
                          <div className="text-slate-200 font-semibold">{solution.specs.loopFrequency}</div>
                        </div>
                        <div>
                          <div className="text-slate-500 text-[11px]">Audio Routing</div>
                          <div className="text-slate-200 font-semibold">{solution.specs.audioSupport}</div>
                        </div>
                      </div>
                    </div>

                    {/* Available Packages */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                        Configured Packages
                      </div>
                      {solution.availablePackages.map((pkg, pIdx) => (
                        <div
                          key={pIdx}
                          className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                            pkg.isPopular
                              ? "bg-gradient-to-b from-[#16213A] to-[#0E1628] border-[#FF004F]/60 shadow-lg shadow-[#FF004F]/10"
                              : "bg-[#0B101E] border-[#1E273D]"
                          }`}
                        >
                          <div className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <div className="text-sm font-bold text-white font-heading">{pkg.name}</div>
                              <div className="text-[11px] text-slate-400">{pkg.busesCount}</div>
                            </div>
                            <div className="text-left sm:text-right">
                              <div className="text-sm font-extrabold text-[#FF004F] font-mono">
                                {pkg.priceGuideRwf}
                              </div>
                              <div className="text-[10px] text-slate-500">{pkg.dailyLoopsPerBus}</div>
                            </div>
                          </div>

                          <ul className="mt-3 pt-3 border-t border-[#1E273D] space-y-1 text-xs text-slate-400">
                            {pkg.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#FF004F]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/advertise"
                      className="w-full py-3 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white font-semibold rounded-xl border border-[#2B3A54] transition-colors text-xs flex items-center justify-center gap-2"
                    >
                      <span>Custom Media Modeling for {solution.category}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Corporate Technical Assurance Bar */}
      <section className="py-14 bg-[#080C16] border-t border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-sm font-bold text-white font-heading flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Spillover Risk
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Brand safety guaranteed. All advertisements are manually reviewed and screened for compliance with RURA advertising standards before scheduling.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white font-heading flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Rapid Deployment (48-Hr SLA)
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Approved video creative files are synced over 4G cellular links to all 1,000+ screens nationwide within 48 hours of contract execution.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white font-heading flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#FF004F]" />
                Audited Telemetry Reports
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hardware-level playout logs generated per bus, verifying spot completion, GPS route, and operational timestamps for client audit teams.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
