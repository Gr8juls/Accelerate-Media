"use client";

import React from "react";
import LandingNavbar       from "./LandingNavbar";
import LandingHero         from "./LandingHero";
import LandingProofPoints  from "./LandingProofPoints";
import LandingHowItWorks   from "./LandingHowItWorks";
import LandingWaitlistForm from "./LandingWaitlistForm";
import LandingFAQ          from "./LandingFAQ";
import LandingFooter       from "./LandingFooter";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

interface Phase1LandingPageProps {
  onToggleFullSite?: () => void;
}

export default function Phase1LandingPage({ onToggleFullSite: _onToggleFullSite }: Phase1LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative overflow-x-hidden">

      {/* Sticky Navbar */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* 1. Hero — Full-screen with video background & single CTA */}
        <LandingHero />

        {/* 2. Proof Points — 4 honest pre-launch stats strip */}
        <LandingProofPoints />

        {/* 3. How It Works — 3 steps waitlist to broadcast */}
        <LandingHowItWorks />

        {/* 4. Join Waitlist — Role-segmented form for Brands, Agencies & Fleet */}
        <LandingWaitlistForm />

        {/* 5. FAQ — Accordion with Kigali pre-launch Q&As */}
        <LandingFAQ />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Floating WhatsApp Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}

