import React from "react";
import {
  Radio,
  Landmark,
  ShoppingCart,
  GraduationCap,
  Building2,
  Building,
  Heart,
} from "lucide-react";

const BRAND_SECTORS = [
  { icon: Radio, label: "Telecoms & Technology" },
  { icon: Landmark, label: "Banking & Insurance" },
  { icon: ShoppingCart, label: "FMCG & Retail" },
  { icon: GraduationCap, label: "Education & Services" },
  { icon: Building2, label: "Real Estate & Property" },
  { icon: Building, label: "Government & Public Sector" },
  { icon: Heart, label: "Health & Wellness" },
];

export default function LandingBuiltForBrands() {
  return (
    <section className="relative bg-gradient-to-b from-slate-50/70 via-white to-slate-50/40 text-slate-900 py-14 sm:py-18 border-y border-slate-200/60 overflow-hidden">
      {/* Subtle radial glow accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[260px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,0,85,0.035) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Title */}
          <div className="shrink-0 space-y-2">
            <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_8px_rgba(255,0,85,0.3)]" />
            <h2
              className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Built For<br />
              <span className="text-[#FF0055]">Brands</span>
            </h2>
          </div>

          {/* Right: 7-Sector Horizontal Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 flex-grow">
            {BRAND_SECTORS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200/70 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.04)] hover:border-[#FF0055]/35 hover:bg-white hover:shadow-[0_12px_26px_-6px_rgba(255,0,85,0.12),0_4px_10px_-2px_rgba(15,23,42,0.04)] hover:-translate-y-1 transition-all duration-200 ease-in-out group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF0055]/12 to-[#FF0055]/5 border border-[#FF0055]/15 shadow-sm flex items-center justify-center mb-2.5 group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.4)] group-hover:scale-105 transition-all duration-200 ease-in-out">
                  <Icon className="w-5 h-5 text-[#FF0055] group-hover:text-white transition-colors duration-200" />
                </div>
                <span
                  className="text-[11px] font-black text-slate-800 leading-tight group-hover:text-[#FF0055] transition-colors duration-200"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
