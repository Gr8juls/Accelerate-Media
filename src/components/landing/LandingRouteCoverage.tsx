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
    label: "Commercial Hubs",
    image: "/media/hub-kacyiru-cbd-night.jpg",
    fallback: "bg-gradient-to-br from-slate-800 to-slate-900",
  },
  {
    icon: Home,
    label: "Residential Areas",
    image: "/media/hub-gacuriro-night-road.jpg",
    fallback: "bg-gradient-to-br from-slate-800 to-slate-900",
  },
  {
    icon: ShoppingBag,
    label: "Retail & Lifestyle",
    image: "/media/hub-kimironko-buses.jpg",
    fallback: "bg-gradient-to-br from-slate-800 to-slate-900",
  },
  {
    icon: Bus,
    label: "Transport Connections",
    image: "/media/hub-nyabugogo-aerial.jpg",
    fallback: "bg-gradient-to-br from-slate-800 to-slate-900",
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
            href="#route-coverage"
            aria-label="Scroll to top of route coverage"
            className="w-12 h-12 rounded-full bg-[#FF004F] flex items-center justify-center hover:bg-[#D10030] transition-colors shadow-lg shadow-[#FF004F]/30 shrink-0 self-end sm:self-auto"
          >
            <ArrowRight className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          INTERACTIVE MAP (Existing KigaliRouteMap)
          ═══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <KigaliRouteMap />
      </div>
      
      {/* ═══════════════════════════════════════════
          KEY AREAS WE COVER
          ═══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-1 bg-[#FF004F] rounded-full" />
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.3em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Key Areas We Cover
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {KEY_AREAS.map(({ icon: Icon, label, image }) => (
            <div
              key={label}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer border border-white/10 hover:border-[#FF004F]/50 transition-all duration-500 shadow-xl"
            >
              <Image
                src={image}
                alt={label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FF004F] flex items-center justify-center shrink-0 shadow-md">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span
                  className="text-white text-xs sm:text-sm font-bold leading-tight truncate"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* ═══════════════════════════════════════════
          STRATEGIC COVERAGE CREED
          ═══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-4 text-center">
        <div
          className="text-2xl sm:text-4xl font-black text-white italic tracking-tight"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          &ldquo;Where Kigali Moves, Your Brand Moves With It.&rdquo;
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto italic">
          Campaign routes and bus allocations are tailored to advertiser objectives
          and confirmed subject to network availability.
        </p>
      </div>

    </section>
  );
}
