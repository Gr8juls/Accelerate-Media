import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import BlogClient from "@/components/interactive/BlogClient";
import { BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DOOH Insights & Industry Research | Accelerate Media Rwanda",
  description:
    "Explore data-driven research, consumer mobility trends, DOOH creative best practices, and smart city transit media analysis from Accelerate Media Rwanda.",
  openGraph: {
    title: "Transit DOOH Insights | Accelerate Media Rwanda",
    description: "Industry research and mobility trends shaping advertising in Rwanda.",
    url: "https://acceleratemedia.rw/blog",
  },
};

export default function BlogPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              Thought Leadership &amp; Research
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Transit DOOH &amp; Mobility Analytics</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
              Mobility Trends &amp; <span className="text-[#FF004F]">Transit Media Insights</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Deep dives on consumer behavior, captive attention economics, DOOH video creative benchmarks, and the evolution of Rwanda&apos;s transit economy.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <BlogClient />
        </div>
      </section>

      {/* Media Brief CTA */}
      <section className="py-16 bg-[#080C16] border-t border-[#1E273D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Need Custom Market Research for Your Brand?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Our analytics team prepares custom demographic route profiles and audience forecasts for brand planners and media agencies.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/advertise"
              className="px-7 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-colors text-xs flex items-center gap-2"
            >
              <span>Explore Campaign Planner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/audience-insights"
              className="px-7 py-3.5 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 font-semibold rounded-xl border border-[#2B3A54] transition-colors text-xs"
            >
              View Demographics Dashboard
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
