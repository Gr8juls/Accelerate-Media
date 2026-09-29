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

      {/* Fixed navigation — sits above everything */}
      <LandingNavbar onToggleFullSite={onToggleFullSite} />

      {/* No padding-top needed — hero handles its own pt internally */}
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
