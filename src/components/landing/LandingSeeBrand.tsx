"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27d%20like%20to%20discuss%20an%20advertising%20campaign%20for%20my%20brand.`;

export default function LandingSeeBrand() {
  return (
    <section id="see-your-brand" className="py-24 md:py-32 bg-[#080C16] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Red glow centered */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none">
        <div className="w-[700px] h-[400px] bg-[#FF004F]/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Bus screen mockup */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
              {/* Bus interior image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/bus-interior-screen.jpg"
                alt="Your brand on our in-bus digital screen"
                className="w-full aspect-video object-cover"
              />

              {/* Overlay: Your Brand Here */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <div className="text-center space-y-3">
                  <div className="w-16 h-0.5 bg-[#FF004F] mx-auto" />
                  <div
                    className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Your Brand
                  </div>
                  <div
                    className="text-3xl sm:text-4xl font-black text-[#FF004F] uppercase tracking-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Goes Here.
                  </div>
                  <div className="w-16 h-0.5 bg-[#FF004F] mx-auto" />
                </div>
              </div>

              {/* Screen frame indicators */}
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#FF004F] text-white text-[9px] font-black uppercase tracking-wider">
                Live Slot
              </div>
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded bg-black/60 border border-white/20 text-white text-[9px] font-mono">
                HD 1080p
              </div>
            </div>

            {/* Caption below */}
            <p className="text-xs text-slate-500 text-center mt-4">
              What passengers see — front-of-bus screen, eye-level placement
            </p>
          </div>

          {/* Right: Copy */}
          <div className="flex flex-col items-start space-y-8">
            <div className="space-y-5">
              <span
                className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                See Your Brand Here
              </span>
              <h2
                className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-[0.92]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                In front of<br />
                <span className="text-[#FF004F]">every commuter.</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-lg">
                Your 15 or 30 second video ad plays on the front screen of every bus 
                in our fleet — on a loop, for the entire journey. No skip. No scroll. 
                No competition.
              </p>
            </div>

            {/* Specs */}
            <div className="flex flex-col gap-3 w-full max-w-sm">
              {[
                { label: "Screen format",     value: "Full HD 1080p 16:9" },
                { label: "Placement",         value: "Front-of-bus, eye-level" },
                { label: "Loop frequency",    value: "Every 6–8 minutes" },
                { label: "Audio",             value: "Stereo sound (optional)" },
              ].map((spec) => (
                <div key={spec.label} className="flex items-center justify-between text-sm border-b border-white/[0.06] pb-3">
                  <span className="text-slate-400">{spec.label}</span>
                  <span className="text-white font-semibold">{spec.value}</span>
                </div>
              ))}
            </div>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#FF004F] hover:bg-[#e60046] text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Book a Screen Slot</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
