import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import AudienceCharts from "@/components/interactive/AudienceCharts";

export const metadata: Metadata = {
  title: "Audience Insights | Accelerate Media Rwanda — Commuter Demographics & Data",
  description:
    "Explore commuter audience demographics, peak travel times, engagement benchmarks, and route performance data for Rwanda's in-bus digital advertising network.",
  openGraph: {
    title: "Rwanda Transit Advertising Audience Insights",
    description: "Demographics, peak hours, engagement metrics, and route performance data for Rwandan intercity commuters.",
    url: "https://acceleratemedia.rw/audience-insights",
  },
};

export default function AudienceInsightsPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="pt-24 sm:pt-28 pb-12 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              Audience Intelligence
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              Audience Insights &amp; Commuter Data
            </h1>
            <p className="text-base text-slate-400 leading-relaxed">
              Demographic profiles, route performance metrics, peak travel windows, and engagement benchmarks to help enterprise advertisers plan effective campaigns on our transit network.
            </p>
          </div>
        </div>
      </section>

      {/* Data Disclaimer */}
      <div className="bg-[#0C1320] border-y border-amber-800/30 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto text-xs text-amber-400/80 flex items-start gap-2">
          <span className="mt-0.5 shrink-0">⚠</span>
          <span>
            <strong>Data Notice:</strong> All reach, impression, and engagement figures on this page are <strong>projected estimates</strong> based on route operator capacity data and published transit research benchmarks (OAAA, Nielsen, ITU). They are not independently audited or certified Accelerate Media measurements. Figures serve as planning benchmarks only.
          </span>
        </div>
      </div>

      {/* Full Dashboard */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <AudienceCharts />
        </div>
      </section>
    </PageShell>
  );
}
