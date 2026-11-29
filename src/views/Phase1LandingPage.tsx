import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingHero from "@/components/landing/LandingHero";
import LandingWhyInBus from "@/components/landing/LandingWhyInBus";
import LandingRouteCoverage from "@/components/landing/LandingRouteCoverage";
import LandingCreativeVisualizer from "@/components/landing/LandingCreativeVisualizer";
import LandingBuiltForBrands from "@/components/landing/LandingBuiltForBrands";
import LandingHowItWorks from "@/components/landing/LandingHowItWorks";
import LandingWhoWeWorkWith from "@/components/landing/LandingWhoWeWorkWith";
import LandingGetOnBoard from "@/components/landing/LandingGetOnBoard";
import LandingFooter from "@/components/landing/LandingFooter";
import DeferredFloatingBar from "@/components/landing/DeferredFloatingBar";

export default function Phase1LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-100 flex flex-col selection:bg-[#FF0055] selection:text-white relative overflow-x-clip">
      {/* Zero-layout IntersectionObserver sentinels (eliminates all JS scroll event listeners) */}
      <div id="nav-scroll-sentinel" className="absolute top-0 left-0 w-px h-3 pointer-events-none" aria-hidden="true" />
      <div id="fab-scroll-sentinel" className="absolute top-0 left-0 w-px h-28 pointer-events-none" aria-hidden="true" />

      {/* Top Navigation */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 0. Hero Section ────────────────────────────── */}
        <LandingHero />

        {/* ─── 1. Why In-Bus Advertising & Our Audience ────── */}
        <LandingWhyInBus />

        {/* ─── 2. Our Network: Kigali Coverage & Key Destinations ── */}
        <LandingRouteCoverage />

        {/* ─── 3. Interactive Campaign Visualiser (Lazy Studio Shell) ─── */}
        <LandingCreativeVisualizer />

        {/* ─── 4. Built For Brands (6 Sectors) ─────────────── */}
        <LandingBuiltForBrands />

        {/* ─── 5. How It Works (5-Step Workflow + POP) ────── */}
        <LandingHowItWorks />

        {/* ─── 6. Who We Work With ────────────────────────── */}
        <LandingWhoWeWorkWith />

        {/* ─── 7. Get On Board & Proposal Form ────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar (idle-loaded chunk) */}
      <DeferredFloatingBar />
    </div>
  );
}
