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

  const handleEnquireClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("get-on-board");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Quick contact floating bar"
      className={`fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out select-none max-w-[calc(100%-1rem)] sm:max-w-none ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {/* ─── Global Media Floating Frosted Capsule (Exact Image 1 & Image 2 Replica) ─── */}
      <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4 px-2.5 sm:px-5 py-2 rounded-full bg-[#0c101c]/90 backdrop-blur-2xl border border-white/20 shadow-[0_16px_50px_rgba(0,0,0,0.85)] text-white flex-nowrap">

        {/* Left: "Get in touch" Label (Hidden on small mobile to prevent wrapping, exactly like Global Media reference) */}
        <div className="hidden min-[430px]:flex items-center gap-2 pl-2 pr-3 sm:pr-4 border-r border-white/10 shrink-0">
          <span
            className="text-xs sm:text-sm font-bold text-white tracking-wide whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get in touch
          </span>
        </div>

        {/* ─── Action Pills (Uniform Solid Black, Non-Wrapping, Responsive) ─── */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-nowrap shrink-0">

          {/* Pill 1: Enquire (Circle on Mobile, Pill with Text on Desktop) */}
          <a
            href="#get-on-board"
            onClick={handleEnquireClick}
            aria-label="Enquire about advertising"
            title="Enquire"
            className="group min-h-[44px] min-w-[44px] h-11 w-11 sm:w-auto px-0 sm:px-4 rounded-full bg-black hover:bg-[#FF004F] text-white text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center sm:justify-start gap-2 border border-white/20 hover:border-[#FF004F] shadow-md shrink-0 active:scale-95 whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Mail className="w-4 h-4 text-white shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Enquire</span>
          </a>

          {/* Pill 2: Call us (Circle on Mobile, Pill with Text on Desktop) */}
          <a
            href="tel:+250796883398"
            aria-label="Call Accelerate Media at +250 796 883 398"
            title="Call us"
            className="group min-h-[44px] min-w-[44px] h-11 w-11 sm:w-auto px-0 sm:px-4 rounded-full bg-black hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center sm:justify-start gap-2 border border-white/20 hover:border-white shadow-md shrink-0 active:scale-95 whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <Phone className="w-4 h-4 text-white group-hover:text-black transition-colors shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Call us</span>
          </a>

          {/* Pill 3: Customer support (Full text on both Mobile & Desktop, matching Global Media) */}
          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Customer support via WhatsApp"
            title="Customer support"
            className="group min-h-[44px] h-11 px-3.5 sm:px-4 rounded-full bg-black hover:bg-[#25D366] text-white text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 border border-white/20 hover:border-[#25D366] shadow-md shrink-0 active:scale-95 whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <MessageSquare className="w-4 h-4 text-white shrink-0" />
            <span className="whitespace-nowrap">Customer support</span>
          </a>

        </div>

      </div>
    </aside>
  );
}
