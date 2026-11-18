import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import RoiCalculator from "@/components/interactive/RoiCalculator";
import {
  ShieldCheck,
  MapPin,
  Tv,
  HelpCircle,
  FileCheck,
  Clock,
  Zap,
  ArrowRight,
  Download,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Advertise With Us & Transit ROI Calculator | Accelerate Media Rwanda",
  description:
    "Model your transit DOOH advertising campaign across Rwanda's premier in-bus digital network. Interactive ROI calculator, impressions projector, transparent pricing, and corporate RFP submission.",
  openGraph: {
    title: "Advertise With Us | Accelerate Media Rwanda",
    description: "Calculate your transit advertising reach and CPM across 500+ buses and 1,000+ screens in Rwanda.",
    url: "https://acceleratemedia.rw/advertise",
  },
};

export default function AdvertisePage() {
  return (
    <PageShell>
      {/* Header / Hero */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0D1424] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F]"></span>
              Enterprise Media Planning
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-300 font-medium">B2B Media Buyers &amp; Agency Portal</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.15]">
              Advertise on Rwanda&apos;s Largest <span className="text-[#FF004F]">In-Bus Digital Screen</span> Network
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Capture uninterrupted commuter attention across 500+ high-capacity buses connecting Kigali with all five provinces. Model your campaign reach, estimate CPM, and request a formal proposal below.
            </p>
          </div>

          {/* Quick Authority Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#1E273D]/60 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>RURA & RDB Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Tv className="w-4 h-4 text-[#FF004F] shrink-0" />
              <span>1,000+ HD Synchronized Displays</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>11 Core Intercity Corridors</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <FileCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Telemetry Proof-of-Performance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Section */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <RoiCalculator />
        </div>
      </section>

      {/* Why Transit DOOH Outperforms Section */}
      <section className="py-16 bg-[#080C16] border-y border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Why Rwanda&apos;s Enterprise Leaders Choose In-Bus Transit DOOH
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Commuters spend an average of 45 to 120 minutes seated with front-facing eye-level screens. In-bus digital advertising combines the authority of outdoor media with the visual dynamism of video.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F]">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">Captive Attention</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Passengers cannot change the channel or scroll past your brand. With journeys spanning 1 to 3 hours, message absorption and frequency build naturally.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">Zero Ad Fatigue</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Interspersed between curated local news headlines, weather forecasts, and sports highlights, your commercial is welcomed as premium infotainment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">Route Precision</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Target commercial travelers on the Kigali–Rubavu corridor, cross-border traders on the Rusizi line, or university students on the Huye route.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">Audited Proof</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated telemetry logs record exact play timestamps, screen operational uptime, and bus license plates for complete corporate governance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Specifications Guide */}
      <section className="py-16 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
                Production Specifications
              </span>
              <h2 className="text-3xl font-extrabold text-white font-heading mt-1">
                Technical Delivery Standards
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Deliver creative assets ready for immediate cloud synchronization across all network media players.
              </p>
            </div>
            <a
              href="/docs/accelerate-media-rwanda-rate-card-2026.pdf"
              download="Accelerate_Media_Rwanda_Rate_Card_2026.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#141C2E] hover:bg-[#1E273D] border border-[#2B3A54] text-xs font-semibold text-slate-200 transition-colors"
            >
              <Download className="w-4 h-4 text-[#FF004F]" />
              <span>Download Media Kit (PDF)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#0E1526] border border-[#232F46] space-y-1.5">
              <div className="text-xs text-slate-400">Display Resolution</div>
              <div className="text-lg font-bold text-white font-mono">1920 x 1080 (1080p)</div>
              <div className="text-[11px] text-slate-500">16:9 widescreen landscape</div>
            </div>
            <div className="p-5 rounded-xl bg-[#0E1526] border border-[#232F46] space-y-1.5">
              <div className="text-xs text-slate-400">Supported Formats</div>
              <div className="text-lg font-bold text-white font-mono">MP4 (H.264 / AAC)</div>
              <div className="text-[11px] text-slate-500">High bitrate video / 30fps</div>
            </div>
            <div className="p-5 rounded-xl bg-[#0E1526] border border-[#232F46] space-y-1.5">
              <div className="text-xs text-slate-400">Standard Slot Lengths</div>
              <div className="text-lg font-bold text-white font-mono">15s / 30s / 60s</div>
              <div className="text-[11px] text-slate-500">Loop interval 6-10 minutes</div>
            </div>
            <div className="p-5 rounded-xl bg-[#0E1526] border border-[#232F46] space-y-1.5">
              <div className="text-xs text-slate-400">Delivery Lead Time</div>
              <div className="text-lg font-bold text-white font-mono">48 Hours Prior</div>
              <div className="text-[11px] text-slate-500">Includes technical QA & test ingest</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise FAQ */}
      <section className="py-16 bg-[#080C16]">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-white font-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-400">
              Direct answers to common technical and commercial queries from brand managers and media planners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <h3 className="text-base font-bold text-white font-heading flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#FF004F] shrink-0 mt-0.5" />
                How is proof-of-play verified and audited?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every onboard media player contains independent hardware logging that records the timestamp, GPS route coordinates, bus registration number, and duration of every ad play. Clients receive weekly and monthly reconciliation reports with raw telemetry data.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <h3 className="text-base font-bold text-white font-heading flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#FF004F] shrink-0 mt-0.5" />
                Can we target specific geographic corridors?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Yes. While we offer national fleet packages, brands can select route clusters. For instance, an agricultural finance product can focus exclusively on Northern and Western agricultural routes, while a luxury retail brand can target Kigali urban lines.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <h3 className="text-base font-bold text-white font-heading flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#FF004F] shrink-0 mt-0.5" />
                Can we change creative assets during a campaign?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Yes. Standard packages include one creative swap per month, while Executive and Takeover packages allow bi-weekly or real-time remote updates via our cloud content management system within 24 hours of asset delivery.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <h3 className="text-base font-bold text-white font-heading flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#FF004F] shrink-0 mt-0.5" />
                What happens if a bus or screen is down for maintenance?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our service agreement guarantees a 99% screen uptime target. In the event of scheduled vehicle maintenance or screen downtime, scheduled playbacks are automatically redistributed to reserve fleet units, or make-good broadcast credits are issued.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#141C2E] via-[#182337] to-[#141C2E] border-t border-[#232F46]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            Ready to Launch Your High-Impact Transit Campaign?
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Our enterprise media strategists are available for in-person consultations at your Kigali offices or via video conference.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#rfp-section"
              className="px-7 sm:px-8 py-4 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl shadow-xl shadow-[#FF004F]/30 transition-colors text-sm flex items-center gap-2"
            >
              <span>Submit Campaign RFP</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+250788000000"
              className="px-7 sm:px-8 py-4 bg-[#0A0F1C] hover:bg-[#0E1526] text-slate-200 font-semibold rounded-xl border border-[#2B3A54] transition-colors text-sm"
            >
              Schedule Direct Executive Call
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
