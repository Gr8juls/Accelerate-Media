"use client";

import React from "react";
import LandingNavbar      from "./LandingNavbar";
import LandingHero        from "./LandingHero";
import LandingProofPoints from "./LandingProofPoints";
import LandingValueCards  from "./LandingValueCards";
import LandingBuiltHere   from "./LandingBuiltHere";
import LandingSeeBrand    from "./LandingSeeBrand";
import LandingHowItWorks  from "./LandingHowItWorks";
import LandingWaitlistForm from "./LandingWaitlistForm";
import LandingFAQ         from "./LandingFAQ";
import LandingContact     from "./LandingContact";
import LandingFooter      from "./LandingFooter";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

interface Phase1LandingPageProps {
  onToggleFullSite?: () => void;
}

export default function Phase1LandingPage({ onToggleFullSite: _onToggleFullSite }: Phase1LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative overflow-x-hidden">

      {/* Sticky Navbar with 'Join Waitlist' CTA */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* 1. Hero — Rushcart-inspired 'Coming to Kigali' with Video Background & Pre-Launch Badges */}
        <LandingHero />

        {/* 2. Proof Points — Honest Pre-Launch Metrics Strip (0% Skip, 45-120min Dwell, Phase 1 Corridors) */}
        <LandingProofPoints />

        {/* 3. What We Broadcast — 3 Rushcart-Style Rhythmic Tinted Cards (White / Night / Red) */}
        <LandingValueCards />

        {/* 4. Built Here — Local Kigali Pride & Commuter Topography */}
        <LandingBuiltHere />

        {/* 5. See Your Brand Here — High-Definition Transit Screen Visualization */}
        <LandingSeeBrand />

        {/* 6. How It Works — 3 Steps from Waitlist to Broadcast */}
        <LandingHowItWorks />

        {/* 7. Interactive Multi-Step Waitlist — Role Segmentation for Advertisers, Agencies & Fleet Operators */}
        <LandingWaitlistForm />

        {/* 8. Questions & Answers — Pre-Launch Accordion FAQ with Kigali Pre-Launch Objections */}
        <LandingFAQ />

        {/* 9. Contact — Direct Phone, Email, Location & WhatsApp Strip */}
        <LandingContact />

      </main>

      {/* Footer — Kigali Heritage, Links & Trilingual Detail */}
      <LandingFooter />

      {/* Floating WhatsApp Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}
