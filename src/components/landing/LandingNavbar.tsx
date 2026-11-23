"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";

/** Official WhatsApp brand icon (SVG path) */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#E60050" />
    <rect
      x="4.5"
      y="4.5"
      width="15"
      height="15"
      rx="4.2"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.8"
    />
    <circle
      cx="12"
      cy="12"
      r="3.5"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.8"
    />
    <circle cx="16.4" cy="7.6" r="1.05" fill="#ffffff" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#E60050"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const PinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
  </svg>
);

const NAV_LINKS = [
  { label: "Why In-Bus?",         href: "#why-in-bus"          },
  { label: "Our Network",         href: "#our-network"         },
  { label: "Campaign Visualiser", href: "#creative-visualizer" },
  { label: "Built for Brands",    href: "#built-for-brands"    },
  { label: "How It Works",        href: "#how-it-works"        },
  { label: "Our Clients",         href: "#who-we-work-with"    },
];

const LandingNavbar = memo(function LandingNavbar() {
  const [scrolled, setScrolled]             = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink]         = useState("");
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
    <header className="fixed top-0 left-0 right-0 z-50 w-full select-none transform-gpu will-change-transform">
      {/* ─── White Top Bar: Left Office Address & Right Social Icons ─── */}
      <div className="w-full bg-white text-black border-b border-slate-200/80 px-2 min-[360px]:px-3 sm:px-5 lg:px-6 xl:px-8 h-8 sm:h-11 flex items-center justify-between gap-1.5 sm:gap-4">
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          <PinIcon className="w-3 h-3 min-[360px]:w-3.5 min-[360px]:h-3.5 sm:w-[18px] sm:h-[18px] text-black shrink-0" />
          <span
            className="truncate text-[9px] min-[360px]:text-[10px] sm:text-[13px] font-bold text-[#E60050] tracking-tight"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda
          </span>
        </div>

        <div className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-4 shrink-0">
          <span className="h-3.5 sm:h-5 w-px bg-slate-300 shrink-0" />

          <a
            href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media,%20I%20would%20like%20to%20enquire%20about%20in-bus%20digital%20advertising%20in%20Kigali."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Accelerate Media on WhatsApp"
            title="WhatsApp"
            className="text-[#25D366] hover:opacity-85 transition-[transform,opacity] duration-200 hover:scale-110"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 sm:w-[21px] sm:h-[21px]" />
          </a>

          <a
            href="https://instagram.com/acceleratemedia.rw"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Accelerate Media on Instagram"
            title="Instagram"
            className="inline-flex items-center justify-center hover:opacity-90 transition-[transform,opacity] duration-200 hover:scale-110"
          >
            <InstagramIcon className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 sm:w-[20px] sm:h-[20px]" />
          </a>

          <a
            href="https://linkedin.com/company/accelerate-media-rwanda"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Accelerate Media on LinkedIn"
            title="LinkedIn"
            className="inline-flex items-center justify-center hover:opacity-90 transition-[transform,opacity] duration-200 hover:scale-110"
          >
            <LinkedInIcon className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 sm:w-[20px] sm:h-[20px]" />
          </a>
        </div>
      </div>

      {/* ─── Main Navigation Row (Overlays Hero Top Ceiling) ─── */}
      <div
        className={`w-full px-2.5 min-[460px]:px-4 sm:px-5 lg:px-6 xl:px-8 h-13 min-[460px]:h-14 sm:h-20 flex items-center justify-between gap-2 sm:gap-5 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-[#0A0A0A]/98 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "bg-gradient-to-b from-black/75 via-black/35 to-transparent"
        }`}
      >
        {/* ─── Far-Left: Clickable Official Accelerate Media Brand Logo + Vertical Divider ─── */}
        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <BrandLogo
            size="xs"
            href="/"
            onNavigateHome={() => {
              setActiveLink("");
              setMobileMenuOpen(false);
            }}
          />
          <span className="hidden lg:block h-8 w-px bg-white/40" />
        </div>

        {/* ─── Center: Nav Links ─── */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-9 shrink-0" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`text-[13.5px] xl:text-[15px] py-1 transition-colors duration-200 whitespace-nowrap [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] ${
                  isActive
                    ? "text-white font-semibold border-b-2 border-[#E60050]"
                    : "text-white/95 hover:text-white font-medium"
                }`}
                style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* ─── Top-Right: Get On Board → Rounded Rectangle CTA Button ─── */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#get-on-board"
            className="px-5 py-2.5 rounded-[10px] bg-[#E60050] hover:bg-[#cc0046] text-white text-sm font-bold flex items-center gap-2 transition-[transform,background-color,box-shadow] duration-200 shadow-[0_6px_20px_-2px_rgba(230,0,80,0.5)] hover:shadow-[0_10px_26px_-2px_rgba(230,0,80,0.7)] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Get On Board</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* ─── Mobile: CTA + Hamburger Toggle ─── */}
        <div className="flex lg:hidden items-center gap-1.5 min-[460px]:gap-2.5 shrink-0">
          <a
            href="#get-on-board"
            className="px-2.5 min-[375px]:px-3 min-[460px]:px-4 py-1.5 min-[460px]:py-2 rounded-lg min-[460px]:rounded-[10px] bg-[#E60050] hover:bg-[#cc0046] text-white text-[10.5px] min-[375px]:text-[11px] min-[460px]:text-xs font-bold flex items-center gap-1.5 shadow-[0_4px_14px_rgba(230,0,80,0.5)] whitespace-nowrap"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Get On Board</span>
            <ArrowRight className="w-3 h-3 min-[460px]:w-3.5 min-[460px]:h-3.5 shrink-0" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="h-8 w-8 min-[460px]:h-9 min-[460px]:w-9 p-1.5 text-white rounded-lg bg-black/50 hover:bg-black/70 border border-white/20 shadow-sm flex items-center justify-center cursor-pointer active:scale-95 transition-[transform,background-color] duration-200"
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ─── Mobile Dropdown Drawer ─── */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080B14]/98 px-4 pb-6 pt-4 space-y-2 shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto">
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
                  className={`text-sm font-bold px-4 py-3 min-h-[44px] flex items-center rounded-xl transition-colors ${
                    isActive
                      ? "text-[#E60050] bg-white/5"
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
            <a
              href="#get-on-board"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] rounded-[10px] bg-[#E60050] hover:bg-[#cc0046] text-white font-bold text-sm transition-[transform,background-color] shadow-lg shadow-[#E60050]/30 active:scale-95"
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
});

export default LandingNavbar;
