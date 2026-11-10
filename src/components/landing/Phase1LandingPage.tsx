import LandingNavbar from "./LandingNavbar";
import LandingHero from "./LandingHero";
import LandingWhyInBus from "./LandingWhyInBus";
import LandingQRCodeSection from "./LandingQRCodeSection";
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
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col selection:bg-[#FF0055] selection:text-white relative overflow-x-hidden">

      {/* Top Navigation */}
      <LandingNavbar />

      <main className="flex-grow">

        {/* ─── 0. Hero Section ──────────────────────────────────────── */}
        <LandingHero />

        {/* ─── 1. Why In-Bus Digital Advertising (Critical LCP Path) ─── */}
        <LandingWhyInBus />

        {/* ─── 1.5. Interactive QR Code Engagement Module ─────────── */}
        <LandingQRCodeSection />

        {/* ─── 2. Route Coverage (Tangible Transit Network Map) ─────── */}
        <LandingRouteCoverage />

        {/* ─── 3. Creative Visualizer (Deferred Viewport Load) ──────── */}
        <DeferredCreativeVisualizer />

        {/* ─── 4. Audience Demographics ────────────────────────────── */}
        <LandingAudience />

        {/* ─── 5. How It Works ─────────────────────────────────────── */}
        <LandingHowItWorks />

        {/* ─── 6. Who We Work With ─────────────────────────────────── */}
        <LandingWhoWeWorkWith />

        {/* ─── 7. FAQ ──────────────────────────────────────────────── */}
        <LandingFAQ />

        {/* ─── 8. Get On Board (Contact Form) ──────────────────────── */}
        <LandingGetOnBoard />

      </main>

      {/* Footer */}
      <LandingFooter />

      {/* Sticky Floating Bottom Contact Bar (Zero Layout Thrashing) */}
      <FloatingContactBar />
    </div>
  );
}
