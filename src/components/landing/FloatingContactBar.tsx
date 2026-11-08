"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, Phone, MessageSquare } from "lucide-react";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);
  const isPastThresholdRef = useRef(false);
  const isAtContactRef = useRef(false);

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
      className={`fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out select-none max-w-[calc(100%-1rem)] sm:max-w-none will-change-transform ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4 px-2.5 sm:px-5 py-2 rounded-full bg-[#0c101c]/90 backdrop-blur-2xl border border-white/20 shadow-[0_16px_50px_rgba(0,0,0,0.85)] text-white flex-nowrap">
        {/* Left: "Get in touch" Label */}
        <div className="hidden min-[430px]:flex items-center gap-2 pl-2 pr-3 sm:pr-4 border-r border-white/10 shrink-0">
          <span
            className="text-xs sm:text-sm font-bold text-white tracking-wide whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get in touch
          </span>
        </div>

        {/* Action Pills */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-nowrap shrink-0">
          {/* Pill 1: Enquire */}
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

          {/* Pill 2: Call us */}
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

          {/* Pill 3: Customer support */}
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
            <span className="text-xs sm:text-sm whitespace-nowrap">Customer support</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
