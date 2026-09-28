"use client";

import React, { useState, useEffect } from "react";
import BrandLogo from "@/components/BrandLogo";
import { MessageCircle, Menu, X, ArrowRight, Download } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Audience", href: "#audience" },
  { label: "Routes", href: "#routes" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#consultation-form" },
];

interface LandingNavbarProps {
  onToggleFullSite?: () => void;
}

export default function LandingNavbar({ onToggleFullSite }: LandingNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 w-full select-none">
      {/* Main Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#050810]/95 backdrop-blur-xl border-b border-white/10 py-2.5 sm:py-3 shadow-2xl shadow-black/70"
            : "bg-[#050810]/85 backdrop-blur-md border-b border-white/8 py-3 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Authority Badge */}
            <div className="flex items-center gap-3">
              <BrandLogo size="md" variant="horizontal" />
              <div className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-widest uppercase bg-[#FF004F]/10 text-[#FF004F] border border-[#FF004F]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] animate-pulse" />
                <span>In-Bus Network</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs font-bold text-slate-300 hover:text-white transition-colors uppercase tracking-wider relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#FF004F] hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/250796883398"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 transition-all shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="#consultation-form"
                id="navbar-cta"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-[#FF004F] to-[#E60046] hover:from-[#E60046] hover:to-[#CC003E] shadow-lg shadow-[#FF004F]/25 hover:shadow-xl hover:shadow-[#FF004F]/40 transition-all uppercase tracking-wider"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="https://wa.me/250796883398"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center transition-colors"
                aria-label="Direct WhatsApp Support"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-9 h-9 rounded-lg text-slate-200 hover:text-white bg-[#141A2A] border border-[#232F46] flex items-center justify-center transition-colors"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 p-4 rounded-2xl bg-[#090D18] border border-[#1E273D] shadow-2xl space-y-1 animate-fadeIn">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMobile}
                  className="block text-sm font-bold text-slate-200 hover:text-white hover:bg-white/5 py-2.5 px-3 rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/8 flex flex-col gap-2">
                <a
                  href="#consultation-form"
                  onClick={closeMobile}
                  className="w-full text-center py-3 rounded-xl text-xs font-black text-white bg-[#FF004F] hover:bg-[#E60046] transition-colors uppercase tracking-wide shadow-md shadow-[#FF004F]/30"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Request a Consultation
                </a>
                <a
                  href="#consultation-form"
                  onClick={closeMobile}
                  className="w-full text-center py-3 rounded-xl text-xs font-bold text-slate-300 bg-white/5 border border-white/10 hover:border-[#FF004F]/30 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF004F]" />
                  Download Media Kit
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
