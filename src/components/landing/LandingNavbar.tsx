"use client";

import React, { useState, useEffect, useRef } from "react";
import BrandLogo from "@/components/BrandLogo";
import { Menu, X, ArrowRight, MapPin } from "lucide-react";

const NAV_LINKS = [
  { label: "Home",             href: "#"                 },
  { label: "Why In-Bus",       href: "#why-in-bus"       },
  { label: "Route Coverage",   href: "#route-coverage"   },
  { label: "Audience",         href: "#our-audience"     },
  { label: "How It Works",     href: "#how-it-works"     },
  { label: "Who We Work With", href: "#who-we-work-with" },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/acceleratemedia.rw",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/accelerate-media-rwanda",
    path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@acceleratemedia-rw",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-2.7A56.07 56.07 0 0 0 12 4a56.07 56.07 0 0 0-3.82.03 4.83 4.83 0 0 1-3.77 2.7A5.6 5.6 0 0 0 4 12a5.6 5.6 0 0 0 .41 5.27 4.83 4.83 0 0 1 3.77 2.7A56.07 56.07 0 0 0 12 20a56.07 56.07 0 0 0 3.82-.03 4.83 4.83 0 0 1 3.77-2.7A5.6 5.6 0 0 0 20 12a5.6 5.6 0 0 0-.41-5.31zM9.75 15.02V8.98L15.5 12z",
  },
];

export default function LandingNavbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink]     = useState("#");
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 10;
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full select-none transition-all duration-300 bg-[#0A0F1C]/95 backdrop-blur-md border-b border-white/10 ${
          scrolled ? "shadow-lg shadow-black/40" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* ─── Left: Brand Logo ─────────────────────────────────────── */}
          <div className="flex items-center transition-transform duration-300 hover:scale-105 shrink-0">
            <BrandLogo size="md" variant="horizontal" href="#" />
          </div>

          {/* ─── Center: Nav Links (desktop only) ────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`text-sm px-3 py-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-white border-b-2 border-[#FF004F]"
                      : "text-slate-300 hover:text-white"
                  }`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* ─── Right: Socials + CTA (desktop only) ─────────────────── */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0 pl-3 border-l border-white/15 ml-2">
            {/* Social icon buttons */}
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 hover:border-[#FF004F]/60 flex items-center justify-center transition-all duration-200 group"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 text-white group-hover:text-[#FF004F] transition-colors"
                  aria-hidden="true"
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}

            {/* Pink CTA pill */}
            <a
              href="#get-on-board"
              className="ml-2 px-5 py-2.5 rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white text-sm font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 active:scale-95"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Get On Board</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* ─── Mobile: Logo left + hamburger right ─────────────────── */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2.5 text-white rounded-full bg-white/10 border border-white/15 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* ─── Mobile Dropdown Drawer ───────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0A0F1C]/98 px-4 pb-6 pt-4 space-y-1">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeLink === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => {
                      setActiveLink(link.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-bold px-4 py-3 min-h-[44px] flex items-center rounded-2xl transition-all ${
                      isActive
                        ? "text-[#FF004F] bg-white/5"
                        : "text-slate-200 hover:text-white hover:bg-white/5"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="pt-4 flex flex-col gap-3">
              {/* Social icons row */}
              <div className="flex items-center gap-2 px-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center transition-all"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 text-slate-300"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>

              {/* Pink CTA */}
              <a
                href="#get-on-board"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] rounded-full bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#FF004F]/30"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Get On Board</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Office Location */}
              <div className="pt-2 px-2 flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                <span>Kigali Heights, 4th Floor, West Wing, Kimihurura</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
