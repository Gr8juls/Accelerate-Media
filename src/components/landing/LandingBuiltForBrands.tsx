import React, { memo } from "react";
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

const LandingBuiltForBrands = memo(function LandingBuiltForBrands() {
  return (
    <section id="built-for-brands" className="relative bg-white text-slate-950 py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 overflow-hidden">
      {/* Subtle radial glow accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[260px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,0,85,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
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

          {/* Right: Responsive 7-Sector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4 flex-grow">
            {BRAND_SECTORS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="h-full min-h-[116px] flex flex-col items-center justify-center text-center p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_20px_-4px_rgba(15,23,42,0.06)] hover:border-[#FF0055]/45 hover:shadow-[0_14px_30px_-6px_rgba(255,0,85,0.14)] hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-200 group cursor-pointer"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FF0055]/10 border border-[#FF0055]/20 shadow-sm flex items-center justify-center mb-3 group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.4)] group-hover:scale-105 transition-[transform,background-color,border-color] duration-200">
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
});

export default LandingBuiltForBrands;
