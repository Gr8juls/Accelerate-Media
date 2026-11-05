"use client";

import React from "react";
import BrandLogo from "@/components/BrandLogo";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";

const FOOTER_NAV = [
  { label: "Why In-Bus",        href: "#why-in-bus"          },
  { label: "Route Coverage",   href: "#route-coverage"      },
  { label: "Ad Visualizer",    href: "#creative-visualizer" },
  { label: "Fleet Scale",      href: "#fleet-scale"         },
  { label: "Proof of Play",    href: "#proof-of-play"       },
  { label: "Media FAQ",        href: "#faq"                 },
  { label: "Get On Board",     href: "#get-on-board"        },
];

export default function LandingFooter() {
  return (
    <footer className="bg-[#030609] border-t border-white/10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-white/10">

          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo size="md" variant="horizontal" href="#why-in-bus" />
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Rwanda&apos;s first in-bus digital advertising network. Connecting brands with
              commuters across Kigali&apos;s public transport corridors through high-impact,
              non-skippable digital screens.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/accelerate-media-rwanda"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Accelerate Media Rwanda on LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF004F] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="https://wa.me/250796883398"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center transition-colors"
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
              Platform Navigation
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((link) => (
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
              Commercial Headquarters
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                <span>Kigali Heights, 4th Floor, West Wing, Kimihurura, Kigali</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF004F] shrink-0" />
                <span>+250 796 883 398</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF004F] shrink-0" />
                <span>info@acceleratemedia.rw</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Accelerate Media Rwanda Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#why-in-bus" className="hover:text-slate-300 transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
