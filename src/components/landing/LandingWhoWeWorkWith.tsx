import React, { memo } from "react";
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

const LandingWhoWeWorkWith = memo(function LandingWhoWeWorkWith() {
  return (
    <section id="who-we-work-with" className="py-12 sm:py-20 lg:py-24 bg-white text-slate-950 border-y border-slate-200/80 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,79,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-12 sm:space-y-16">

        {/* ─── Header ─────────────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF0055]/10 border border-[#FF0055]/25 shadow-sm text-slate-900 text-[11px] font-black uppercase tracking-[0.2em]">
            <Handshake className="w-3.5 h-3.5 text-[#FF0055]" />
            <span>Partners &amp; Collaborators</span>
          </div>

          <h2
            className="text-[clamp(1.35rem,4.4vw,2rem)] sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-black text-slate-950 uppercase tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Who We <span className="text-[#FF0055]">Work With</span>
          </h2>

          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed font-normal">
            From leading HR &amp; recruitment consultancies to telecoms giants, banks, and consumer brands,
            Rwanda&apos;s leading organisations partner with Accelerate Media to move their message across Kigali.
          </p>
        </div>

        {/* ─── Featured Partner: NFT Consult ─── */}
        <div className="relative overflow-hidden p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-[2.5rem] bg-[#0A0A0A] text-white border border-[#FF0055]/35 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.2)] space-y-6">
          <div
            className="absolute -top-24 -right-24 w-80 h-80 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(255,0,85,0.14) 0%, transparent 70%)" }}
          />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 relative z-10">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF0055]/15 border border-[#FF0055]/30 text-[#FF0055] text-[10px] font-black uppercase tracking-widest shadow-sm">
                Official Network Partner
              </div>

              {/* NFT Consult Logo & Brand Header */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="relative w-32 sm:w-36 h-16 sm:h-20 rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)] border border-white/40 shrink-0 overflow-hidden">
                  <Image
                    src="/images/brand/nft-consult-transparent.png"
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
                    className="text-xl sm:text-3xl font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    NFT Consult
                  </h3>
                  <p className="text-xs text-[#FF0055] font-bold uppercase tracking-widest mt-0.5">
                    HR &amp; Recruitment Solutions · East Africa
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
                NFT Consult is one of East Africa&apos;s foremost HR and staffing consultancies.
                Working in partnership with Accelerate Media, NFT Consult leverages Kigali&apos;s in-bus
                transit network to reach hundreds of thousands of daily working professionals with
                career opportunities, talent placement campaigns, and employer branding.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#get-on-board"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FF0055] hover:bg-[#D10030] border border-white/15 text-white text-xs font-black uppercase tracking-wider shadow-[0_8px_24px_-4px_rgba(255,0,85,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_14px_32px_-4px_rgba(255,0,85,0.65)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 whitespace-nowrap"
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
              className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Industries We <span className="text-[#FF0055]">Empower</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="group p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 hover:border-[#FF0055]/45 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(255,0,85,0.14)] space-y-3.5"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FF0055]/10 border border-[#FF0055]/20 shadow-sm flex items-center justify-center group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.4)] transition-[background-color,border-color,box-shadow] duration-200">
                  <Building2 className="w-5 h-5 text-[#FF0055] group-hover:text-white transition-colors duration-200" />
                </div>
                <div>
                  <div className="text-[10px] font-black text-[#FF0055] uppercase tracking-widest mb-1">
                    {partner.category}
                  </div>
                  <h4
                    className="text-base font-black text-slate-950 uppercase group-hover:text-[#FF0055] transition-colors duration-200"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {partner.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1 font-normal">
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
});

export default LandingWhoWeWorkWith;
