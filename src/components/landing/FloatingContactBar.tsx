"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MessageCircle, ArrowRight } from "lucide-react";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear once scrolled down past the hero (e.g. 250px)
      const scrolled = window.scrollY > 250;
      
      // Optionally hide when user is already at the bottom near the contact form
      const getOnBoardEl = document.getElementById("get-on-board");
      if (getOnBoardEl) {
        const rect = getOnBoardEl.getBoundingClientRect();
        // If the contact section is already taking up the screen, tuck it away
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= 0) {
          setVisible(false);
          return;
        }
      }

      setVisible(scrolled);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-label="Quick contact toolbar"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out select-none ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-20 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {/* ─── Global Media Floating Frosted Capsule (Exact Image 2 Replica) ─── */}
      <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-2.5 rounded-full bg-[#0A0F1E]/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-white">
        
        {/* Left: "Get in touch" Label with Live Online Indicator */}
        <div className="hidden md:flex items-center gap-2 pr-2 border-r border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span
            className="text-xs sm:text-sm font-black text-white uppercase tracking-wider"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get in touch
          </span>
        </div>

        {/* ─── Action Pills ────────────────────────────────────────── */}
        <div className="flex items-center gap-2">
          
          {/* Pill 1: Enquire (Frosted Grey Pill) */}
          <a
            href="#get-on-board"
            className="group px-4 sm:px-5 py-2 rounded-full bg-white/15 hover:bg-[#FF004F] text-white text-xs font-bold transition-all duration-300 flex items-center gap-2 backdrop-blur-md border border-white/10 hover:border-[#FF004F]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Mail className="w-3.5 h-3.5 text-slate-300 group-hover:text-white transition-colors" />
            <span className="tracking-wide">Enquire</span>
          </a>

          {/* Pill 2: Call us (Solid Dark Pill) */}
          <a
            href="tel:+250796883398"
            className="px-4 sm:px-5 py-2 rounded-full bg-black hover:bg-white text-white hover:text-black text-xs font-black transition-all duration-300 flex items-center gap-2 border border-white/15 hover:border-white shadow-lg"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="tracking-wide">Call us</span>
          </a>

          {/* Pill 3: WhatsApp Support (Solid Dark Pill with Emerald Glow) */}
          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 sm:px-5 py-2 rounded-full bg-black hover:bg-emerald-500 text-white text-xs font-black transition-all duration-300 flex items-center gap-2 border border-white/15 hover:border-emerald-400 shadow-lg"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
            <span className="tracking-wide hidden sm:inline">WhatsApp</span>
            <span className="tracking-wide sm:hidden">Chat</span>
          </a>

        </div>

      </div>
    </aside>
  );
}
