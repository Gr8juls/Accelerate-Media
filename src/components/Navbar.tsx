"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  onRequestProposal: (mode?: 'proposal' | 'planner' | 'consultation' | 'mediakit') => void;
}

const NAV_LINKS = [
  { name: "About", href: "/about" },
  {
    name: "Network",
    href: "/network-coverage",
    dropdown: [
      { name: "Route Coverage Map", href: "/network-coverage" },
      { name: "Audience Insights", href: "/audience-insights" },
    ],
  },
  { name: "Solutions", href: "/solutions" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ onRequestProposal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050810]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {/* Circular "a" icon — brand mark */}
          <div className="w-8 h-8 rounded-full bg-[#FF004F] flex items-center justify-center shadow-lg shadow-[#FF004F]/40">
            <span className="text-white font-black text-base leading-none font-heading" style={{ fontFamily: "Montserrat, sans-serif" }}>a</span>
          </div>
          <div className="leading-none">
            <span className="text-white font-bold text-sm tracking-wide" style={{ fontFamily: "Montserrat, sans-serif" }}>Accelerate</span>
            <span className="block text-[#FF004F] font-extrabold text-[10px] tracking-[0.25em] uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>Media</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                  pathname === link.href || pathname?.startsWith(link.href + "/")
                    ? "text-[#FF004F]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.name}
                {link.dropdown && <ChevronDown className="w-3 h-3 opacity-60" />}
              </Link>

              {/* Dropdown */}
              {link.dropdown && activeDropdown === link.name && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-[#0A0F1C]/98 border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-3 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href="/advertise"
            className="text-[13px] text-slate-300 hover:text-white font-medium transition-colors px-3 py-2"
          >
            ROI Calculator
          </Link>
          <button
            onClick={() => onRequestProposal('proposal')}
            className="px-5 py-2.5 bg-[#FF004F] hover:bg-[#E60046] text-white text-[13px] font-bold rounded-lg transition-all shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Request Proposal
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-[#050810]/98 backdrop-blur-xl border-t border-white/5 px-4 py-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href ? "text-[#FF004F] bg-[#FF004F]/10" : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/5">
            <button
              onClick={() => { setIsMobileOpen(false); onRequestProposal('proposal'); }}
              className="w-full py-3.5 bg-[#FF004F] text-white text-sm font-bold rounded-xl shadow-lg"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Request Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
