"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RwandaInteractiveMap from "@/components/RwandaInteractiveMap";
import AudienceCharts from "@/components/AudienceCharts";
import LeadModal, { ModalMode } from "@/components/LeadModal";
import CaseStudyModal from "@/components/CaseStudyModal";
import MediaLightbox from "@/components/MediaLightbox";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

import { NETWORK_TOTALS, RWANDA_ROUTES, RouteData } from "@/data/networkRoutes";
import { ADVERTISING_SOLUTIONS, AdvertisingSolution } from "@/data/advertisingSolutions";
import { CASE_STUDIES, CaseStudy } from "@/data/caseStudies";
import { BLOG_POSTS, BlogPost } from "@/data/blogInsights";
import { COMPANY_PROFILE } from "@/data/companyData";

import { 
  Tv, 
  MapPin, 
  BarChart3, 
  Users, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  ArrowUpRight, 
  Play, 
  CheckCircle2, 
  Building2, 
  Download, 
  Calendar, 
  Phone, 
  Mail, 
  ExternalLink,
  Layers,
  Sparkles,
  TrendingUp,
  FileText,
  BadgePercent,
  Compass,
  Briefcase,
  Eye
} from "lucide-react";

export default function HomePage() {
  // Modal states
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('proposal');
  const [selectedRouteForProposal, setSelectedRouteForProposal] = useState<string | undefined>(undefined);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedSolutionTab, setSelectedSolutionTab] = useState<string>(ADVERTISING_SOLUTIONS[0].id);

  // Active solution data
  const currentSolution = ADVERTISING_SOLUTIONS.find(s => s.id === selectedSolutionTab) || ADVERTISING_SOLUTIONS[0];

  const handleOpenLeadModal = (mode: ModalMode = 'proposal', routeName?: string) => {
    setModalMode(mode);
    setSelectedRouteForProposal(routeName);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex flex-col font-sans selection:bg-[#FF004F] selection:text-white">
      {/* Navbar with Sticky Navigation and Live Status */}
      <Navbar onRequestProposal={(mode) => handleOpenLeadModal(mode || 'proposal')} />

      <main className="flex-grow">
        {/* ========================================================================= */}
        {/* SECTION 1: HERO SECTION */}
        {/* ========================================================================= */}
        <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
          {/* Subtle Ambient Corporate Glow (Not oversized) */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF004F]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#182337]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Hero Content */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Authority Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141C2E] border border-[#2B3A54] text-xs font-semibold text-slate-200 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse"></span>
                  <span className="text-[#FF004F] font-bold">RDB Registered DOOH Network</span>
                  <span className="text-slate-500">•</span>
                  <span>500+ Buses & 1,000+ Screens Nationwide</span>
                </div>

                {/* Primary Headline */}
                <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
                  Rwanda's First <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">In-Bus Digital</span> <br />
                  <span className="text-[#FF004F]">Advertising Network</span>
                </h1>

                {/* Subheadline */}
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
                  Reach thousands of commuters daily through high-impact digital screens across Rwanda's leading transport routes.
                </p>

                {/* Proof Metrics Strip */}
                <div className="grid grid-cols-3 gap-4 pt-2 border-y border-[#1E273D] py-4">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-heading">850K+</div>
                    <div className="text-xs text-slate-400 font-medium">Daily Verified Reach</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#FF004F] font-heading">25.5M+</div>
                    <div className="text-xs text-slate-400 font-medium">Monthly Impressions</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-heading">84%</div>
                    <div className="text-xs text-slate-400 font-medium">Screen Attention Rate</div>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => handleOpenLeadModal('proposal')}
                    className="px-7 py-4 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-xl shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all flex items-center gap-2.5 text-sm"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#coverage"
                    className="px-7 py-4 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white font-semibold rounded-lg border border-[#2B3A54] transition-all flex items-center gap-2 text-sm"
                  >
                    <Compass className="w-4 h-4 text-[#FF004F]" />
                    <span>View Network Coverage</span>
                  </a>
                </div>

                {/* Target Enterprises Tag */}
                <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Trusted by Tier-1 Banks, Telecoms, FMCG Conglomerates & Government Agencies</span>
                </div>
              </div>

              {/* Right Column: High-Fidelity In-Bus Digital Screen Mockup */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl bg-gradient-to-b from-[#141E30] to-[#0A0F1C] p-3 border border-[#2B3A54] shadow-2xl">
                  {/* Digital Screen Display Simulation */}
                  <div className="aspect-[16/10] rounded-xl bg-[#060A14] overflow-hidden border border-[#212E46] relative flex flex-col justify-between p-5 shadow-inner">
                    {/* Top Broadcast Ticker */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF004F] animate-pulse"></span>
                        <span className="text-white font-mono font-bold tracking-wider text-[11px]">
                          KIGALI – MUSANZE EXPRESS
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                        1080P SYNC BROADCAST
                      </span>
                    </div>

                    {/* Central Brand Ad Space */}
                    <div className="my-auto text-center space-y-2 py-6 px-4 rounded-lg bg-[#0E1626]/80 border border-[#24334D]">
                      <div className="inline-block text-[10px] uppercase font-bold text-[#FF004F] tracking-widest">
                        COMMERCIAL AIRTIME DEMONSTRATION
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-white font-heading">
                        CAPTIVE ATTENTION.
                      </div>
                      <p className="text-xs text-slate-300 max-w-xs mx-auto">
                        Seated commuters average 38+ minutes uninterrupted forward viewing gaze. Zero skip buttons.
                      </p>
                      <div className="pt-2 flex items-center justify-center gap-2">
                        <span className="text-[10px] bg-[#182438] text-slate-300 px-2 py-1 rounded font-mono">
                          Slot: 30s Prime Loop
                        </span>
                        <span className="text-[10px] bg-[#182438] text-emerald-400 px-2 py-1 rounded font-mono">
                          94% Completion
                        </span>
                      </div>
                    </div>

                    {/* Bottom Telemetry Footer */}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-[#1C283E] pt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#FF004F]" />
                        Passing Rulindo Commercial Stop
                      </span>
                      <span className="font-mono text-slate-300">
                        Bus #RAD-412C • 54 Pass.
                      </span>
                    </div>
                  </div>

                  {/* Hardware Specification Tag under display */}
                  <div className="mt-3 px-3 py-2 bg-[#090D18] rounded-lg border border-[#1E273D] flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Tv className="w-4 h-4 text-[#FF004F]" />
                      Commercial Dual Anti-Glare 1,200 Nit Displays
                    </span>
                    <span className="text-[#FF004F] font-bold font-mono">99.8% Uptime SLA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: WHY ACCELERATE MEDIA (4 Enterprise Pillars) */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#0A0F1C] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                The Enterprise Difference
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Why Rwanda's Leading Brands Advertise With Us
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Traditional billboards suffer from fleeting glances. Social media suffers from ad-blockers and banner blindness. In-bus digital advertising delivers captive, verified consumer immersion.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Pillar 1 */}
              <div className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#3A4E72] transition-all space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-heading">
                  100% Captive Commuter Gaze
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Passengers are comfortably seated for 45 to 190 minutes per journey with zero ability to skip or scroll past your brand story.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#FF004F] flex items-center gap-1">
                  <span>84% Continuous Attention</span>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#3A4E72] transition-all space-y-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-heading">
                  National Commercial Arterials
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Dominating Rwanda's primary economic transit corridors: Kigali, Musanze, Rubavu, Huye, Muhanga, Kayonza, and all 5 provinces.
                </p>
                <div className="pt-2 text-xs font-semibold text-cyan-400 flex items-center gap-1">
                  <span>11 Strategic Commercial Hubs</span>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#3A4E72] transition-all space-y-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-heading">
                  Verifiable Audit Telemetry
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Cloud IoT logging records exact second-by-second playback timestamps, GPS coordinates, bus registration numbers, and screen health.
                </p>
                <div className="pt-2 text-xs font-semibold text-emerald-400 flex items-center gap-1">
                  <span>Audit-Ready Proof of Performance</span>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#3A4E72] transition-all space-y-4">
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-heading">
                  Proven Commercial Conversion
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  93% smartphone possession enables immediate on-board app downloads, mobile money USSD triggers, and verified retail purchase intent.
                </p>
                <div className="pt-2 text-xs font-semibold text-amber-400 flex items-center gap-1">
                  <span>74% Lower Effective CPA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: NETWORK COVERAGE & INTERACTIVE MAP OF RWANDA */}
        {/* ========================================================================= */}
        <section id="coverage" className="py-20 bg-[#070A14] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                  Rwanda Geographic Footprint
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  National Transit Network Coverage
                </h2>
                <p className="text-sm text-slate-400">
                  Operate your campaigns across Rwanda's major transportation arteries connecting Kigali with Musanze, Rubavu, Huye, Muhanga, Karongi, Ngoma, Nyamagabe, Rulindo, Kayonza, and Nyabihu.
                </p>
              </div>

              <button
                onClick={() => handleOpenLeadModal('proposal')}
                className="px-5 py-3 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg text-xs flex items-center gap-2 shadow-md shadow-[#FF004F]/30 self-start md:self-auto"
              >
                <span>Book Corridors in Your Media Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Rwanda Map Component */}
            <RwandaInteractiveMap 
              onSelectRouteForProposal={(route) => handleOpenLeadModal('proposal', route.name)}
            />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4: ADVERTISING SOLUTIONS & PACKAGES */}
        {/* ========================================================================= */}
        <section id="solutions" className="py-20 bg-[#0A0F1C] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                Enterprise Products & Rate Cards
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Comprehensive Advertising Solutions
              </h2>
              <p className="text-sm text-slate-400">
                Tailored digital transit media products engineered for enterprise marketing objectives, from continuous brand dominance to rapid product launch blitzes.
              </p>
            </div>

            {/* Solution Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#1E273D] scrollbar-none">
              {ADVERTISING_SOLUTIONS.map((sol) => (
                <button
                  key={sol.id}
                  onClick={() => setSelectedSolutionTab(sol.id)}
                  className={`px-4 py-3 rounded-t-lg text-xs sm:text-sm font-bold transition-all shrink-0 border-b-2 flex items-center gap-2 ${
                    selectedSolutionTab === sol.id
                      ? "text-white border-[#FF004F] bg-[#141C2E]"
                      : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#101624]"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#FF004F]">{sol.code}</span>
                  <span>{sol.category}</span>
                </button>
              ))}
            </div>

            {/* Active Solution Details Card */}
            <div className="p-8 md:p-10 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
                    {currentSolution.tagline}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                    {currentSolution.headline}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {currentSolution.description}
                  </p>

                  {/* Key Benefits List */}
                  <div className="pt-2 space-y-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider block">
                      Core Strategic Advantages:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {currentSolution.keyBenefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="lg:col-span-4 p-5 rounded-xl bg-[#141C2E] border border-[#24314A] space-y-3 text-xs">
                  <span className="font-bold text-white uppercase tracking-wider text-[11px] block border-b border-[#24314A] pb-2">
                    Broadcast Technical Specifications
                  </span>
                  <div className="flex justify-between py-1 border-b border-[#1E273D]">
                    <span className="text-slate-400">Native Resolution:</span>
                    <span className="text-slate-200 font-mono font-semibold">{currentSolution.specs.resolution}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#1E273D]">
                    <span className="text-slate-400">Loop Interval:</span>
                    <span className="text-slate-200 font-mono font-semibold">{currentSolution.specs.loopFrequency}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#1E273D]">
                    <span className="text-slate-400">Slot Length:</span>
                    <span className="text-slate-200 font-mono font-semibold">{currentSolution.specs.slotDuration}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Audio Support:</span>
                    <span className="text-slate-200 font-mono font-semibold">{currentSolution.specs.audioSupport}</span>
                  </div>

                  <div className="pt-3">
                    <button
                      onClick={() => handleOpenLeadModal('proposal')}
                      className="w-full py-2.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#FF004F]/30"
                    >
                      <span>Configure Flight for This Solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Available Packages Grid */}
              <div className="space-y-4 pt-6 border-t border-[#1E273D]">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white uppercase tracking-wider font-heading">
                    Available Packages & Fleet Tiers
                  </h4>
                  <span className="text-xs text-slate-400">Corporate custom flights available upon request</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {currentSolution.availablePackages.map((pkg, idx) => (
                    <div 
                      key={idx}
                      className={`p-6 rounded-xl relative flex flex-col justify-between space-y-4 transition-all ${
                        pkg.isPopular 
                          ? 'bg-[#141C2E] border-2 border-[#FF004F] shadow-xl shadow-[#FF004F]/10' 
                          : 'bg-[#101726] border border-[#232F46]'
                      }`}
                    >
                      {pkg.isPopular && (
                        <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#FF004F] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                          Enterprise Favorite
                        </span>
                      )}

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          {pkg.tier}
                        </span>
                        <h5 className="text-lg font-bold text-white font-heading">
                          {pkg.name}
                        </h5>
                        <div className="text-xl font-extrabold text-[#FF004F] font-mono">
                          {pkg.priceGuideRwf}
                        </div>
                      </div>

                      <div className="space-y-2 text-xs py-2 border-y border-[#1E273D] text-slate-300">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Fleet Deployment:</span>
                          <span className="font-semibold text-white">{pkg.busesCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Daily Frequency:</span>
                          <span className="font-semibold text-white">{pkg.dailyLoopsPerBus}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Monthly Projection:</span>
                          <span className="font-semibold text-emerald-400">{pkg.monthlyImpressions}</span>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {pkg.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => handleOpenLeadModal('proposal')}
                        className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all ${
                          pkg.isPopular
                            ? 'bg-[#FF004F] hover:bg-[#E60046] text-white shadow-md shadow-[#FF004F]/30'
                            : 'bg-[#182337] hover:bg-[#212E48] text-slate-200 border border-[#2B3A54]'
                        }`}
                      >
                        Select {pkg.tier} Package
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 5: AUDIENCE INSIGHTS DASHBOARD */}
        {/* ========================================================================= */}
        <section id="insights" className="py-20 bg-[#070A14] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                  Data-Driven Intelligence
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  Audience Insights & Commuter Telemetry
                </h2>
                <p className="text-sm text-slate-400">
                  Transparent, verified commuter analytics gathered across our contracted transit fleets to empower enterprise marketing directors and media agencies.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleOpenLeadModal('planner')}
                  className="px-5 py-3 bg-[#141C2E] hover:bg-[#1E273D] text-white font-bold rounded-lg border border-[#2B3A54] text-xs flex items-center gap-2"
                >
                  <BarChart3 className="w-4 h-4 text-[#FF004F]" />
                  <span>Launch Campaign Planner</span>
                </button>
                <button
                  onClick={() => handleOpenLeadModal('mediakit')}
                  className="px-5 py-3 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg text-xs flex items-center gap-2 shadow-md shadow-[#FF004F]/30"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Audience Deck</span>
                </button>
              </div>
            </div>

            {/* Audience Charts Dashboard Component */}
            <AudienceCharts />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 6: CASE STUDIES (Rwandan Corporate Success Stories) */}
        {/* ========================================================================= */}
        <section id="casestudies" className="py-20 bg-[#0A0F1C] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                Audited Commercial Results
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Client Case Studies & Campaign Impact
              </h2>
              <p className="text-sm text-slate-400">
                Explore how leading commercial banks, telecom operators, and FMCG conglomerates leveraged Accelerate Media to achieve verified market dominance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CASE_STUDIES.map((study) => (
                <div
                  key={study.id}
                  onClick={() => setActiveCaseStudy(study)}
                  className="group cursor-pointer p-8 rounded-2xl bg-[#0D1424] border border-[#232F46] hover:border-[#FF004F]/50 transition-all duration-200 flex flex-col justify-between space-y-6 shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-1 rounded bg-[#FF004F]/10 text-[#FF004F] font-bold uppercase tracking-wider border border-[#FF004F]/30 text-[10px]">
                        {study.badge}
                      </span>
                      <span className="text-slate-400 font-mono">{study.duration}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading group-hover:text-[#FF004F] transition-colors leading-snug">
                      {study.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed">
                      {study.objective}
                    </p>

                    {/* Results Strip */}
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1E273D]">
                      {study.results.map((res, idx) => (
                        <div key={idx}>
                          <div className="text-xl font-extrabold text-[#FF004F] font-heading">{res.metric}</div>
                          <div className="text-[11px] font-semibold text-slate-300 leading-tight">{res.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1E273D] flex items-center justify-between text-xs font-bold text-slate-300 group-hover:text-white">
                    <span>Inspect Full Strategy & Verification</span>
                    <ArrowRight className="w-4 h-4 text-[#FF004F] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 7: FILTERABLE MEDIA GALLERY */}
        {/* ========================================================================= */}
        <section id="gallery" className="py-20 bg-[#070A14] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                  Hardware & Fleet Visuals
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  Media & Fleet Operations Gallery
                </h2>
                <p className="text-sm text-slate-400">
                  Examine our industrial-grade in-cabin hardware installations, high-definition screen playback, route scenery, and engineering maintenance routines.
                </p>
              </div>

              <button
                onClick={() => handleOpenLeadModal('proposal')}
                className="px-5 py-3 bg-[#141C2E] hover:bg-[#1E273D] text-white font-bold rounded-lg border border-[#2B3A54] text-xs flex items-center gap-2 self-start md:self-auto"
              >
                <span>Request Custom Screen Placement</span>
                <ArrowRight className="w-4 h-4 text-[#FF004F]" />
              </button>
            </div>

            {/* Filterable Lightbox Component */}
            <MediaLightbox />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 8: ABOUT US & LEADERSHIP TEAM */}
        {/* ========================================================================= */}
        <section id="about" className="py-20 bg-[#0A0F1C] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
            {/* Story & Vision */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                  The Accelerate Media Story
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  Pioneering Intelligent Transit Media Across Rwanda
                </h2>
                <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                  {COMPANY_PROFILE.story.narrative.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Vision & Mission Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-xl bg-[#0D1424] border border-[#232F46] space-y-2">
                    <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">Our Vision</span>
                    <p className="text-xs text-slate-300 leading-relaxed">{COMPANY_PROFILE.vision}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0D1424] border border-[#232F46] space-y-2">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Our Mission</span>
                    <p className="text-xs text-slate-300 leading-relaxed">{COMPANY_PROFILE.mission}</p>
                  </div>
                </div>
              </div>

              {/* Trust Credentials Card */}
              <div className="lg:col-span-5 p-8 rounded-2xl bg-gradient-to-b from-[#141C2E] to-[#0D1424] border border-[#2B3A54] space-y-6">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
                    Institutional Governance
                  </span>
                  <h3 className="text-xl font-bold text-white font-heading">
                    Enterprise Operating Standards
                  </h3>
                </div>

                <div className="space-y-4 text-xs">
                  {COMPANY_PROFILE.coreValues.map((val, idx) => (
                    <div key={idx} className="space-y-1 pb-3 border-b border-[#1E273D] last:border-none">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#FF004F]">{val.code}</span>
                        <span className="font-bold text-white text-sm">{val.title}</span>
                      </div>
                      <p className="text-slate-400 leading-relaxed pl-6">{val.description}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleOpenLeadModal('consultation')}
                  className="w-full py-3 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg transition-all text-xs flex items-center justify-center gap-2 shadow-md shadow-[#FF004F]/30"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Executive Strategy Session</span>
                </button>
              </div>
            </div>

            {/* Leadership Team */}
            <div className="space-y-8 pt-8 border-t border-[#1E273D]">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  Executive Leadership Team
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Steered by seasoned media executives, telecommunications engineers, and institutional economists.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {COMPANY_PROFILE.leadership.map((member, idx) => (
                  <div 
                    key={idx}
                    className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-12 h-12 rounded-full bg-[#182338] border border-[#2B3A54] flex items-center justify-center text-white font-heading font-extrabold text-lg">
                        {member.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white font-heading">{member.name}</h4>
                        <p className="text-xs text-[#FF004F] font-medium">{member.role}</p>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{member.bio}</p>
                    </div>

                    <div className="pt-3 border-t border-[#1E273D] text-[11px] text-slate-400">
                      <span>{member.credentials}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Partners & Institutional Logos Strip */}
            <div className="space-y-6 pt-8 border-t border-[#1E273D]">
              <div className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                Trusted by Leading Rwandan Institutions & Global Brands
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {COMPANY_PROFILE.featuredPartners.map((partner, idx) => (
                  <div 
                    key={idx}
                    className="p-3 rounded-lg bg-[#0D1424] border border-[#232F46] text-center flex flex-col items-center justify-center hover:border-[#FF004F]/40 transition-colors"
                  >
                    <span className="font-heading font-black text-sm text-white tracking-wider">
                      {partner.logoText}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium truncate w-full mt-0.5">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {COMPANY_PROFILE.clientTestimonials.map((t, idx) => (
                <div key={idx} className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] space-y-4 flex flex-col justify-between">
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="pt-2 border-t border-[#1E273D] text-xs">
                    <div className="font-bold text-white">{t.author}</div>
                    <div className="text-slate-400 text-[11px]">{t.role}, {t.organization}</div>
                    <div className="text-[10px] text-[#FF004F] font-mono mt-1">{t.verifiedFlight}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 9: BLOG & INSIGHTS (SEO Ready) */}
        {/* ========================================================================= */}
        <section id="blog" className="py-20 bg-[#070A14] border-b border-[#1E273D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                  Thought Leadership
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  Insights, Research & Market Analysis
                </h2>
                <p className="text-sm text-slate-400">
                  Expert perspectives on Rwandan consumer mobility trends, Digital Out-of-Home performance metrics, and modern advertising strategies.
                </p>
              </div>

              <button
                onClick={() => handleOpenLeadModal('mediakit')}
                className="px-5 py-3 bg-[#141C2E] hover:bg-[#1E273D] text-slate-200 hover:text-white font-semibold rounded-lg border border-[#2B3A54] text-xs flex items-center gap-2 self-start md:self-auto"
              >
                <FileText className="w-4 h-4 text-[#FF004F]" />
                <span>Subscribe to Media Briefs</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <article 
                  key={post.id}
                  className="p-6 rounded-xl bg-[#0D1424] border border-[#232F46] hover:border-[#3B4D70] transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2 py-0.5 rounded bg-[#1A253A] text-cyan-400 font-bold uppercase tracking-wider text-[10px]">
                        {post.category}
                      </span>
                      <span className="text-slate-500 text-[11px]">{post.readTimeMin} min read</span>
                    </div>

                    <h3 className="text-base font-bold text-white font-heading hover:text-[#FF004F] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1E273D] flex items-center justify-between text-xs text-slate-400">
                    <span>{post.publishedDate}</span>
                    <span className="text-white font-semibold flex items-center gap-1 hover:text-[#FF004F]">
                      Read Article <ArrowRight className="w-3.5 h-3.5 text-[#FF004F]" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 10: CONTACT & LEAD GENERATION SUITE */}
        {/* ========================================================================= */}
        <section id="contact" className="py-20 bg-[#0A0F1C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
                Direct Executive Access
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                Contact Accelerate Media Rwanda
              </h2>
              <p className="text-sm text-slate-400">
                Connect with our corporate team at Kigali Heights or initiate an immediate inquiry through our enterprise RFP desk.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Direct Corporate Contacts & Google Maps Embed (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-5">
                  <h3 className="text-lg font-bold text-white font-heading">
                    Kigali Headquarters
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#141C2E] border border-[#24314A] flex items-center justify-center text-[#FF004F] shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-white">{COMPANY_PROFILE.headquarters.building}</div>
                        <div className="text-slate-400">{COMPANY_PROFILE.headquarters.street}</div>
                        <div className="text-slate-400">{COMPANY_PROFILE.headquarters.city}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#141C2E] border border-[#24314A] flex items-center justify-center text-[#FF004F] shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <a href="tel:+250788310900" className="font-bold text-white hover:text-[#FF004F]">
                          {COMPANY_PROFILE.headquarters.phone}
                        </a>
                        <div className="text-[11px] text-slate-400">Executive Hotline & Corporate Desk</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#141C2E] border border-[#24314A] flex items-center justify-center text-[#FF004F] shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <a href="mailto:commercial@acceleratemedia.rw" className="font-bold text-white hover:text-[#FF004F]">
                          {COMPANY_PROFILE.headquarters.email}
                        </a>
                        <div className="text-[11px] text-slate-400">Commercial & RFP Submissions</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#141C2E] border border-[#24314A] flex items-center justify-center text-[#FF004F] shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-white">Business Operating Hours</div>
                        <div className="text-[11px] text-slate-400">{COMPANY_PROFILE.headquarters.workingHours}</div>
                      </div>
                    </div>
                  </div>

                  {/* 4 Lead Generation Quick Actions */}
                  <div className="pt-4 border-t border-[#1E273D] space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Enterprise Self-Service Actions:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => handleOpenLeadModal('proposal')}
                        className="p-2.5 rounded-lg bg-[#141C2E] border border-[#28364F] hover:bg-[#1E2A42] text-left text-slate-200 hover:text-white font-medium flex items-center justify-between"
                      >
                        <span>Request RFP</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF004F]" />
                      </button>
                      <button
                        onClick={() => handleOpenLeadModal('planner')}
                        className="p-2.5 rounded-lg bg-[#141C2E] border border-[#28364F] hover:bg-[#1E2A42] text-left text-slate-200 hover:text-white font-medium flex items-center justify-between"
                      >
                        <span>Campaign Planner</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF004F]" />
                      </button>
                      <button
                        onClick={() => handleOpenLeadModal('consultation')}
                        className="p-2.5 rounded-lg bg-[#141C2E] border border-[#28364F] hover:bg-[#1E2A42] text-left text-slate-200 hover:text-white font-medium flex items-center justify-between"
                      >
                        <span>Book Briefing</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF004F]" />
                      </button>
                      <button
                        onClick={() => handleOpenLeadModal('mediakit')}
                        className="p-2.5 rounded-lg bg-[#141C2E] border border-[#28364F] hover:bg-[#1E2A42] text-left text-slate-200 hover:text-white font-medium flex items-center justify-between"
                      >
                        <span>2026 Media Kit</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF004F]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Google Maps Visual Embed / Map View */}
                <div className="rounded-2xl overflow-hidden border border-[#232F46] bg-[#090D18] aspect-[16/9] relative shadow-md">
                  <iframe
                    title="Accelerate Media Rwanda Kigali Heights Office"
                    src="https://maps.google.com/maps?q=Kigali%20Heights,%20KG%207%20Ave,%20Kigali,%20Rwanda&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 filter invert contrast-125 opacity-85"
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#0A0F1C]/90 border border-[#232F46] px-3 py-1.5 rounded-md text-[11px] text-white flex items-center gap-1.5 shadow-lg">
                    <MapPin className="w-3 h-3 text-[#FF004F]" />
                    <span>Kigali Heights, Kimihurura</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct Corporate Quote Request Form (7 Cols) */}
              <div className="lg:col-span-7 p-8 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-6">
                <div>
                  <div className="text-xs font-bold text-[#FF004F] uppercase tracking-wider mb-1">
                    Direct Inquiry Submission
                  </div>
                  <h3 className="text-2xl font-extrabold text-white font-heading">
                    Request an Official Campaign Quotation
                  </h3>
                  <p className="text-xs text-slate-400">
                    Complete this brief and receive our certified flight availability breakdown within 24 business hours.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleOpenLeadModal('proposal');
                  }}
                  className="space-y-4 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Company Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Commercial Bank of Rwanda"
                        className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Contact Person & Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Marketing Lead"
                        className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Corporate Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="contact@company.rw"
                        className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Phone / WhatsApp Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+250 788 000 000"
                        className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Primary Target Corridor</label>
                      <select className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white">
                        <option>Entire National Network (All 11 Districts)</option>
                        <option>Kigali – Musanze Expressway</option>
                        <option>Kigali – Rubavu Corridor</option>
                        <option>Kigali – Huye Academic Spine</option>
                        <option>Kigali – Muhanga Arterial</option>
                        <option>Eastern Corridor (Kayonza & Ngoma)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-300">Campaign Timeline</label>
                      <select className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white">
                        <option>Immediate (Within 14 Days)</option>
                        <option>Next Quarter (30 – 90 Days)</option>
                        <option>Product Launch Blitz</option>
                        <option>Annual Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-slate-300">Campaign Goals & Creative Specifications</label>
                    <textarea
                      rows={3}
                      placeholder="Outline target demographic, desired video slot duration (15s / 30s), or special geographic weighting..."
                      className="w-full p-3 bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      RFP reference issued immediately upon submission
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all flex items-center gap-2"
                    >
                      <span>Submit Proposal Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Corporate Footer */}
      <Footer onRequestProposal={(mode) => handleOpenLeadModal(mode || 'proposal')} />

      {/* Unified Enterprise Lead Generation Modal */}
      <LeadModal
        isOpen={leadModalOpen}
        initialMode={modalMode}
        preSelectedRoute={selectedRouteForProposal}
        onClose={() => setLeadModalOpen(false)}
      />

      {/* Deep-Dive Case Study Inspection Modal */}
      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onRequestProposal={(mode) => handleOpenLeadModal(mode || 'proposal')}
      />

      {/* Floating WhatsApp Business Concierge */}
      <WhatsAppFloatingButton />
    </div>
  );
}
