"use client";

import React from "react";
import LandingNavbar from "./LandingNavbar";
import LandingHero from "./LandingHero";
import LandingAbout from "./LandingAbout";
import LandingWhyUs from "./LandingWhyUs";
import LandingAudience from "./LandingAudience";
import LandingRoutes from "./LandingRoutes";
import LandingHowItWorks from "./LandingHowItWorks";
import LandingInquiryForm from "./LandingInquiryForm";
import LandingCTA from "./LandingCTA";
import LandingFooter from "./LandingFooter";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

interface Phase1LandingPageProps {
  onToggleFullSite?: () => void;
}

export default function Phase1LandingPage({ onToggleFullSite }: Phase1LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative">

      {/* Dev preview bar — only shown when onToggleFullSite is provided */}
      {onToggleFullSite && (
        <aside
          aria-label="Preview Controls"
          className="bg-[#141A2A] border-b border-[#232F46] py-1.5 px-4 text-center text-[11px] text-slate-400 flex items-center justify-center gap-3 z-50"
        >
          <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Phase 1 Lead Generation Mode Active
          </span>
          <span className="text-slate-600">|</span>
          <button
            onClick={onToggleFullSite}
            className="text-slate-300 hover:text-white underline underline-offset-2 font-medium transition-colors cursor-pointer"
          >
            Preview Full Corporate Website →
          </button>
        </aside>
      )}

      {/* Navigation */}
      <LandingNavbar />

      <main className="flex-grow">
        {/* 1. Hero — Headline, Stats, Dual CTAs */}
        <LandingHero />

        {/* 2. About — In-Bus Network Overview */}
        <LandingAbout />

        {/* 3. Why Accelerate Media — 4 Feature Cards */}
        <LandingWhyUs />

        {/* 4. Our Audience — 4 Audience Segments */}
        <LandingAudience />

        {/* 5. Route Coverage — 8 Corridors Interactive */}
        <LandingRoutes />

        {/* 6. How It Works — 6 Steps */}
        <LandingHowItWorks />

        {/* 7. Lead Generation Form — 9 Fields + Google Sheets */}
        <LandingInquiryForm />

        {/* 8. Final CTA */}
        <LandingCTA />
      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Floating WhatsApp */}
      <WhatsAppFloatingButton />
    </div>
  );
}
