"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  FileText,
  CheckCircle2,
  Globe,
} from "lucide-react";
import { COMPANY_PROFILE } from "@/data/companyData";
import BrandLogo from "@/components/common/BrandLogo";
import BrandWave from "@/components/common/BrandWave";

interface FooterProps {
  onRequestProposal: (mode?: "proposal" | "planner" | "consultation" | "mediakit") => void;
}

function Footer({ onRequestProposal }: FooterProps) {
  return (
    <footer className="bg-[#070A14] border-t border-[#1E273D] text-slate-400 text-sm overflow-x-clip">
      {/* Upper High-Impact Corporate Banner */}
      <div className="border-b border-[#1E273D] bg-gradient-to-r from-[#0A0F1C] via-[#141A2A] to-[#0A0F1C] py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              Accelerate Your Enterprise Share of Voice
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
              Ready to Command Rwanda&apos;s Most Captive Commuter Audience?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Connect with our corporate media planners to review route availability, audience projections, and receive a tailored flighting proposal in under 24 business hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onRequestProposal("proposal")}
              className="px-6 py-3.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold rounded-lg shadow-lg shadow-[#FF004F]/30 transition-colors flex items-center gap-2"
            >
              <span>Request a Proposal (RFP)</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onRequestProposal("mediakit")}
              className="px-6 py-3.5 bg-[#182032] hover:bg-[#202B44] text-white font-semibold rounded-lg border border-[#2A3750] transition-colors flex items-center gap-2"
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
            <BrandLogo size="lg" showTagline={true} />

            <p className="text-sm text-slate-400 leading-relaxed pr-0 sm:pr-6">
              Accelerate Media Rwanda operates Rwanda&apos;s premier digital transit media infrastructure, delivering high-definition synchronized commercials to over 850,000 daily commuters across 11 key commercial districts.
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
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  In-Bus Digital Screens
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  Video &amp; Motion Campaigns
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  Brand Awareness Takeovers
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  Product Launch Blitzes
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  Event Promotions
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-white transition-colors">
                  Public Awareness PSAs
                </Link>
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
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Kigali Hub (460k Daily Commuters)
                </Link>
              </li>
              <li>
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Musanze Expressway
                </Link>
              </li>
              <li>
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Rubavu Link
                </Link>
              </li>
              <li>
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Huye Academic Artery
                </Link>
              </li>
              <li>
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Kigali – Muhanga Industrial
                </Link>
              </li>
              <li>
                <Link href="/#coverage" className="hover:text-white transition-colors">
                  Eastern Trunk (Kayonza &amp; Ngoma)
                </Link>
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
                <a href={`tel:${COMPANY_PROFILE.headquarters.phone.replace(/\s+/g, '')}`} className="hover:text-white font-medium">
                  {COMPANY_PROFILE.headquarters.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF004F] shrink-0" />
                <a href={`mailto:${COMPANY_PROFILE.headquarters.email}`} className="hover:text-white">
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

        {/* Brand Wave Divider */}
        <div className="-mx-4 sm:-mx-8 mt-12 mb-6">
          <BrandWave intensity="medium" />
        </div>

        {/* Bottom Legal & Compliance Row */}
        <div className="pt-4 border-t border-[#1E273D] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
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
              type="button"
              onClick={() => onRequestProposal("consultation")}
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

export default React.memo(Footer);
