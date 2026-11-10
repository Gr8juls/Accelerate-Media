import React from "react";
import Image from "next/image";
import KigaliRouteMap from "./KigaliRouteMap";
import { Bus, Users, MapPin, Clock, ArrowRight, Building2, Home, ShoppingBag } from "lucide-react";

const STATS = [
  { icon: Bus, value: "200+", label: "Buses" },
  { icon: Users, value: "500,000+", label: "Daily Reach (Est.)" },
  { icon: MapPin, value: "9+", label: "Key Areas" },
  { icon: Clock, value: "6AM – 10PM", label: "Daily Operation (Mon – Sat)" },
];

const KEY_AREAS = [
  {
    icon: Building2,
    label: "Commercial Districts",
    image: "/media/area-commercial-districts.jpg",
  },
  {
    icon: Home,
    label: "Residential Neighbourhoods",
    image: "/media/area-residential-neighbourhoods.jpg",
  },
  {
    icon: ShoppingBag,
    label: "Shopping Destinations",
    image: "/media/area-shopping-destinations.jpg",
  },
  {
    icon: Bus,
    label: "Public Transport",
    image: "/media/area-public-transport.jpg",
  },
];

export default function LandingRouteCoverage() {
  return (
    <section id="route-coverage" className="bg-[#070B18] relative overflow-hidden">
      
      {/* ═══════════════════════════════════════════
          HERO: Single Full-Bleed Card with Kigali Panoramic Views
          ═══════════════════════════════════════════ */}
      <div className="relative min-h-[80vh] flex items-center overflow-hidden">
        
        {/* Full-bleed Panoramic Kigali View Background */}
        <div className="absolute inset-0">
          <Image
            src="/kigali-skyline-aerial.jpg"
            alt="Panoramic view of Kigali skyline and transit corridors"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Base dark tint for contrast */}
          <div className="absolute inset-0 bg-[#070B18]/60" />
          {/* Left-to-right reading gradient — text side darker, right side opens up the panoramic view */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B18] via-[#070B18]/90 to-transparent" />
          {/* Bottom vignette blending cleanly into stats */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070B18] to-transparent" />
        </div>

        {/* Decorative pink organic glow — bottom-left */}
        <div
          className="absolute bottom-0 left-0 pointer-events-none"
          style={{
            width: "340px",
            height: "340px",
            background:
              "radial-gradient(ellipse at 20% 85%, rgba(255,0,79,0.55) 0%, rgba(180,0,55,0.3) 35%, transparent 70%)",
            borderRadius: "58% 80% 48% 72% / 62% 48% 78% 68%",
            filter: "blur(4px)",
            transform: "translate(-25%, 30%)",
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 py-24 sm:py-32">
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
              <span
                className="text-[#FF0055] text-xs font-black uppercase tracking-[0.3em]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Route Coverage
              </span>
            </div>
            
            {/* Heading */}
            <h2 
              className="text-5xl sm:text-6xl xl:text-7xl font-black text-white leading-[1.0] tracking-tight mb-6"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              City-Wide Reach<br />
              Across <span className="text-[#FF0055]">Kigali.</span>
            </h2>
            
            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              A high-impact in-bus network connecting your brand with Kigali&apos;s busiest routes, communities and commercial areas.
            </p>
            
            {/* CTA */}
            <a
              href="#route-visualiser"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-[#FF0055] text-white hover:bg-[#FF0055] font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#FF0055]/20 hover:shadow-[#FF0055]/40"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>View Route Areas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
      
      {/* ═══════════════════════════════════════════
          STATS BAR
          ═══════════════════════════════════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#0D1426]/90 backdrop-blur-md border border-white/10 hover:border-[#FF004F]/50 transition-all duration-300 hover:scale-[1.02] shadow-xl"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FF004F]/15 border border-[#FF004F]/30 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#FF004F]" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white leading-none" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {value}
                </div>
                <div className="text-[11px] text-slate-400 font-medium leading-tight mt-1">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* ═══════════════════════════════════════════
          ROUTE VISUALISER CARD
          ═══════════════════════════════════════════ */}
      <div id="route-visualiser" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0D1426] via-[#0E172C] to-[#0A0F1F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Route Visualiser
            </h3>
            <p className="text-slate-400 text-sm">Explore key areas, routes and audience reach.</p>
          </div>
          <a
            href="#kigali-route-map"
            aria-label="Explore interactive route coverage map"
            className="w-12 h-12 rounded-full bg-[#FF0055] flex items-center justify-center hover:bg-[#D10030] transition-colors shadow-lg shadow-[#FF0055]/30 shrink-0 self-end sm:self-auto hover:scale-105 active:scale-95"
          >
            <ArrowRight className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          INTERACTIVE MAP (KigaliRouteMap)
          ═══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <KigaliRouteMap />
      </div>
      
      {/* ═══════════════════════════════════════════
          KEY AREAS WE COVER (CLIENT SPEC IMAGE 1 - 2x2 LUXURY GRID)
          ═══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-1 bg-[#FF0055] rounded-full shadow-[0_0_10px_#FF0055]" />
            <span
              className="text-white text-xs sm:text-sm font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Key Areas We Cover
            </span>
          </div>
        </div>
        
        {/* 2x2 Distinct Card Grid from Mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {KEY_AREAS.map(({ icon: Icon, label, image }) => (
            <a
              key={label}
              href="#kigali-route-map"
              className="group relative rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] cursor-pointer border border-white/10 hover:border-[#FF0055]/60 transition-all duration-500 shadow-2xl block hover:-translate-y-1"
            >
              <Image
                src={image}
                alt={label}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 select-none"
              />
              {/* Subtle bottom vignette for badge legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
              
              {/* Floating Bottom Card Strip (Directly Matching Mockup Badges) */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FF0055] flex items-center justify-center shrink-0 shadow-lg shadow-[#FF0055]/40 text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className="text-white text-base sm:text-lg font-black leading-tight tracking-tight drop-shadow-md"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {label}
                  </span>
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#FF0055] group-hover:border-[#FF0055] group-hover:scale-110 transition-all shrink-0">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      
      {/* ═══════════════════════════════════════════
          SHOWSTOPPER FOOTER BANNER: "Your Brand Moves With It."
          (Kigali Night Skyline + Convention Centre Dome + CTA Button)
          ═══════════════════════════════════════════ */}
      <div className="relative pt-16 pb-28 sm:pb-36 overflow-hidden">
        
        {/* Sweeping Ambient Magenta Glowing Ribbon Curves */}
        <div
          className="absolute -bottom-24 -left-24 pointer-events-none"
          style={{
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(ellipse at 20% 85%, rgba(255,0,85,0.45) 0%, rgba(180,0,55,0.2) 40%, transparent 70%)",
            borderRadius: "58% 80% 48% 72% / 62% 48% 78% 68%",
            filter: "blur(20px)",
          }}
        />
        <div
          className="absolute -top-12 -right-24 pointer-events-none"
          style={{
            width: "480px",
            height: "480px",
            background:
              "radial-gradient(circle, rgba(255,0,85,0.30) 0%, transparent 65%)",
            filter: "blur(30px)",
          }}
        />

        {/* Ambient Panoramic Kigali Night Skyline Backdrop with Illuminated KCC Dome */}
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-56 pointer-events-none select-none opacity-85">
          <Image
            src="/media/kigali-dome-night-skyline.jpg"
            alt="Kigali illuminated night skyline with iconic glowing Convention Centre dome"
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* Top fade gradient to blend seamlessly into the dark section */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#070B18]/60 to-[#070B18]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-block">
            <h3
              className="text-4xl sm:text-6xl lg:text-7xl font-black italic tracking-tight text-white leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Your Brand{" "}
              <span className="text-[#FF0055]">Moves With It.</span>
            </h3>

            {/* Glowing Magenta Brush Swoosh Underline */}
            <div className="flex justify-end -mt-1 sm:-mt-2">
              <svg
                className="w-48 sm:w-72 h-3.5 sm:h-5 text-[#FF0055]"
                viewBox="0 0 280 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 14 C90 3, 190 3, 276 9"
                  stroke="#FF0055"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_10px_#FF0055]"
                />
              </svg>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <a
              href="#get-on-board"
              className="inline-flex items-center gap-3 px-10 py-4.5 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_14px_rgba(255,0,85,0.35)] hover:shadow-[0_4px_20px_rgba(255,0,85,0.55)] transition-all hover:scale-105 active:scale-95"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Plan Your Campaign</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
