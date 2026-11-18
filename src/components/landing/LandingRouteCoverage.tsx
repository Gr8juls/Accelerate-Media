import React, { memo } from "react";
import Image from "next/image";
import { ArrowRight, Bus, Users, Calendar } from "lucide-react";
import KigaliRouteMap from "./KigaliRouteMap";

const KEY_AREAS = [
  {
    label: "City Centre (CBD)",
    image: "/images/routes/area-commercial-districts.jpg",
    objectPosition: "object-center",
  },
  {
    label: "Convention & Events",
    image: "/images/routes/area-convention-events.jpg",
    objectPosition: "object-[center_28%]",
  },
  {
    label: "Business Districts",
    image: "/images/hubs/hub-city-transport.jpg",
    objectPosition: "object-center",
  },
  {
    label: "Residential Neighbourhoods",
    image: "/images/routes/area-residential-neighbourhoods.jpg",
    objectPosition: "object-center",
  },
  {
    label: "Universities & Schools",
    image: "/images/routes/area-universities-schools.jpg",
    objectPosition: "object-center",
  },
  {
    label: "Transport Hubs & Interchanges",
    image: "/images/hubs/hub-daylight-terminal.jpg",
    objectPosition: "object-center",
  },
];

const NETWORK_STATS = [
  { icon: Bus, value: "200+", label: "Buses in network" },
  { icon: Users, value: "500", label: "Passengers per bus per day" },
  { icon: Calendar, value: "7", label: "Days per week" },
];

const LandingRouteCoverage = memo(function LandingRouteCoverage() {
  return (
    <section id="our-network" className="bg-[#0A0A0A] text-white py-20 lg:py-28 relative overflow-hidden">
      <div id="route-coverage" className="absolute -top-20 left-0 pointer-events-none" />
      {/* Ambient Radial Glow */}
      <div
        className="absolute top-1/3 left-0 pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(255,0,85,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(255,0,85,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Main 2-Panel Grid matching client image 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          
          {/* ─── LEFT PANEL: ROUTES ACROSS KIGALI ─── */}
          <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#16161D] via-[#121218] to-[#0E0E13] border border-white/10 hover:border-white/20 flex flex-col justify-between shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 relative overflow-hidden">
            {/* Subtle radial glow (zero blur filter cost) */}
            <div
              className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(255,0,85,0.10) 0%, transparent 70%)" }}
            />

            <div className="space-y-6 relative z-10">
              {/* Eyebrow */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-[#FF0055]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Our Network
                </span>
              </div>

              {/* Heading */}
              <h2
                className="text-3xl sm:text-5xl font-black text-white leading-[1.05] tracking-tight uppercase drop-shadow-sm"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Routes<br />
                Across<br />
                <span className="text-[#FF0055]">Kigali</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                A citywide in-bus network covering Kigali&apos;s key commuter routes
                and high-traffic areas.
              </p>

              {/* View Route Coverage button */}
              <div>
                <a
                  href="#kigali-route-map"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF0055]/10 border-2 border-[#FF0055] hover:bg-[#FF0055] text-white text-xs font-black uppercase tracking-wider transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-[0_6px_20px_-4px_rgba(255,0,85,0.3)] hover:shadow-[0_10px_28px_-4px_rgba(255,0,85,0.55)]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  <span>View Route Coverage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Kigali Network Stats Row */}
            <div className="mt-8 pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-1 min-[360px]:grid-cols-3 gap-2.5 sm:gap-3.5 relative z-10">
              {NETWORK_STATS.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-white/15 shadow-sm transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 space-y-1"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[#FF0055]">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="text-lg sm:text-2xl font-black text-white tracking-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {value}
                    </span>
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] text-slate-400 font-medium leading-tight">
                    {label}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* ─── RIGHT PANEL: KEY AREAS WE COVER (2x3 Grid) ─── */}
          <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#16161D] via-[#121218] to-[#0E0E13] border border-white/10 hover:border-white/20 flex flex-col justify-between shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 relative overflow-hidden">
            <div
              className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)" }}
            />
            <div className="space-y-6 relative z-10">
              
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3
                  className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Key Areas <span className="text-[#FF0055]">We Cover</span>
                </h3>
              </div>

              {/* 2x3 Grid of 6 Area Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {KEY_AREAS.map(({ label, image, objectPosition }) => (
                  <div
                    key={label}
                    className="group relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/3] border border-white/12 hover:border-[#FF0055]/60 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.7)] hover:shadow-[0_14px_30px_-6px_rgba(255,0,85,0.3)] cursor-pointer"
                  >
                    <Image
                      src={image}
                      alt={label}
                      fill
                      loading="lazy"
                      quality={82}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                      className={`object-cover ${objectPosition} group-hover:scale-105 transition-transform duration-500 select-none`}
                    />
                    {/* Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent pointer-events-none" />

                    {/* Label Overlay */}
                    <div className="absolute inset-x-2.5 bottom-2.5 text-center pointer-events-none">
                      <span
                        className="text-[11px] sm:text-xs font-black text-white leading-tight drop-shadow-md group-hover:text-[#FF0055] transition-colors duration-200 block"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* ─── Interactive Kigali Route Map Drawer / Viewport ─── */}
        <div id="kigali-route-map" className="pt-4">
          <KigaliRouteMap />
        </div>

      </div>
    </section>
  );
});

export default LandingRouteCoverage;
