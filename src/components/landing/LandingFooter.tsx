"use client";

import React from "react";
import BrandLogo from "@/components/BrandLogo";
import { MapPin, Mail, MessageCircle, Globe } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "#" },
  { label: "Our Network", href: "#network" },
  { label: "Why In-Bus", href: "#why-in-bus" },
  { label: "Industries & Use Cases", href: "#industries" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Questions & FAQ", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
  { label: "Enquire Now", href: "#enquire" },
];

export default function LandingFooter() {
  return (
    <footer className="bg-[#030609] border-t border-white/8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-white/8">

          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo size="md" />
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Rwanda&apos;s first in-bus digital advertising network. Connecting brands with
              thousands of daily commuters across Kigali and beyond through high-impact,
              captive-audience digital screens.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/accelerate-media-rwanda"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Accelerate Media Rwanda on LinkedIn"
                className="w-9 h-9 rounded-lg bg-[#0D1424] border border-[#1E273D] hover:border-[#FF004F] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://instagram.com/acceleratemediarw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="@acceleratemediarw on Instagram"
                className="w-9 h-9 rounded-lg bg-[#0D1424] border border-[#1E273D] hover:border-[#FF004F] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/250796883398"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-[#0D1424] border border-[#1E273D] hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4
              className="text-xs font-black text-white uppercase tracking-widest"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Navigation
            </h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="md:col-span-4 space-y-4">
            <h4
              className="text-xs font-black text-white uppercase tracking-widest"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Contact Us
            </h4>
            <div className="space-y-3">
              {/* WhatsApp */}
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/250796883398"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  +250 796 883 398
                </a>
              </div>
              {/* Email */}
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href="mailto:hello@acceleratemedia.rw"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  hello@acceleratemedia.rw
                </a>
              </div>
              {/* Website */}
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#FF004F] shrink-0" />
                <a
                  href="https://acceleratemedia.rw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  acceleratemedia.rw
                </a>
              </div>
              {/* LinkedIn */}
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 fill-current text-[#0A66C2] shrink-0" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <a
                  href="https://www.linkedin.com/company/accelerate-media-rwanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  Accelerate Media Rwanda
                </a>
              </div>
              {/* Instagram */}
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 fill-none stroke-current stroke-2 text-pink-400 shrink-0" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <a
                  href="https://instagram.com/acceleratemediarw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-300 hover:text-white transition-colors"
                >
                  @acceleratemediarw
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Accelerate Media Rwanda Ltd. All rights reserved.</p>
          <p className="text-[11px]">Rwanda&apos;s First In-Bus Digital Advertising Network</p>
        </div>
      </div>
    </footer>
  );
}
