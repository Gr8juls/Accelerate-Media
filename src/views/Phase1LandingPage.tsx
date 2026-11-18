import dynamic from "next/dynamic";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import LandingWhyInBus from "@/components/landing/LandingWhyInBus";
import DeferredCreativeVisualizer from "@/components/landing/DeferredCreativeVisualizer";

const LandingRouteCoverage = dynamic(
  () => import("@/components/landing/LandingRouteCoverage")
);
const LandingBuiltForBrands = dynamic(
  () => import("@/components/landing/LandingBuiltForBrands")
);
const LandingHowItWorks = dynamic(
  () => import("@/components/landing/LandingHowItWorks")
);
const LandingCampaignExamples = dynamic(
  () => import("@/components/landing/LandingCampaignExamples")
);
const LandingWhoWeWorkWith = dynamic(
  () => import("@/components/landing/LandingWhoWeWorkWith")
);
const LandingGetOnBoard = dynamic(
  () => import("@/components/landing/LandingGetOnBoard")
);
const LandingFooter = dynamic(
  () => import("@/components/landing/LandingFooter")
);
const FloatingContactBar = dynamic(
  () => import("@/components/landing/FloatingContactBar")
);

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

        {/* ─── 2. Interactive Creative Ad Visualizer (Viewport-Deferred) ─── */}
        <DeferredCreativeVisualizer />

        {/* ─── 3. Routes Across Kigali & Key Areas We Cover ── */}
        <LandingRouteCoverage />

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

      {/* Sticky Floating Bottom Contact Bar */}
      <FloatingContactBar />
    </div>
  );
}
