import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import MediaLightbox from "@/components/MediaLightbox";
import { 
  Tv, 
  Layers, 
  Camera, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Media Gallery & Fleet Demonstrations | Accelerate Media Rwanda",
  description:
    "View high-resolution photography and video demonstrations of in-bus digital screens, fleet installations, and live commercial campaigns across Rwanda.",
  openGraph: {
    title: "Fleet Media Gallery | Accelerate Media Rwanda",
    description: "Visual demonstrations of Rwanda's premier in-bus digital advertising network.",
    url: "https://acceleratemedia.rw/gallery",
  },
};

export default function GalleryPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="relative pt-16 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              Visual Proof & Installations
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Fleet Screen Photography & Live Runs</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
              In-Bus Digital Screens in <span className="text-[#FF004F]">Physical Action</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explore actual screen installations, cabin viewing angles, passenger viewing conditions, and live campaign broadcasts on Rwanda's leading express coaches.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <MediaLightbox />
        </div>
      </section>

      {/* Screen Hardware Specifications */}
      <section className="py-16 bg-[#080C16] border-t border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
              Transit Hardware
            </span>
            <h2 className="text-3xl font-extrabold text-white font-heading">
              Engineered Specifically for High-Vibration Transit
            </h2>
            <p className="text-sm text-slate-400">
              Commercial-grade digital displays built to withstand continuous road vibration, dust, and varying ambient light conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-2">
              <div className="text-xs font-bold text-[#FF004F] uppercase">Display Grade</div>
              <div className="text-base font-bold text-white font-heading">Industrial IPS Panels</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                178-degree wide viewing angles ensuring crystal-clear readability from any seat in the bus, front to back.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-2">
              <div className="text-xs font-bold text-cyan-400 uppercase">Ambient Sensors</div>
              <div className="text-base font-bold text-white font-heading">Dynamic Brightness</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automatic nits adjustment ensures optimal contrast during bright midday equatorial sun and gentle comfort during night trips.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-2">
              <div className="text-xs font-bold text-emerald-400 uppercase">Structural Durability</div>
              <div className="text-base font-bold text-white font-heading">Anti-Vibration Mounts</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Aviation-grade aluminum chassis with shock-absorbing silicone dampeners to eliminate highway screen jitter.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-2">
              <div className="text-xs font-bold text-amber-400 uppercase">Connectivity</div>
              <div className="text-base font-bold text-white font-heading">4G LTE Cloud Sync</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dual SIM cellular failover with onboard solid-state caching ensures zero playback interruptions even in mountain passes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0A0F1C] border-t border-[#1E273D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white font-heading">
            See Your Brand on Rwanda's Transit Screens
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Test and model your creative assets against our high-contrast transit display standards.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/advertise"
              className="px-7 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-all text-xs flex items-center gap-2"
            >
              <span>Model Your Campaign</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/solutions"
              className="px-7 py-3.5 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 font-semibold rounded-xl border border-[#2B3A54] transition-all text-xs"
            >
              View Format Specs
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
