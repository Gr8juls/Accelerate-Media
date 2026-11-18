"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Calculator, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";

interface NavbarProps {
  onRequestProposal: (mode?: 'proposal' | 'planner' | 'consultation' | 'mediakit') => void;
}

const NAV_LINKS = [
  { name: "About", href: "/about" },
  {
    name: "Network",
    href: "/network-coverage",
    dropdown: [
      { name: "Route Coverage Map", href: "/network-coverage", desc: "11 Major Corridors & 500+ Buses" },
      { name: "Audience Insights", href: "/audience-insights", desc: "Commuter Demographics & Traffic Data" },
    ],
  },
  { name: "Solutions", href: "/solutions" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const Navbar = memo(function Navbar({ onRequestProposal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const passed = window.scrollY > 30;
          if (passed !== scrolledRef.current) {
            scrolledRef.current = passed;
            setIsScrolled(passed);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileOpen(false);
        setActiveDropdown(null);
      }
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
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-300 ${
        isScrolled
          ? "bg-[#050810]/96 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/80 py-2.5"
          : "bg-gradient-to-b from-[#050810]/95 via-[#050810]/60 to-transparent py-3.5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Official Brand Logo */}
        <BrandLogo size="md" showTagline={false} />

        {/* Desktop Navigation links — Financial Times / Bloomberg sleek authority */}
        <div className="hidden lg:flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-full px-3 py-1">
          {NAV_LINKS.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors duration-200 ${
                  pathname === link.href || pathname?.startsWith(link.href + "/")
                    ? "text-white bg-[#FF004F] shadow-md shadow-[#FF004F]/30"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>{link.name}</span>
                {link.dropdown && <ChevronDown className="w-3 h-3 opacity-70" />}
              </Link>

              {/* Enterprise Dropdown Menu */}
              {link.dropdown && activeDropdown === link.name && (
                <div className="absolute top-full left-0 mt-2 w-60 bg-[#0A0F1C]/98 border border-white/15 rounded-2xl shadow-2xl overflow-hidden p-2 z-50">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div className="text-xs font-bold text-white group-hover:text-[#FF004F] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                        {item.name}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/advertise"
            className="flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-white font-semibold transition-colors px-3 py-1.5 border border-white/10 rounded-lg hover:border-white/25 bg-white/5"
          >
            <Calculator className="w-3.5 h-3.5 text-[#FF004F]" />
            <span>ROI Calculator</span>
          </Link>
          
          <button
            onClick={() => onRequestProposal('proposal')}
            className="group px-4 py-2 bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] text-white text-[11px] font-black uppercase tracking-wider rounded-lg transition-[transform,box-shadow] shadow-md shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 flex items-center gap-1.5"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <span>Request Proposal</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors rounded-lg bg-white/5 border border-white/10"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      {isMobileOpen && (
        <div className="lg:hidden bg-[#050810]/98 backdrop-blur-md border-t border-white/10 px-4 py-5 space-y-2 max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <div key={link.name}>
              <Link
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  pathname === link.href ? "text-white bg-[#FF004F]" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {link.name}
              </Link>
              {link.dropdown && (
                <div className="pl-6 pt-1 space-y-1">
                  {link.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                    >
                      • {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <Link
              href="/advertise"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl"
            >
              <Calculator className="w-4 h-4 text-[#FF004F]" />
              <span>Launch ROI Calculator</span>
            </Link>
            <button
              onClick={() => { setIsMobileOpen(false); onRequestProposal('proposal'); }}
              className="w-full py-3 bg-[#FF004F] text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/30"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Request Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
});

export default Navbar;
