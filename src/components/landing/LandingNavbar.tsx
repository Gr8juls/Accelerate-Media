"use client";

import React, { useState, useEffect, useRef } from "react";
import BrandLogo from "@/components/BrandLogo";
import { Menu, X, ArrowRight, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { label: "Why In-Bus",        href: "#why-in-bus"        },
  { label: "Route Coverage",    href: "#route-coverage"    },
  { label: "Audience",          href: "#our-audience"      },
  { label: "How It Works",      href: "#how-it-works"      },
  { label: "Who We Work With",  href: "#who-we-work-with"  },
];

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 100;
          if (isScrolled !== scrolledRef.current) {
            scrolledRef.current = isScrolled;
            setScrolled(isScrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-8 pt-4 sm:pt-6 select-none transition-all duration-500 ease-out ${
        scrolled && !mobileMenuOpen
          ? "-translate-y-32 opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">

        {/* ─── Top-Left Brand Logo (Global Media Style) ───────────────── */}
        <div className="flex items-center transition-transform duration-300 hover:scale-105">
          <BrandLogo size="md" variant="horizontal" href="#why-in-bus" />
        </div>

        {/* ─── Floating Frosted Capsule (Global Media Layout) ────── */}
        <nav
          className={`hidden lg:flex items-center gap-1 px-2 py-2 rounded-full border transition-all duration-300 shadow-2xl ${
            scrolled
              ? "bg-[#0A0F1C]/90 backdrop-blur-2xl border-white/20 shadow-black/80"
              : "bg-white/[0.08] backdrop-blur-xl border-white/15 hover:border-white/25"
          }`}
        >
          <div className="flex items-center gap-0.5 px-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-[11px] font-bold text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 whitespace-nowrap"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Solid Pill CTA inside the capsule (Global Media Style) */}
          <a
            href="#get-on-board"
            className="group px-5 py-2.5 min-h-[44px] rounded-full text-[11px] font-black text-black bg-white hover:bg-[#FF004F] hover:text-white shadow-lg hover:shadow-[#FF004F]/40 transition-all duration-300 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Get On Board</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </nav>

        {/* sm/md compact nav (shows just CTA + hamburger) */}
        <div className="hidden sm:flex lg:hidden items-center gap-2">
          <a
            href="#get-on-board"
            className="px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-[11px] font-black text-black bg-white hover:bg-[#FF004F] hover:text-white uppercase tracking-wider transition-colors whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get On Board
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-h-[44px] min-w-[44px] p-2.5 text-white rounded-full bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* ─── Mobile Menu Trigger ────────────────────────────────────── */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <a
            href="#get-on-board"
            className="hidden min-[360px]:inline-flex px-3.5 py-2 rounded-full text-[11px] font-black text-black bg-white hover:bg-[#FF004F] hover:text-white uppercase tracking-wider transition-colors min-h-[44px] items-center"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get On Board
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-h-[44px] min-w-[44px] p-2.5 text-white rounded-full bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* ─── Mobile Dropdown Drawer ─────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-3 max-w-sm mx-auto bg-[#0A0F1C]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl pointer-events-auto">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold text-slate-200 hover:text-[#FF004F] px-4 py-3 min-h-[44px] flex items-center rounded-2xl hover:bg-white/5 transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href="https://wa.me/250796883398"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-xs uppercase"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#get-on-board"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] rounded-full bg-white text-black hover:bg-[#FF004F] hover:text-white font-black text-xs uppercase tracking-wider transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Get On Board</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
