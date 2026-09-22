"use client";

import React from "react";
import Link from "next/link";
import { 
  Tv, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight, 
  FileText, 
  CheckCircle2, 
  Globe 
} from "lucide-react";
import { COMPANY_PROFILE } from "@/data/companyData";

interface FooterProps {
  onRequestProposal: (mode?: 'proposal' | 'planner' | 'consultation' | 'mediakit') => void;
}

export default function Footer({ onRequestProposal }: FooterProps) {
  return (
    <footer className="bg-[#070A14] border-t border-[#1E273D] text-slate-400 text-sm">
      {/* Upper High-Impact Corporate Banner */}
      <div className="border-b border-[#1E273D] bg-gradient-to-r from-[#0A0F1C] via-[#141A2A] to-[#0A0F1C] py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              Accelerate Your Enterprise Share of Voice
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
              Ready to Command Rwanda's Most Captive Commuter Audience?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Connect with our corporate media planners to review route availability, audience projections, and receive a tailored flighting proposal in under 24 business hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onRequestProposal('proposal')}
              className="px-6 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all flex items-center gap-2"
            >
              <span>Request a Proposal (RFP)</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onRequestProposal('mediakit')}
              className="px-6 py-3.5 bg-[#182032] hover:bg-[#202B44] text-white font-semibold rounded-lg border border-[#2A3750] transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#FF004F]" />
              <span>Download 2026 Media Kit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Company Profile & Credentials */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#FF004F] flex items-center justify-center shadow-md shadow-[#FF004F]/30">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white font-heading">
                  ACCELERATE<span className="text-[#FF004F]">MEDIA</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Rwanda In-Bus Digital Network
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              Accelerate Media Rwanda operates Rwanda's premier digital transit media infrastructure, delivering high-definition synchronized commercials to over 850,000 daily commuters across 11 key commercial districts.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF004F] shrink-0" />
                <span>Rwanda Development Board (RDB) Registered Entity</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Certified Independent Proof-of-Play Telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Partnered with Ritco, Volcano Express & National Fleets</span>
              </div>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Advertising Solutions
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  In-Bus Digital Screens
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  Video & Motion Campaigns
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  Brand Awareness Takeovers
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  Product Launch Blitzes
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  Event Promotions
                </a>
              </li>
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  Public Awareness PSAs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Routes & Coverage */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              National Routes
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Kigali Hub (460k Daily Commuters)
                </a>
              </li>
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Musanze Expressway
                </a>
              </li>
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Rubavu Link
                </a>
              </li>
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Huye Academic Artery
                </a>
              </li>
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Muhanga Industrial
                </a>
              </li>
              <li>
                <a href="/#coverage" className="hover:text-white transition-colors">
                  Eastern Trunk (Kayonza & Ngoma)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Kigali Headquarters Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Rwanda Headquarters
            </h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_PROFILE.headquarters.building},<br />
                  {COMPANY_PROFILE.headquarters.street}, {COMPANY_PROFILE.headquarters.city}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF004F] shrink-0" />
                <a href="tel:+250788310900" className="hover:text-white font-medium">
                  {COMPANY_PROFILE.headquarters.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF004F] shrink-0" />
                <a href="mailto:commercial@acceleratemedia.rw" className="hover:text-white">
                  {COMPANY_PROFILE.headquarters.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-500">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>Mon – Fri: 08:00 – 18:00 CAT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Compliance Row */}
        <div className="mt-14 pt-8 border-t border-[#1E273D] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Accelerate Media Rwanda Ltd. All rights reserved. Registered with the Rwanda Development Board (RDB).
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span>WCAG 2.1 AA Accessible</span>
            <span>•</span>
            <span>Data Protection & Privacy Policy</span>
            <span>•</span>
            <span>Broadcast Verification Standards</span>
            <span>•</span>
            <button 
              onClick={() => onRequestProposal('consultation')}
              className="text-[#FF004F] hover:underline"
            >
              Book Corporate Briefing
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
