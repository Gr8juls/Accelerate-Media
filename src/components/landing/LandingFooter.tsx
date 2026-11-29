"use client";

import React, { memo, useState } from "react";
import BrandLogo from "@/components/common/BrandLogo";
import { MapPin, Building2, Mail, ArrowRight, X } from "lucide-react";

const FOOTER_SOCIALS = [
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

const LandingFooter = memo(function LandingFooter() {
  const [legalDoc, setLegalDoc] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="relative bg-[#040206] text-white overflow-hidden">
      {/* Top Glowing Neon Pink Wave Horizon */}
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 pointer-events-none block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ftTopWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A0036" stopOpacity="0.2" />
            <stop offset="48%" stopColor="#FF0066" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8A0036" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path
          d="M 0 16 C 360 72, 920 -10, 1440 36"
          stroke="url(#ftTopWave)"
          strokeWidth="3"
        />
        <path
          d="M 0 32 C 420 78, 980 8, 1440 48"
          stroke="#FF0055"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Main 3-Column Footer Grid */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-2 pb-10 sm:pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 md:divide-x divide-white/25 gap-8 md:gap-0 items-center">
          {/* Column 1: Official Screenshot 2 Logo + Tagline + Social Boxes */}
          <div className="md:col-span-4 md:pr-8 space-y-4">
            <BrandLogo size="md" variant="horizontal" href="/" />

            <div className="flex items-stretch gap-2.5 max-w-xs">
              <span className="w-1 shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
              <p className="text-sm font-bold text-white leading-snug">
                Rwanda&apos;s FIRST in-bus
                <br />
                digital advertising network.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Accelerate Media on ${social.label}`}
                  className="w-10 h-10 rounded-xl bg-[#0C050B] hover:bg-[#FF0055] border border-[#FF0055]/70 text-white flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Head Office */}
          <div className="md:col-span-4 md:px-10 space-y-3.5">
            <div className="flex items-center gap-3">
              <MapPin className="w-7 h-7 text-[#FF0055] shrink-0" strokeWidth={2} />
              <div>
                <h3
                  className="text-lg sm:text-xl font-black text-white leading-none"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  Head Office
                </h3>
                <span className="block w-16 h-1 rounded-full bg-[#FF0055] mt-2" />
              </div>
            </div>

            <div className="flex items-start gap-3 text-slate-200 pt-1">
              <Building2 className="w-7 h-7 text-white/85 shrink-0 mt-0.5" strokeWidth={1.6} />
              <div className="text-sm font-bold leading-snug">
                <div>P.O Box 5595, KG9, Ave House No.11</div>
                <div className="text-slate-300 font-semibold">(near RDB offices)</div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <Mail className="w-5 h-5 text-[#FF0055] shrink-0" strokeWidth={2} />
              <a
                href="mailto:hello@acceleratemedia.rw"
                className="text-sm font-bold text-white underline underline-offset-4 decoration-white/60 hover:text-[#FF0055] hover:decoration-[#FF0055] transition-colors"
              >
                hello@acceleratemedia.rw
              </a>
            </div>
          </div>

          {/* Column 3: Your Brand. Our Network. */}
          <div className="md:col-span-4 md:pl-10 space-y-3.5">
            <div>
              <h3
                className="text-lg sm:text-xl font-black leading-none"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                <span className="text-white">Your Brand. </span>
                <span className="text-[#FF0055]">Our Network.</span>
              </h3>
              <span className="block w-16 h-1 rounded-full bg-[#FF0055] mt-2" />
            </div>

            <p className="text-sm font-bold text-slate-200 leading-snug max-w-sm">
              Turn everyday journeys into measurable brand impact across Kigali.
            </p>

            <div>
              <a
                href="#get-on-board"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#FF0055] to-[#D6004B] hover:from-[#E60050] hover:to-[#B8003C] text-white font-black text-sm shadow-[0_8px_22px_-4px_rgba(255,0,85,0.5)] hover:-translate-y-0.5 transition-[transform,background-color] duration-200 whitespace-nowrap"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                <span>Get On Board</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Centered Brand Statement Above Footer Copyright */}
        <div className="mt-8 pt-6 border-t border-white/15 text-center">
          <p
            className="text-base sm:text-xl font-black tracking-tight"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <span className="text-white">Redefining </span>
            <span className="text-[#FF0055]">Out-of-Home Advertising.</span>
          </p>
        </div>
      </div>

      {/* Bottom Glowing Neon Wave Separator */}
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-10 pointer-events-none block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ftBotWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A0036" stopOpacity="0.3" />
            <stop offset="45%" stopColor="#FF0066" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FF0055" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <path
          d="M 0 14 C 340 44, 960 6, 1440 30"
          stroke="url(#ftBotWave)"
          strokeWidth="2.8"
        />
      </svg>

      {/* Bottom Copyright & Legal Bar */}
      <div className="bg-[#020104] py-4 px-4 sm:px-8 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-300">
          <span>
            &copy; 2026 <strong className="text-white font-bold">Accelerate Media LTD.</strong> All
            rights reserved.
          </span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <span>
            Company Code: <strong className="text-white font-bold">136662184</strong>
          </span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setLegalDoc("privacy")}
            className="hover:text-[#FF0055] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setLegalDoc("terms")}
            className="hover:text-[#FF0055] transition-colors cursor-pointer"
          >
            Terms of Use
          </button>
        </div>
      </div>

      {/* Lightweight Legal Info Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0E0A12] border border-white/15 p-6 text-slate-200 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4
                className="text-lg font-black text-white"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {legalDoc === "privacy" ? "Privacy Policy" : "Terms of Use"}
              </h4>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {legalDoc === "privacy" ? (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Accelerate Media LTD (Company Code: 136662184) respects your privacy. Campaign
                enquiries submitted through this site are used solely by our media planning desk at
                KG 9 Ave, House No. 11, Kigali to prepare tailored advertising proposals and
                respond to your request.
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                All in-bus campaign reach and impression figures represent planning estimates based
                on daily commuter passenger volumes and fleet coverage across Kigali. Formal
                advertising placements are governed by signed insertion orders with Accelerate Media
                LTD.
              </p>
            )}
          </div>
        </div>
      )}
    </footer>
  );
});

export default LandingFooter;
