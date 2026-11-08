import LandingNavbar from "./LandingNavbar";
import LandingWhyInBus from "./LandingWhyInBus";
import LandingRouteCoverage from "./LandingRouteCoverage";
import DeferredCreativeVisualizer from "./DeferredCreativeVisualizer";
import LandingAudience from "./LandingAudience";
import LandingHowItWorks from "./LandingHowItWorks";
import LandingWhoWeWorkWith from "./LandingWhoWeWorkWith";
import LandingFAQ from "./LandingFAQ";
import LandingGetOnBoard from "./LandingGetOnBoard";
import LandingFooter from "./LandingFooter";
import FloatingContactBar from "./FloatingContactBar";

export default function Phase1LandingPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col selection:bg-[#FF004F] selection:text-white relative overflow-x-hidden">

      {/* Top Navigation — always eager */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 1. Why In-Bus — EAGER (above the fold, drives LCP) ────────── */}
        <LandingWhyInBus />

        {/* ─── 2. Route Coverage ───────────────────────────────────────────── */}
        <LandingRouteCoverage />

        {/* ─── 3. Creative Visualizer (load when approaching viewport) ───── */}
        <DeferredCreativeVisualizer />

        {/* ─── 4. Audience ─────────────────────────────────────────────────── */}
        <LandingAudience />

        {/* ─── 5. How It Works ─────────────────────────────────────────────── */}
        <LandingHowItWorks />

        {/* ─── 6. Who We Work With ─────────────────────────────────────────── */}
        <LandingWhoWeWorkWith />

        {/* ─── 7. FAQ ──────────────────────────────────────────────────────── */}
        <LandingFAQ />

        {/* ─── 8. Get On Board (contact form) ──────────────────────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar */}
      <FloatingContactBar />
    </div>
  );
}
