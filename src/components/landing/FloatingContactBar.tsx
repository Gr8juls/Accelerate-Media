"use client";

import React, { useState, useEffect, useRef, memo, useCallback } from "react";
import { Mail, Phone, ArrowRight } from "lucide-react";

/** Official WhatsApp brand icon */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const FloatingContactBar = memo(function FloatingContactBar() {
  const [visible, setVisible] = useState(false);
  const isPastThresholdRef = useRef(false);
  const isAtContactRef    = useRef(false);
  const isAtFooterRef     = useRef(false);

  useEffect(() => {
    const updateVisibility = () => {
      const shouldBeVisible =
        isPastThresholdRef.current && !isAtContactRef.current && !isAtFooterRef.current;
      setVisible((prev) => (prev !== shouldBeVisible ? shouldBeVisible : prev));
    };

    // 1. Observe contact & footer sections with IntersectionObserver (zero layout thrashing)
    const contactEl = document.getElementById("get-on-board");
    const footerEl = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;

    if ((contactEl || footerEl) && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === contactEl) {
              isAtContactRef.current = entry.isIntersecting;
            } else if (entry.target === footerEl) {
              isAtFooterRef.current = entry.isIntersecting;
            }
          }
          updateVisibility();
        },
        { rootMargin: "0px 0px -15% 0px" }
      );
      if (contactEl) observer.observe(contactEl);
      if (footerEl) observer.observe(footerEl);
    }

    // 2. Throttled scroll listener using requestAnimationFrame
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
    isPastThresholdRef.current = window.scrollY > 100;
    updateVisibility();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("get-on-board");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <aside
      aria-label="Quick contact floating bar"
      className={`fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 transition-[transform,opacity] duration-300 ease-out select-none max-w-[calc(100vw-1rem)] sm:max-w-none will-change-transform ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-0 px-1.5 sm:px-2.5 py-1.5 sm:py-2 rounded-full bg-[#0A0E1B]/95 backdrop-blur-sm border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] text-white flex-nowrap">

        {/* ─── Left: WhatsApp icon + "Get in Touch" label (hidden below sm to avoid duplicate icon next to middle WA button) ──────────── */}
        <a
          href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          className="hidden sm:flex items-center gap-2 pl-3 pr-4 border-r border-white/15 shrink-0 hover:opacity-95 transition-opacity duration-200 group cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0 group-hover:scale-110 transition-transform duration-200" />
          <span
            className="text-sm font-bold text-white whitespace-nowrap group-hover:text-[#25D366] transition-colors duration-200"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get in Touch
          </span>
        </a>

        {/* ─── Middle: three circular icon buttons ──────────────────── */}
        <div className="flex items-center gap-1 sm:gap-1.5 px-1 sm:px-2 shrink-0">
          {/* Mail → scroll to contact form */}
          <a
            href="#get-on-board"
            onClick={handleSmoothScroll}
            aria-label="Email us"
            title="Email us"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.04] border border-white/15 hover:border-[#FF004F] hover:bg-[#FF004F]/15 flex items-center justify-center transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 group shadow-sm"
          >
            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-[#FF004F] transition-colors" aria-hidden="true" />
          </a>

          {/* Phone */}
          <a
            href="tel:+250796883398"
            aria-label="Call Accelerate Media at +250 796 883 398"
            title="Call us"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.04] border border-white/15 hover:border-[#FF004F] hover:bg-[#FF004F]/15 flex items-center justify-center transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 group shadow-sm"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-[#FF004F] transition-colors" aria-hidden="true" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.04] border border-white/15 hover:border-[#25D366] hover:bg-[#25D366]/15 flex items-center justify-center transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 group shadow-sm"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-[#25D366] transition-colors" />
          </a>
        </div>

        {/* ─── Right: pink "Plan Your Campaign →" pill ──────────────── */}
        <a
          href="#get-on-board"
          onClick={handleSmoothScroll}
          aria-label="Plan your campaign"
          className="ml-1 sm:ml-3 px-2.5 min-[380px]:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF004F] hover:bg-[#D10030] border border-white/15 text-white text-[11px] min-[380px]:text-xs sm:text-sm font-black flex items-center gap-1 min-[380px]:gap-1.5 sm:gap-2 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-[0_6px_18px_-3px_rgba(255,0,79,0.45)] hover:shadow-[0_10px_24px_-3px_rgba(255,0,79,0.65)] whitespace-nowrap active:scale-95"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          <span className="hidden min-[380px]:inline">Plan Your Campaign</span>
          <span className="min-[380px]:hidden">Plan Campaign</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
        </a>

      </div>
    </aside>
  );
});

export default FloatingContactBar;
