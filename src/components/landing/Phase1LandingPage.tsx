"use client";

import React from "react";
import LandingNavbar             from "./LandingNavbar";
import LandingWhyInBus           from "./LandingWhyInBus";
import LandingRouteCoverage      from "./LandingRouteCoverage";
import LandingCreativeVisualizer from "./LandingCreativeVisualizer";
import LandingFleetCalculator    from "./LandingFleetCalculator";
import LandingProofOfPlay        from "./LandingProofOfPlay";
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

      {/* Floating Capsule Top Navigation (Global Media Style) */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── PAGE 1: Why In-Bus Digital Advertising ───────────────── */}
        <LandingWhyInBus />

        {/* ─── PAGE 2: Route Coverage (Aerial Photo + Branded Vector Route Map) ─ */}
        <LandingRouteCoverage />

        {/* ─── Creative Visualizer: Ad Mockups, Video Loops & Spec Sheets ─ */}
        <LandingCreativeVisualizer />

        {/* ─── Fleet Scale & Reach Calculator (10, 25, 50+ Buses) ───── */}
        <LandingFleetCalculator />

        {/* ─── Proof of Play & Cloud Telemetry Verification ─────────── */}
        <LandingProofOfPlay />

        {/* ─── Media Buyer & Campaign FAQ ───────────────────────────── */}
        <LandingFAQ />

        {/* ─── Contact Div: Get On Board ("Every great campaign starts with a conversation") ─ */}
        <LandingGetOnBoard />

      </main>

      {/* Global Media Minimalist Footer */}
      <LandingFooter />

      {/* ─── Sticky Floating Bottom Contact Bar (Global Media Image 2 Replica) ─── */}
      <FloatingContactBar />
    </div>
  );
}
