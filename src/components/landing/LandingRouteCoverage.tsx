import KigaliRouteMap from "./KigaliRouteMap";
import {
  Globe,
  Target,
  Layers,
  Bus,
  CalendarDays,
} from "lucide-react";

const STRATEGIC_COVERAGE_POINTS = [
  {
    icon: Globe,
    title: "City-Wide Exposure",
    desc: "Build brand visibility across Kigali's busy transport corridors.",
    tag: "Mass Visibility",
  },
  {
    icon: Target,
    title: "Targeted Reach",
    desc: "Focus campaigns on key commercial, residential and high-traffic areas.",
    tag: "High-Intent",
  },
  {
    icon: Layers,
    title: "Multiple Touchpoints",
    desc: "Reinforce brand messaging as commuters travel across the city.",
    tag: "Daily Frequency",
  },
  {
    icon: Bus,
    title: "Flexible Network Coverage",
    desc: "Scale campaigns across 10, 25, 50 or more buses.",
    tag: "Scalable Fleet",
  },
  {
    icon: CalendarDays,
    title: "Strategic Campaign Planning",
    desc: "Select suitable routes and deployment periods to maximise advertising opportunities.",
    tag: "Precision Timing",
  },
];

export default function LandingRouteCoverage() {
  return (
    <section id="route-coverage" className="py-24 md:py-36 bg-[#080D1D] relative overflow-hidden">
      
      {/* Background Ambient Glows (Radial gradient, 0 blur) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.10)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,79,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">

        {/* ─── Route Coverage Header & Tangible Transit Network Map ─── */}
        <div className="space-y-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0F1D] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse" />
              <span>Transit Route Network</span>
            </div>

            <div className="space-y-2">
              <h2
                className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[0.98]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Key Routes.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] via-[#FF3370] to-[#FF80A5]">
                  Greater Reach.
                </span>
              </h2>
              <div className="w-20 h-1.5 bg-[#FF004F] rounded-full mx-auto mt-2" />
            </div>

            <div
              className="text-lg sm:text-xl font-bold text-slate-200 italic"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              &ldquo;Connecting Brands Across Every Major Kigali Corridor.&rdquo;
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              Explore real-time route corridors connecting Kigali&apos;s 9 key transit hubs radiating from central Kigali:
              Nyabugogo, Nyarugenge CBD, Kimironko, Kacyiru, Kimihurura, Kanombe Airport, Kicukiro, Gisozi, and Gacuriro.
            </p>
          </div>

          {/* Interactive Map Component */}
          <KigaliRouteMap />
        </div>

        {/* ─── Part C: Strategic Route Coverage 5 Cards (Exact Client Copy) ─── */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <span
              className="text-[#FF004F] text-xs font-black uppercase tracking-[0.25em]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Flighting Capabilities
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Strategic Route Coverage
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATEGIC_COVERAGE_POINTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group p-8 rounded-[2rem] bg-[#0A0F1E] border border-white/10 hover:border-[#FF004F]/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(255,0,79,0.12)] space-y-5 flex flex-col justify-between ${
                    idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-13 h-13 rounded-2xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF004F] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>

                    <h4
                      className="text-lg font-black text-white uppercase group-hover:text-[#FF004F] transition-colors"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {item.title}
                    </h4>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-white transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#FF004F]" />
                    <span>Certified Kigali Route Inventory</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Part D: Punchline & Disclaimer (Exact Client Copy) ─── */}
        <div className="space-y-4 pt-4 text-center">
          <div
            className="text-2xl sm:text-4xl font-black text-white italic tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            &ldquo;Where Kigali Moves, Your Brand Moves With It.&rdquo;
          </div>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto italic">
            Campaign routes and bus allocations are tailored to advertiser objectives
            and confirmed subject to network availability.
          </p>
        </div>

      </div>
    </section>
  );
}
