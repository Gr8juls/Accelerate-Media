"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Tv, 
  MapPin, 
  BarChart3, 
  Briefcase, 
  FileText, 
  Phone, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck,
  SendHorizontal
} from "lucide-react";

interface NavbarProps {
  onRequestProposal: (mode?: 'proposal' | 'planner' | 'consultation' | 'mediakit') => void;
}

export default function Navbar({ onRequestProposal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Network Coverage", href: "/#coverage", badge: "Interactive Map" },
    { name: "Solutions", href: "/#solutions" },
    { name: "Audience Insights", href: "/#insights", badge: "Live Data" },
    { name: "Case Studies", href: "/#casestudies" },
    { name: "Media Gallery", href: "/#gallery" },
    { name: "Blog", href: "/#blog" },
    { name: "Contact", href: "/#contact" }
  ];

  return (
    <>
      {/* Top Corporate Ticker Bar */}
      <div className="bg-[#070A14] border-b border-[#1E273D] text-xs text-[#94A3B8] py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Network Online: 520 Buses • 1,040 Screens Active
            </span>
            <span className="hidden md:inline-block text-[#3B4764]">|</span>
            <span className="hidden md:flex items-center gap-1 text-[#CBD5E1]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF004F]" />
              RDB Certified Transit Advertising Network #109283742
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a 
              href="tel:+250788310900" 
              className="flex items-center gap-1.5 text-slate-300 hover:text-[#FF004F] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF004F]" />
              <span className="font-semibold">+250 788 310 900</span>
            </a>
            <span className="text-[#3B4764]">|</span>
            <button
              onClick={() => onRequestProposal('mediakit')}
              className="text-[#94A3B8] hover:text-white transition-colors underline decoration-dotted underline-offset-4"
            >
              Download 2026 Rate Card
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled 
            ? "bg-[#0A0F1C]/95 backdrop-blur-md border-b border-[#2A3750] shadow-xl py-3" 
            : "bg-[#0A0F1C] border-b border-[#1E273D] py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF004F] to-[#B80039] flex items-center justify-center shadow-lg shadow-[#FF004F]/20 group-hover:scale-105 transition-transform">
              <Tv className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white font-heading leading-tight flex items-center gap-1">
                ACCELERATE<span className="text-[#FF004F]">MEDIA</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#94A3B8] font-medium">
                Rwanda In-Bus Digital Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-[#1E273D]/60 rounded-md transition-colors relative group"
              >
                {link.name}
                {link.badge && (
                  <span className="absolute -top-1.5 -right-1 text-[9px] font-bold bg-[#FF004F]/20 text-[#FF004F] border border-[#FF004F]/40 px-1 rounded uppercase tracking-wider">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onRequestProposal('planner')}
              className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-[#141A2A] hover:bg-[#1E273D] border border-[#2A3750] rounded-md transition-all flex items-center gap-1.5"
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#FF004F]" />
              Campaign Planner
            </button>
            <button
              onClick={() => onRequestProposal('proposal')}
              className="px-4 py-2 text-xs font-bold text-white bg-[#FF004F] hover:bg-[#E60046] rounded-md shadow-md shadow-[#FF004F]/25 hover:shadow-lg hover:shadow-[#FF004F]/40 transition-all flex items-center gap-1.5"
            >
              <SendHorizontal className="w-3.5 h-3.5" />
              Request a Proposal
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md bg-[#141A2A] text-slate-300 hover:text-white border border-[#2A3750]"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0F1C] border-b border-[#2A3750] px-4 py-6 space-y-3">
            <div className="grid grid-cols-1 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#141A2A] text-sm font-medium text-slate-200 hover:bg-[#1E273D] hover:text-white border border-[#1E273D]"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[10px] font-bold bg-[#FF004F]/20 text-[#FF004F] px-1.5 py-0.5 rounded">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-[#1E273D] space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRequestProposal('planner');
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-slate-200 bg-[#1E273D] rounded-md border border-[#2A3750] flex items-center justify-center gap-2"
              >
                <BarChart3 className="w-4 h-4 text-[#FF004F]" />
                Interactive Campaign Planner
              </button>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRequestProposal('proposal');
                }}
                className="w-full py-2.5 px-4 text-sm font-bold text-white bg-[#FF004F] hover:bg-[#E60046] rounded-md shadow-lg shadow-[#FF004F]/30 flex items-center justify-center gap-2"
              >
                <SendHorizontal className="w-4 h-4" />
                Request a Proposal (RFP)
              </button>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRequestProposal('mediakit');
                }}
                className="w-full py-2 px-4 text-xs font-medium text-[#94A3B8] text-center"
              >
                Download 2026 Corporate Media Kit (PDF)
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
