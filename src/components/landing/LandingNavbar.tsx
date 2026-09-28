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

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050810]/95 backdrop-blur-xl border-b border-white/8 py-3 shadow-xl shadow-black/50"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-widest uppercase bg-[#FF004F]/10 text-[#FF004F] border border-[#FF004F]/30">
              In-Bus Advertising
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="https://wa.me/250796883398"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#consultation-form"
              id="navbar-cta"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-black text-white bg-[#FF004F] hover:bg-[#E60046] shadow-md shadow-[#FF004F]/25 hover:shadow-lg hover:shadow-[#FF004F]/40 transition-all uppercase tracking-wide"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://wa.me/250796883398"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-[#141A2A] border border-[#2A3750] transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-xl bg-[#0A0F1C] border border-[#1E273D] shadow-2xl space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMobile}
                className="block text-sm font-bold text-slate-300 hover:text-white hover:bg-white/5 py-2.5 px-3 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/8 flex flex-col gap-2">
              <a
                href="#consultation-form"
                onClick={closeMobile}
                className="w-full text-center py-3 rounded-xl text-xs font-black text-white bg-[#FF004F] hover:bg-[#E60046] transition-colors uppercase tracking-wide"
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
    </header>
  );
}
