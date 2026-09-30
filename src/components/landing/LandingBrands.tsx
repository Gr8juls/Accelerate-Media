"use client";

import React from "react";
import Image from "next/image";

const INDUSTRIES = [
  {
    title: "Banks & Financial Services",
    tag: "Finance & FinTech",
    desc: "Target high-earning commuters, salaried workers, and SME owners with mobile banking apps, personal loans, and payment cards.",
    image: "/industry/banking.jpg",
  },
  {
    title: "Telecoms & Digital Services",
    tag: "Telco & Mobile",
    desc: "Drive daily subscriptions for 4G/5G data packages, mobile money services, smartphone promotions, and lifestyle apps.",
    image: "/industry/telecoms.jpg",
  },
  {
    title: "FMCG & Retail Brands",
    tag: "Consumer Goods",
    desc: "Spark immediate purchase intent for beverages, personal care essentials, and retail sales as passengers travel to shopping hubs.",
    image: "/industry/retail.jpg",
  },
  {
    title: "Government & Public Awareness",
    tag: "Civic & NGOs",
    desc: "Broadcast public health education, civic initiatives, road safety reminders, and community programs with massive civic reach.",
    image: "/industry/civic.jpg",
  },
];

export default function LandingBrands() {
  return (
    <section id="industries" className="py-20 md:py-28 bg-slate-50 text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span
            className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            INDUSTRIES & USE CASES
          </span>

          <h2
            className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            A platform for every industry.
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Tailored transit advertising formats designed for maximum engagement across Rwanda&apos;s leading commercial and public sectors.
          </p>

          <div className="w-12 h-1 bg-[#FF004F] rounded-full mx-auto mt-2" />
        </div>

        {/* 4 Vertical Visual Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.title}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={ind.image}
                  alt={ind.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                  {ind.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3
                    className="text-lg font-black text-slate-900 group-hover:text-[#FF004F] transition-colors mb-2.5"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {ind.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {ind.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#FF004F]">
                  <span>Optimized for transit</span>
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
