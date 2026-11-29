import React, { memo } from "react";
import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";

export const KEY_ROUTE_LEGEND = [
  { id: "city-centre", label: "City Centre Route", color: "#FF0055" },
  { id: "northern", label: "Northern Route", color: "#FACC15" },
  { id: "eastern", label: "Eastern Route", color: "#F59E0B" },
  { id: "western", label: "Western Route", color: "#22C55E" },
  { id: "southern", label: "Southern Route", color: "#0EA5E9" },
  { id: "airport", label: "Airport Shuttle", color: "#FF0055", isDashed: true },
];

const KigaliRouteMap = memo(function KigaliRouteMap() {
  return (
    <div id="kigali-route-map" className="relative w-full">
      {/* Main Band 2 Grid: Left Title Rail + Exact Client Kigali Map & Dedicated KEY ROUTES Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
        {/* ─── Left Column: KIGALI NETWORK COVERAGE ─── */}
        <div className="lg:col-span-3 space-y-3 sm:space-y-4 z-10 text-left">
          <div className="space-y-0.5">
            <span
              className="block text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#FF0055]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              KIGALI
            </span>
            <h3
              className="text-2xl sm:text-3xl lg:text-[2.1rem] xl:text-[2.3rem] font-black uppercase leading-[1.04] tracking-tight text-white"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              NETWORK
              <br />
              COVERAGE
            </h3>
          </div>

          <div className="w-16 h-1.5 rounded-full bg-[#FF0055] shadow-[0_0_16px_rgba(255,0,85,0.65)]" />

          <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[280px]">
            Strategic coverage across all major routes, key districts and
            high-traffic areas.
          </p>
        </div>

        {/* ─── Right Column: Exact Client Map Artwork + Clean KEY ROUTES Legend ─── */}
        <div className="lg:col-span-9 flex flex-col">
          <div className="sm:grid sm:grid-cols-[minmax(0,1fr)_184px] md:grid-cols-[minmax(0,1fr)_206px] xl:grid-cols-[minmax(0,1fr)_218px] sm:items-start sm:gap-3 lg:gap-4">
            {/* Exact Client Map Artwork (1392x912 aspect ~ 1.526:1) */}
            <div className="relative w-full aspect-[1392/912] max-w-[920px] mx-auto select-none overflow-hidden rounded-xl">
              <Image
                src="/images/routes/kigali-exact-map.webp"
                alt="Kigali Network Coverage Map showing City Centre, Northern, Eastern, Western, Southern, and Airport Shuttle routes"
                fill
                loading="lazy"
                decoding="async"
                quality={88}
                sizes="(max-width: 640px) 96vw, (max-width: 1024px) 78vw, 900px"
                className="object-contain object-center"
              />
            </div>

            {/* Dedicated Top-Right KEY ROUTES Legend + North Compass on sm+ screens */}
            <div className="hidden sm:flex flex-col items-end gap-4 pt-1">
              <div className="w-full rounded-xl bg-[#0B090E]/96 border border-white/25 px-3 md:px-3.5 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
                <div
                  className="text-[11px] font-black uppercase tracking-[0.18em] text-white text-center pb-2 mb-2 border-b border-white/15"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  KEY ROUTES
                </div>
                <ul className="space-y-1.5">
                  {KEY_ROUTE_LEGEND.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-2 md:gap-2.5 px-1.5 py-0.5"
                    >
                      {item.isDashed ? (
                        <span className="inline-flex items-center w-6 md:w-7 shrink-0 gap-0.5">
                          <span className="h-[2.5px] w-2 md:w-2.5 rounded-full bg-[#FF0055]" />
                          <span className="h-[2.5px] w-1 md:w-1.5 rounded-full bg-white" />
                          <span className="h-[2.5px] w-1.5 md:w-2 rounded-full bg-[#FF0055]" />
                        </span>
                      ) : (
                        <span
                          className="h-[3px] w-6 md:w-7 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                      )}
                      <span className="text-[11px] md:text-[11.5px] font-medium text-slate-100 whitespace-nowrap">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* North Compass Arrow cleanly aligned beneath KEY ROUTES */}
              <div
                className="flex flex-col items-center gap-0.5 pr-4 select-none pointer-events-none"
                aria-hidden="true"
              >
                <span
                  className="text-xs font-extrabold text-white/85 tracking-widest"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  N
                </span>
                <Navigation className="w-3.5 h-3.5 text-white fill-white -rotate-45" />
              </div>
            </div>
          </div>

          {/* ─── Mobile KEY ROUTES Legend (< 640px) ─── */}
          <div className="sm:hidden mt-3">
            <div className="rounded-xl bg-[#0D0A10]/90 border border-white/15 p-3">
              <div
                className="text-[11px] font-black uppercase tracking-[0.16em] text-white mb-2"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                KEY ROUTES
              </div>
              <div className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-1.5">
                {KEY_ROUTE_LEGEND.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 px-2 py-2 rounded-lg text-left border bg-white/[0.03] border-white/10 text-slate-200"
                  >
                    {item.isDashed ? (
                      <span className="inline-flex items-center w-5 shrink-0 gap-0.5">
                        <span className="h-[2.5px] w-2 bg-[#FF0055]" />
                        <span className="h-[2.5px] w-1 bg-white" />
                        <span className="h-[2.5px] w-1.5 bg-[#FF0055]" />
                      </span>
                    ) : (
                      <span
                        className="h-[3px] w-5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                    )}
                    <span className="text-[11px] font-semibold truncate">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Booking Availability Notice ─── */}
          <div className="mt-4 sm:mt-5 flex items-center justify-center gap-2 text-center px-2">
            <MapPin className="w-4 h-4 text-[#FF0055] shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] italic text-slate-300">
              Routes are subject to availability and confirmed at the campaign
              booking stage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default KigaliRouteMap;
