"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MessageSquare } from "lucide-react";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear as soon as top navbar disappears (> 100px)
      const scrolled = window.scrollY > 100;

      // Hide when user arrives at the contact form (#get-on-board)
      const getOnBoardEl = document.getElementById("get-on-board");
      if (getOnBoardEl) {
        const rect = getOnBoardEl.getBoundingClientRect();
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
      aria-label="Quick contact floating bar"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out select-none ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {/* ─── Global Media Floating Frosted Capsule (Exact Image 2 Replica) ─── */}
      <div className="flex items-center gap-3 sm:gap-6 px-3 sm:px-6 py-2 rounded-full bg-[#181920]/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-white">

        {/* Left: "Get in touch" Label */}
        <div className="flex items-center gap-2 pl-1 pr-1 sm:pr-3 sm:border-r border-white/10">
          <span
            className="text-xs sm:text-sm font-bold text-white tracking-wide"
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
            className="group px-3.5 sm:px-4 py-2 rounded-full bg-white/15 hover:bg-[#FF004F] text-white text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 backdrop-blur-md border border-white/10 hover:border-[#FF004F]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Mail className="w-3.5 h-3.5 text-slate-300 group-hover:text-white" />
            <span>Enquire</span>
          </a>

          {/* Pill 2: Call us (Solid Dark Pill) */}
          <a
            href="tel:+250796883398"
            className="px-3.5 sm:px-4 py-2 rounded-full bg-black hover:bg-white text-white hover:text-black text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 border border-white/15 hover:border-white shadow-lg"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call us</span>
          </a>

          {/* Pill 3: Customer support / WhatsApp (Solid Dark Pill) */}
          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 sm:px-4 py-2 rounded-full bg-black hover:bg-emerald-600 text-white text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 border border-white/15 hover:border-emerald-500 shadow-lg"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
            <span className="hidden sm:inline">Customer support</span>
            <span className="sm:hidden">Chat</span>
          </a>

        </div>

      </div>
    </aside>
  );
}
