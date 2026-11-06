"use client";

import React from "react";
import LandingNavbar             from "./LandingNavbar";
import LandingWhyInBus           from "./LandingWhyInBus";
import LandingRouteCoverage      from "./LandingRouteCoverage";
import LandingCreativeVisualizer from "./LandingCreativeVisualizer";
import LandingAudience           from "./LandingAudience";
import LandingHowItWorks         from "./LandingHowItWorks";
import LandingWhoWeWorkWith      from "./LandingWhoWeWorkWith";
import LandingFAQ                from "./LandingFAQ";
import LandingGetOnBoard         from "./LandingGetOnBoard";
import LandingFooter             from "./LandingFooter";
import FloatingContactBar        from "./FloatingContactBar";

interface Phase1LandingPageProps {
  onToggleFullSite?: () => void;
}

export default function Phase1LandingPage({ onToggleFullSite: _onToggleFullSite }: Phase1LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative overflow-x-hidden">

      {/* Top Navigation */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 1. Why In-Bus Digital Advertising ───────────────────── */}
        <LandingWhyInBus />

        {/* ─── 2. Route Coverage (Tangible Transit Network Map) ─────── */}
        <LandingRouteCoverage />

        {/* ─── In-Bus Screen Creative Visualizer (Follows Transit Network Map) ─ */}
        <LandingCreativeVisualizer />

        {/* ─── 3. Audience ─────────────────────────────────────────── */}
        <LandingAudience />

        {/* ─── 4. How It Works ─────────────────────────────────────── */}
        <LandingHowItWorks />

        {/* ─── 5. Who We Work With ─────────────────────────────────── */}
        <LandingWhoWeWorkWith />

        {/* ─── FAQ (Pre-conversion support before Get On Board) ─────── */}
        <LandingFAQ />

        {/* ─── 6. Get On Board ─────────────────────────────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar */}
      <FloatingContactBar />
    </div>
  );
}
