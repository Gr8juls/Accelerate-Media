import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import RwandaInteractiveMap from "@/components/interactive/RwandaInteractiveMap";
import { NETWORK_TOTALS } from "@/data/networkRoutes";

export const metadata: Metadata = {
  title: "Network Coverage | Accelerate Media Rwanda — 11 Commercial Districts",
  description:
    "Explore Accelerate Media Rwanda's transit advertising network across Kigali, Musanze, Rubavu, Huye, Muhanga, Karongi, Ngoma, Nyamagabe, Rulindo, Kayonza, and Nyabihu.",
  openGraph: {
    title: "Rwanda In-Bus Advertising Network Coverage Map",
    description: "Interactive route map showing all 11 commercial districts served by Accelerate Media Rwanda.",
    url: "https://acceleratemedia.rw/network-coverage",
  },
};

export default function NetworkCoveragePage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="pt-24 sm:pt-28 pb-12 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              Network Coverage
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              National Route Network
            </h1>
            <p className="text-base text-slate-400 leading-relaxed">
              Our digital screen fleet operates across Rwanda&apos;s primary intercity and urban transport arteries, connecting Kigali with 10 regional commercial capitals across all 5 provinces.
            </p>
          </div>
        </div>
      </section>

      {/* Network Metrics Summary */}
      <section className="py-10 bg-[#070A14] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Contracted Buses", value: `${NETWORK_TOTALS.totalBuses}+`, note: "Active in fleet" },
              { label: "Digital Screens", value: `${NETWORK_TOTALS.totalScreens}+`, note: "Synchronized displays" },
              { label: "Est. Daily Audience", value: NETWORK_TOTALS.dailyEstimatedAudience, note: "Projected estimate" },
              { label: "Provinces Covered", value: NETWORK_TOTALS.coverageProvinces, note: "All 5 Rwanda provinces" },
            ].map((m, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-[#0D1424] border border-[#232F46] text-center">
                <div className="text-2xl font-extrabold text-white font-heading">{m.value}</div>
                <div className="text-xs font-bold text-slate-300 mt-0.5">{m.label}</div>
                <div className="text-[10px] text-slate-500 italic mt-0.5">{m.note}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 italic mt-4">
            * Audience and impression figures are projected estimates based on route operator capacity data. They are not independently audited or certified measurements.
          </p>
        </div>
      </section>

      {/* Interactive Rwanda Map */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Interactive Route Explorer
            </h2>
            <p className="text-sm text-slate-400">
              Click any district node to view projected fleet capacity, estimated transit duration, and screen specifications for that corridor.
            </p>
          </div>
          <RwandaInteractiveMap />
        </div>
      </section>
    </PageShell>
  );
}
