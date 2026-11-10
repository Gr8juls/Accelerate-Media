"use client";

import React, { useState, useEffect, useRef } from "react";
import { Headphones, Mail, Phone, MessageSquare, ArrowRight } from "lucide-react";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);
  const isPastThresholdRef = useRef(false);
  const isAtContactRef    = useRef(false);

  useEffect(() => {
    const updateVisibility = () => {
      const shouldBeVisible = isPastThresholdRef.current && !isAtContactRef.current;
      setVisible((prev) => (prev !== shouldBeVisible ? shouldBeVisible : prev));
    };

    // 1. Observe contact section with IntersectionObserver (zero layout thrashing)
    const target = document.getElementById("get-on-board");
    let observer: IntersectionObserver | null = null;

    if (target && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isAtContactRef.current = entry.isIntersecting;
          updateVisibility();
        },
        { rootMargin: "0px 0px -30% 0px" }
      );
      observer.observe(target);
    }

    // 2. Throttled scroll listener using requestAnimationFrame for top threshold check
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const passed = window.scrollY > 100;
          if (passed !== isPastThresholdRef.current) {
            isPastThresholdRef.current = passed;
            updateVisibility();
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial evaluation
    isPastThresholdRef.current = window.scrollY > 100;
    updateVisibility();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("get-on-board");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Quick contact floating bar"
      className={`fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out select-none max-w-[calc(100%-1rem)] sm:max-w-none will-change-transform ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-0 px-2 py-1.5 sm:py-2 rounded-full bg-[#0c101c]/95 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.85)] text-white flex-nowrap">

        {/* ─── Left: headphone icon + "Get in Touch" label ──────────── */}
        <div className="flex items-center gap-2 pl-2 sm:pl-3 pr-2.5 sm:pr-4 border-r border-white/15 shrink-0">
          <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF004F] shrink-0 animate-pulse" aria-hidden="true" />
          <span
            className="hidden sm:inline text-sm font-bold text-white whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get in Touch
          </span>
        </div>

        {/* ─── Middle: three circular icon buttons ──────────────────── */}
        <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 shrink-0">
          {/* Mail → scroll to contact form */}
          <a
            href="#get-on-board"
            onClick={handleSmoothScroll}
            aria-label="Email us"
            title="Email us"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 border border-white/20 hover:border-[#FF004F] hover:bg-[#FF004F]/10 flex items-center justify-center transition-all duration-200 active:scale-95 group"
          >
            <Mail className="w-4 h-4 text-white group-hover:text-[#FF004F] transition-colors" aria-hidden="true" />
          </a>

          {/* Phone */}
          <a
            href="tel:+250796883398"
            aria-label="Call Accelerate Media at +250 796 883 398"
            title="Call us"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 border border-white/20 hover:border-[#FF004F] hover:bg-[#FF004F]/10 flex items-center justify-center transition-all duration-200 active:scale-95 group"
          >
            <Phone className="w-4 h-4 text-white group-hover:text-[#FF004F] transition-colors" aria-hidden="true" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 border border-white/20 hover:border-[#FF004F] hover:bg-[#FF004F]/10 flex items-center justify-center transition-all duration-200 active:scale-95 group"
          >
            <MessageSquare className="w-4 h-4 text-white group-hover:text-[#FF004F] transition-colors" aria-hidden="true" />
          </a>
        </div>

        {/* ─── Right: pink "Plan Your Campaign →" pill ──────────────── */}
        <a
          href="#get-on-board"
          onClick={handleSmoothScroll}
          aria-label="Plan your campaign"
          className="ml-1.5 sm:ml-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white text-xs sm:text-sm font-black flex items-center gap-1.5 sm:gap-2 transition-all shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 whitespace-nowrap active:scale-95"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          <span>Plan Your Campaign</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
        </a>

      </div>
    </aside>
  );
}
