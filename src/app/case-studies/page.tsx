import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import CaseStudiesClient from "@/components/CaseStudiesClient";
import { 
  Building2, 
  CheckCircle2, 
  TrendingUp, 
  ArrowRight, 
  ShieldCheck, 
  FileText,
  BarChart3,
  Award
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "B2B Case Studies & Results | Accelerate Media Rwanda",
  description:
    "Explore verified transit DOOH advertising results in Rwanda. See how Tier-1 banks, telecoms, FMCG brands, and government institutions achieved measurable ROI with Accelerate Media.",
  openGraph: {
    title: "Transit DOOH Case Studies | Accelerate Media Rwanda",
    description: "Real enterprise campaign results across Rwanda's major transportation arteries.",
    url: "https://acceleratemedia.rw/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="relative pt-16 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <BarChart3 className="w-3.5 h-3.5" />
              Verified Performance Archive
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Enterprise Campaign Case Studies</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
              Real Business Results from <span className="text-[#FF004F]">Rwanda's Transit Arteries</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Examine detailed flight briefs, execution strategies, and verified audience response metrics from leading Rwandan financial institutions, telecommunications providers, FMCG manufacturers, and civic authorities.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid Section */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <CaseStudiesClient />
        </div>
      </section>

      {/* Methodology & Measurement Standards */}
      <section className="py-16 bg-[#080C16] border-t border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
              Measurement Rigor
            </span>
            <h2 className="text-3xl font-extrabold text-white font-heading">
              How We Measure & Verify Campaign Impact
            </h2>
            <p className="text-sm text-slate-400">
              Three-tier accountability ensuring enterprise marketing directors receive reliable attribution data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="text-xs font-mono font-bold text-[#FF004F]">PHASE 01</div>
              <h3 className="text-lg font-bold text-white font-heading">Pre-Flight Baseline</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Before launch, we establish control metrics across target route corridors — measuring baseline app downloads, retail shelf velocity, or brand awareness in the destination towns.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="text-xs font-mono font-bold text-cyan-400">PHASE 02</div>
              <h3 className="text-lg font-bold text-white font-heading">Mid-Flight Telemetry</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Continuous IoT reporting tracks every playback by bus number and timestamp. Weekly reconciliation dashboards ensure 100% pacing against contract impression goals.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-400">PHASE 03</div>
              <h3 className="text-lg font-bold text-white font-heading">Post-Flight Attribution</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                End-of-campaign reconciliation report containing complete broadcast certificates, commuter QR scan volumes, and comparative performance against industry benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0A0F1C] border-t border-[#1E273D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white font-heading">
            Achieve Similar Outcomes for Your Brand
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Review route options, estimate CPM, and receive a tailored proposal customized to your quarterly campaign objectives.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/advertise"
              className="px-7 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-all text-xs flex items-center gap-2"
            >
              <span>Launch Campaign Planner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/network-coverage"
              className="px-7 py-3.5 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 font-semibold rounded-xl border border-[#2B3A54] transition-all text-xs"
            >
              Explore Network Coverage
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
