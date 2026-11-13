import React from "react";
import Image from "next/image";
import { ArrowRight, Building2, Handshake } from "lucide-react";

// Partners & clients who work with Accelerate Media
const PARTNERS = [
  {
    id: "telecom",
    name: "Telecoms & Tech",
    description: "Mobile network operators and digital payment providers.",
    category: "Telecommunications",
  },
  {
    id: "banking",
    name: "Banking & FinTech",
    description: "Commercial banking groups, wallets and financial services.",
    category: "Financial Services",
  },
  {
    id: "fmcg",
    name: "FMCG & Consumer Goods",
    description: "Fast-moving consumer brands reaching shoppers on daily commutes.",
    category: "Consumer Goods",
  },
  {
    id: "public-sector",
    name: "Public Sector & Civic",
    description: "Government agencies, civic announcements and public notices.",
    category: "Public Sector",
  },
  {
    id: "education",
    name: "Universities & Colleges",
    description: "Higher education institutions engaging the next generation.",
    category: "Higher Education",
  },
  {
    id: "entertainment",
    name: "Events & Entertainment",
    description: "Concerts, conferences and cultural events across Kigali.",
    category: "Events & Media",
  },
];

export default function LandingWhoWeWorkWith() {
  return (
    <section id="who-we-work-with" className="py-20 lg:py-28 bg-[#080D1D] text-white relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,79,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[420px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-sm border border-white/15 shadow-sm text-white text-[11px] font-black uppercase tracking-[0.2em]">
            <Handshake className="w-3.5 h-3.5 text-[#FF0055]" />
            <span>Partners &amp; Collaborators</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight drop-shadow-sm"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Who We <span className="text-[#FF0055]">Work With</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            From leading HR &amp; recruitment consultancies to telecoms giants, banks, and consumer brands,
            Rwanda&apos;s leading organisations partner with Accelerate Media to move their message across Kigali.
          </p>
        </div>

        {/* ─── Featured Partner: NFT Consult (From Client Image 3) ─── */}
        <div className="relative overflow-hidden p-8 sm:p-12 rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-[#0F172E]/95 via-[#0C1224]/95 to-[#090D1A]/95 backdrop-blur-md border border-[#FF0055]/35 shadow-[0_24px_60px_-15px_rgba(255,0,79,0.16),inset_0_1px_0_rgba(255,255,255,0.1)] space-y-6">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#FF0055]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF0055]/15 border border-[#FF0055]/30 text-[#FF0055] text-[10px] font-black uppercase tracking-widest shadow-sm">
                Official Network Partner
              </div>

              {/* NFT Consult Logo & Brand Header */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="relative w-36 h-20 rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)] border border-white/40 shrink-0 overflow-hidden">
                  <Image
                    src="/media/nft-consult-transparent.png"
                    alt="NFT Consult Rwanda – HR & Recruitment Solutions"
                    fill
                    loading="lazy"
                    sizes="144px"
                    className="object-contain p-1"
                    quality={85}
                  />
                </div>
                <div>
                  <h3
                    className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    NFT Consult
                  </h3>
                  <p className="text-xs text-[#FF0055] font-bold uppercase tracking-widest mt-0.5">
                    HR &amp; Recruitment Solutions · East Africa
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                NFT Consult is one of East Africa&apos;s foremost HR and staffing consultancies.
                Working in partnership with Accelerate Media, NFT Consult leverages Kigali&apos;s in-bus
                transit network to reach hundreds of thousands of daily working professionals with
                career opportunities, talent placement campaigns, and employer branding.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#get-on-board"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF0055] hover:bg-[#D10030] border border-white/15 text-white text-xs font-black uppercase tracking-wider shadow-[0_8px_24px_-4px_rgba(255,0,85,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_14px_32px_-4px_rgba(255,0,85,0.65)] transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95 whitespace-nowrap"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ─── Industry Partners Grid ──────────────────────────────────── */}
        <div className="space-y-6">
          <div className="text-center">
            <h3
              className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Industries We <span className="text-[#FF0055]">Empower</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="group p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#0E1426]/90 to-[#090D1A]/90 backdrop-blur-sm border border-white/10 hover:border-[#FF0055]/45 transition-all duration-200 ease-in-out hover:-translate-y-1 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(255,0,85,0.15)] space-y-3.5"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FF0055]/10 border border-[#FF0055]/20 shadow-sm flex items-center justify-center group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.4)] transition-all duration-200 ease-in-out">
                  <Building2 className="w-5 h-5 text-[#FF0055] group-hover:text-white transition-colors duration-200" />
                </div>
                <div>
                  <div className="text-[10px] font-black text-[#FF0055] uppercase tracking-widest mb-1">
                    {partner.category}
                  </div>
                  <h4
                    className="text-base font-black text-white uppercase group-hover:text-[#FF0055] transition-colors duration-200"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {partner.name}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1 font-normal">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
