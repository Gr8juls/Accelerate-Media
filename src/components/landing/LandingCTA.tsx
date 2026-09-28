"use client";

import React from "react";
import { ArrowRight, Download, MessageCircle } from "lucide-react";

export default function LandingCTA() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#080C17] via-[#0D1424] to-[#050810] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF004F]/12 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-[11px] font-black uppercase tracking-[0.22em]">
          <span className="w-2 h-2 rounded-full bg-[#FF004F] animate-pulse" />
          Start Advertising Today
        </span>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Ready to Put Your Brand{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF004F] to-[#FF3370]">
            In Front of Thousands?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Join brands across Rwanda that are growing their reach through Accelerate Media&apos;s
          in-bus digital advertising network. Request your consultation today.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#consultation-form"
            id="final-cta-consultation"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white font-black rounded-xl shadow-xl shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 transition-all text-sm uppercase tracking-wide"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="https://wa.me/250796883398"
            target="_blank"
            rel="noopener noreferrer"
            id="final-cta-whatsapp"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 hover:border-emerald-500/60 text-emerald-400 font-bold rounded-xl transition-all text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
