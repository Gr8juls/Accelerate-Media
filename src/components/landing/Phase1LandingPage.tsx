"use client";

import React from "react";
import LandingNavbar from "./LandingNavbar";
import LandingHero from "./LandingHero";
import LandingNetwork from "./LandingNetwork";
import LandingWhyUs from "./LandingWhyUs";
import LandingBrands from "./LandingBrands";
import LandingHowItWorks from "./LandingHowItWorks";
import LandingContact from "./LandingContact";
import LandingFooter from "./LandingFooter";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

interface Phase1LandingPageProps {
  onToggleFullSite?: () => void;
}

export default function Phase1LandingPage({ onToggleFullSite }: Phase1LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative">
      {/* 5-Tab Sticky Navbar + Enquire Now Button */}
      <LandingNavbar onToggleFullSite={onToggleFullSite} />

      <main className="flex-grow">
        {/* Section 1: Hero (Dark) — In-Bus Screen touching roof with YOUR BRAND HERE + See-Through Glass Form */}
        <LandingHero />

        {/* Section 2: Our Network (Light) — Across Kigali and Beyond, 4 Stats, High-Res Bus Fleet */}
        <LandingNetwork />

        {/* Section 3: Why In-Bus (Dark) — A Unique & Captive Audience, Angled Screen Photo, 4 Pillars */}
        <LandingWhyUs />

        {/* Section 4: Brands We Serve (Light) — 4 Industry Visual Badges (Banks, Telcos, Retail, Civic) */}
        <LandingBrands />

        {/* Section 5: From Strategy to Screen (Light) — 5-Step Connected Timeline */}
        <LandingHowItWorks />

        {/* Section 6: Get In Touch (Dark) — Let's Move Your Brand Forward, Direct Line, Kigali Night Skyline */}
        <LandingContact />
      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Floating WhatsApp Action */}
      <WhatsAppFloatingButton />
    </div>
  );
}
