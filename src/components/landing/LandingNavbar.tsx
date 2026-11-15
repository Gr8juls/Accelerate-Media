"use client";

import React, { useState, useEffect, useRef } from "react";
import BrandLogo from "@/components/BrandLogo";
import { Menu, X, ArrowRight, MapPin } from "lucide-react";

/** Official WhatsApp brand icon (SVG path) */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const NAV_LINKS = [
  { label: "Home",         href: "#"                 },
  { label: "Why In-Bus",   href: "#why-in-bus"       },
  { label: "Visualizer",   href: "#creative-visualizer" },
  { label: "Our Network",  href: "#our-network"      },
  { label: "How It Works", href: "#how-it-works"     },
];

const ALL_NAV_LINKS = [
  { label: "Home",         href: "#"                 },
  { label: "Why In-Bus",   href: "#why-in-bus"       },
  { label: "Visualizer",   href: "#creative-visualizer" },
  { label: "Our Network",  href: "#our-network"      },
  { label: "How It Works", href: "#how-it-works"     },
  { label: "Campaigns",    href: "#campaign-examples" },
  { label: "About",        href: "#who-we-work-with" },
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
        className={`fixed top-0 left-0 right-0 z-50 w-full select-none transition-all duration-300 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/10 ${
          scrolled
            ? "bg-[#0A0A0A]/95 border-white/15 shadow-[0_10px_35px_-10px_rgba(0,0,0,0.9),inset_0_-1px_0_0_rgba(255,255,255,0.05)]"
            : "shadow-sm shadow-black/40"
        }`}
      >
        {/* ─── Top-Right Office Address & Social Icons Strip ─── */}
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-1.5 bg-white/[0.02] border-b border-white/[0.07] flex items-center justify-end gap-3 sm:gap-4 text-[11px] sm:text-xs text-slate-300">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#FF0055] shrink-0" />
            <span className="truncate">
              <strong className="text-white font-semibold hidden sm:inline">Office: </strong>
              P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda
            </span>
          </div>

          <span className="h-3.5 w-px bg-white/15 shrink-0" />

          <div className="flex items-center gap-2 shrink-0">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Accelerate Media on ${social.label}`}
                title={social.label}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/[0.06] hover:bg-[#FF0055] border border-white/15 hover:border-[#FF0055] text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Full-width header container strictly anchoring logo to top-left and CTA to top-right */}
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 h-16 sm:h-20 flex items-center justify-between gap-4">

          {/* ─── Top-Left Anchor: Brand Logo ─── */}
          <div className="flex items-center transition-all duration-200 ease-in-out hover:scale-[1.02] shrink-0">
            <BrandLogo size="md" variant="horizontal" href="#" />
          </div>

          {/* ─── Center: Nav Links (desktop clean horizontal flow) ─────── */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-10 shrink-0" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`text-sm py-1.5 px-1 transition-all duration-200 ease-in-out whitespace-nowrap hover:-translate-y-0.5 ${
                    isActive
                      ? "text-white border-b-2 border-[#FF0055] font-bold drop-shadow-[0_0_12px_rgba(255,0,85,0.4)]"
                      : "text-slate-300 hover:text-white font-medium"
                  }`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* ─── Top-Right: GET ON BOARD → Pill CTA Button ────────────── */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="#get-on-board"
              className="px-6 py-2.5 rounded-full bg-[#FF0055] hover:bg-[#D10030] border border-white/15 text-white text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 transition-all duration-200 ease-in-out shadow-[0_6px_20px_-3px_rgba(255,0,85,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_10px_28px_-4px_rgba(255,0,85,0.65),inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 whitespace-nowrap shrink-0"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>GET ON BOARD</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* ─── Mobile: Hamburger Toggle ────────────────────────────── */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2.5 text-white rounded-full bg-white/10 hover:bg-white/15 border border-white/15 shadow-sm flex items-center justify-center cursor-pointer active:scale-95 transition-all duration-200 ease-in-out"
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* ─── Mobile Dropdown Drawer ───────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#080B14]/98 backdrop-blur-xl px-4 pb-6 pt-4 space-y-2 shadow-2xl">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {ALL_NAV_LINKS.map((link) => {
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
                        ? "text-[#FF0055] bg-white/5"
                        : "text-slate-200 hover:text-white hover:bg-white/5"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 flex flex-col gap-3">
              {/* Primary Mobile CTA: Get On Board */}
              <a
                href="#get-on-board"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#FF0055]/30 active:scale-95"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Get On Board</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* WhatsApp Quick Reach Out – mobile */}
              <a
                href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Chat with us on WhatsApp"
                className="flex items-center justify-center gap-2 py-3 min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Instant Enquiry</span>
              </a>

              {/* Office Location */}
              <div className="pt-2 px-2 flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-[#FF0055] shrink-0 mt-0.5" />
                <span>P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
