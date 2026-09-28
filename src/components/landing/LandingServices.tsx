"use client";

import React from "react";
import { 
  Palette, 
  Share2, 
  TrendingUp, 
  FileText, 
  Video, 
  Compass, 
  ArrowRight,
  Tv,
  CheckCircle2
} from "lucide-react";

interface LandingServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export default function LandingServices({ onSelectService }: LandingServicesProps) {
  const services = [
    {
      id: "branding",
      name: "Branding & Identity",
      icon: Palette,
      tagline: "Distinction That Commands Authority",
      desc: "Complete visual identity design, logo creation, corporate guidelines, typography, and brand positioning that separates your company from competitors.",
      deliverables: ["Logo & Brand System", "Style Guides & Typography", "Corporate Collateral & Packaging"],
      accent: "from-pink-500/20 to-rose-500/5",
    },
    {
      id: "social-media",
      name: "Social Media Management",
      icon: Share2,
      tagline: "Active Community & Consistent Voice",
      desc: "End-to-end management across LinkedIn, Instagram, X (Twitter), and TikTok. We design compelling content calendars, manage community engagement, and grow loyal audiences.",
      deliverables: ["Content Calendar & Curation", "Community Management", "Organic Growth & Analytics"],
      accent: "from-cyan-500/20 to-blue-500/5",
    },
    {
      id: "digital-marketing",
      name: "Digital Marketing",
      icon: TrendingUp,
      tagline: "Targeted Customer Acquisition",
      desc: "High-performance paid advertising across Google Search, Meta Ads, programmatic networks, and SEO to generate high-intent customer leads and direct sales.",
      deliverables: ["Google & Meta Ad Campaigns", "Conversion Rate Funnels", "Search Engine Optimization (SEO)"],
      accent: "from-emerald-500/20 to-teal-500/5",
    },
    {
      id: "content-creation",
      name: "Content Creation",
      icon: FileText,
      tagline: "Stories That Resonate & Engage",
      desc: "High-caliber graphic design, persuasive copywriting, motion graphics, and corporate case study materials that educate, entertain, and inspire action.",
      deliverables: ["Corporate Copywriting", "Infographics & Graphic Design", "Multi-Format Digital Assets"],
      accent: "from-amber-500/20 to-orange-500/5",
    },
    {
      id: "media-production",
      name: "Media Production",
      icon: Video,
      tagline: "Broadcast-Grade Visual Excellence",
      desc: "Full-service commercial video production, corporate documentaries, event coverage, and high-definition transit video advertisements engineered for maximum viewer retention.",
      deliverables: ["HD Commercials & Brand Videos", "Corporate Photography", "Motion Graphics & 3D Visuals"],
      accent: "from-purple-500/20 to-indigo-500/5",
    },
    {
      id: "marketing-strategy",
      name: "Marketing Strategy",
      icon: Compass,
      tagline: "Data-Backed Roadmaps to Revenue",
      desc: "Comprehensive go-to-market strategies, product launch roadmaps, competitor intelligence, and full-funnel marketing architectures built for long-term ROI.",
      deliverables: ["Go-To-Market (GTM) Roadmaps", "Audience Segmentation & Research", "Budget Allocation & KPI Modeling"],
      accent: "from-[#FF004F]/20 to-pink-500/5",
    },
  ];

  const handleCardClick = (serviceName: string) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const formElement = document.getElementById("inquiry-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#0A0F1C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#182032] border border-[#2A3750] text-[#FF004F] text-xs font-bold uppercase tracking-wider">
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            Comprehensive Media &amp; Marketing Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            From iconic brand identity creation to multi-channel execution and mass-reach broadcast networks, we provide the complete toolkit your business needs to grow.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between p-7 rounded-2xl bg-[#0D1424] border border-[#1E273D] hover:border-[#FF004F]/50 hover:bg-[#121B2F] transition-all duration-300 group shadow-lg"
              >
                <div className="space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#182032] group-hover:bg-[#FF004F]/10 border border-[#232F46] group-hover:border-[#FF004F]/40 text-[#FF004F] flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Phase 1 Core
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#FF004F] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Deliverables */}
                  <div className="pt-2 border-t border-[#1E273D] space-y-1.5">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Button */}
                <div className="pt-6 mt-6 border-t border-[#1E273D]/60">
                  <button
                    onClick={() => handleCardClick(service.name)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#182032] hover:bg-[#FF004F] text-slate-200 hover:text-white text-xs font-bold transition-all duration-200"
                  >
                    <span>Inquire for {service.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Proprietary Transit Media Asset Spotlight */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#141E34] to-[#0F172A] border border-[#2A3750] relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#FF004F]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-bold uppercase tracking-wider">
                <Tv className="w-3.5 h-3.5" />
                <span>Proprietary Media Asset</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                Rwanda&apos;s First Synchronized In-Bus Digital Screen Network
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Combine your branding and digital campaigns with Rwanda&apos;s premier high-definition transit screen network. Capture 850,000+ daily commuters with 45–120 minute captive dwell time and 0% ad skipping.
              </p>
            </div>
            <button
              onClick={() => handleCardClick("In-Bus Digital Screen Network")}
              className="shrink-0 px-6 py-3.5 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-white text-xs font-bold shadow-lg shadow-[#FF004F]/30 transition-all flex items-center gap-2"
            >
              <span>Explore In-Bus Network</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
