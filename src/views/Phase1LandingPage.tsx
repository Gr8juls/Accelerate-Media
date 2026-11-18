import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import LandingWhyInBus from "@/components/landing/LandingWhyInBus";
import LandingRouteCoverage from "@/components/landing/LandingRouteCoverage";
import DeferredCreativeVisualizer from "@/components/landing/DeferredCreativeVisualizer";
import LandingBuiltForBrands from "@/components/landing/LandingBuiltForBrands";
import LandingHowItWorks from "@/components/landing/LandingHowItWorks";
import LandingCampaignExamples from "@/components/landing/LandingCampaignExamples";
import LandingWhoWeWorkWith from "@/components/landing/LandingWhoWeWorkWith";
import LandingGetOnBoard from "@/components/landing/LandingGetOnBoard";
import LandingFooter from "@/components/landing/LandingFooter";
import DeferredFloatingBar from "@/components/landing/DeferredFloatingBar";

export default function Phase1LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-100 flex flex-col selection:bg-[#FF0055] selection:text-white relative overflow-x-clip">

      {/* Top Navigation */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 0. Hero Section ────────────────────────────── */}
        <LandingHero />

        {/* ─── 1. Why In-Bus Advertising & Our Audience ────── */}
        <LandingWhyInBus />

        {/* ─── 2. Our Network: Kigali Coverage & Key Destinations ── */}
        <LandingRouteCoverage />

        {/* ─── 3. Interactive Campaign Visualiser (Viewport-Deferred) ─── */}
        <DeferredCreativeVisualizer />

        {/* ─── 4. Built For Brands (7 Sectors) ─────────────── */}
        <LandingBuiltForBrands />

        {/* ─── 5. How It Works (3-Step Workflow) ───────────── */}
        <LandingHowItWorks />

        {/* ─── 6. Campaign Examples (3 In-Bus Concepts) ─────── */}
        <LandingCampaignExamples />

        {/* ─── 7. Who We Work With ────────────────────────── */}
        <LandingWhoWeWorkWith />

        {/* ─── 8. Get On Board & Proposal Form ────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar (scroll-activated chunk) */}
      <DeferredFloatingBar />
    </div>
  );
}
