import dynamic from "next/dynamic";
import LandingNavbar from "./LandingNavbar";
import LandingHero from "./LandingHero";
import LandingWhyInBus from "./LandingWhyInBus";
import DeferredCreativeVisualizer from "./DeferredCreativeVisualizer";

const LandingRouteCoverage = dynamic(
  () => import("./LandingRouteCoverage")
);
const LandingBuiltForBrands = dynamic(
  () => import("./LandingBuiltForBrands")
);
const LandingHowItWorks = dynamic(
  () => import("./LandingHowItWorks")
);
const LandingCampaignExamples = dynamic(
  () => import("./LandingCampaignExamples")
);
const LandingWhoWeWorkWith = dynamic(
  () => import("./LandingWhoWeWorkWith")
);
const LandingGetOnBoard = dynamic(
  () => import("./LandingGetOnBoard")
);
const LandingFooter = dynamic(
  () => import("./LandingFooter")
);
const FloatingContactBar = dynamic(
  () => import("./FloatingContactBar")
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
