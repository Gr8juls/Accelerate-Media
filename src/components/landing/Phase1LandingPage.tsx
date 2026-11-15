import dynamic from "next/dynamic";
import LandingNavbar from "./LandingNavbar";
import LandingHero from "./LandingHero";
import LandingWhyInBus from "./LandingWhyInBus";
import LandingBuiltForBrands from "./LandingBuiltForBrands";
import LandingHowItWorks from "./LandingHowItWorks";
import LandingWhoWeWorkWith from "./LandingWhoWeWorkWith";
import LandingFooter from "./LandingFooter";

const LandingCreativeVisualizer = dynamic(
  () => import("./LandingCreativeVisualizer")
);
const LandingRouteCoverage = dynamic(
  () => import("./LandingRouteCoverage")
);
const LandingCampaignExamples = dynamic(
  () => import("./LandingCampaignExamples")
);
const LandingGetOnBoard = dynamic(
  () => import("./LandingGetOnBoard")
);
const FloatingContactBar = dynamic(
  () => import("./FloatingContactBar")
);

export default function Phase1LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-100 flex flex-col selection:bg-[#FF0055] selection:text-white relative overflow-x-hidden">

      {/* Top Navigation */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 0. Hero Section (Image 2) ────────────────────────────── */}
        <LandingHero />

        {/* ─── 1. Why In-Bus Advertising (Image 2: 4 Pillars) ───────── */}
        <LandingWhyInBus />

        {/* ─── 2. Interactive Creative Ad Visualizer ─────────────────── */}
        <LandingCreativeVisualizer />

        {/* ─── 3. Routes Across Kigali & Key Areas We Cover (Image 2) ─ */}
        <LandingRouteCoverage />

        {/* ─── 3. Built For Brands (Image 2: 7 Sectors) ─────────────── */}
        <LandingBuiltForBrands />

        {/* ─── 4. How It Works (Image 2: 3-Step Workflow) ───────────── */}
        <LandingHowItWorks />

        {/* ─── 5. Campaign Examples (Image 2: 3 In-Bus Concepts) ─────── */}
        <LandingCampaignExamples />

        {/* ─── 6. Who We Work With (Image 3: Featuring NFT Consult) ─── */}
        <LandingWhoWeWorkWith />

        {/* ─── 7. Get On Board & Proposal Form ──────────────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer (Image 2) */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar */}
      <FloatingContactBar />
    </div>
  );
}
