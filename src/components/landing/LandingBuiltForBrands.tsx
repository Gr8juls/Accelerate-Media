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
    <section className="relative bg-white text-slate-950 py-16 sm:py-20 border-b border-slate-200/80 overflow-hidden">
      {/* Subtle radial glow accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[260px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,0,85,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Title */}
          <div className="shrink-0 space-y-2">
            <div className="w-10 h-1.5 bg-[#FF0055] rounded-full shadow-[0_0_10px_rgba(255,0,85,0.35)]" />
            <h2
              className="text-3xl sm:text-4xl font-black text-slate-950 uppercase tracking-tight leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Built For<br />
              <span className="text-[#FF0055]">Brands</span>
            </h2>
          </div>

          {/* Right: 7-Sector Horizontal Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5 flex-grow">
            {BRAND_SECTORS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center p-5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_20px_-4px_rgba(15,23,42,0.06)] hover:border-[#FF0055]/45 hover:shadow-[0_14px_30px_-6px_rgba(255,0,85,0.14)] hover:-translate-y-1 transition-all duration-200 ease-in-out group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF0055]/10 border border-[#FF0055]/20 shadow-sm flex items-center justify-center mb-3 group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.4)] group-hover:scale-105 transition-all duration-200 ease-in-out">
                  <Icon className="w-5 h-5 text-[#FF0055] group-hover:text-white transition-colors duration-200" />
                </div>
                <span
                  className="text-xs font-black text-slate-900 leading-tight group-hover:text-[#FF0055] transition-colors duration-200"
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
