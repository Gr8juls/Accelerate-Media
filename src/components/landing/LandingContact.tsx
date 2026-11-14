"use client";

import React from "react";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27m%20interested%20in%20advertising.`;

export default function LandingContact() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-[#080C16] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Phone / WhatsApp */}
          <a
            href={`tel:+250796883398`}
            className="flex items-center gap-4 p-6 rounded-2xl bg-[#0A0F1C] border border-white/[0.07] hover:border-[#FF004F]/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center shrink-0 group-hover:bg-[#FF004F] group-hover:text-white transition-all">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Direct Line / WhatsApp</div>
              <div className="text-base font-black text-white group-hover:text-[#FF004F] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                +250 796 883 398
              </div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:hello@acceleratemedia.rw"
            className="flex items-center gap-4 p-6 rounded-2xl bg-[#0A0F1C] border border-white/[0.07] hover:border-[#FF004F]/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] flex items-center justify-center shrink-0 group-hover:bg-[#FF004F] group-hover:text-white transition-all">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Enquiries</div>
              <div className="text-base font-black text-white group-hover:text-[#FF004F] transition-colors" style={{ fontFamily: "Montserrat, sans-serif" }}>
                hello@acceleratemedia.rw
              </div>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center gap-4 p-6 rounded-2xl bg-[#0A0F1C] border border-white/[0.07]">
            <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#FF004F] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">HQ Address</div>
              <div className="text-sm font-black text-white leading-snug" style={{ fontFamily: "Montserrat, sans-serif" }}>
                P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda
              </div>
            </div>
          </div>

        </div>

        {/* Bottom WhatsApp strip */}
        <div className="mt-6 p-7 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="text-base font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
              The fastest way to reach us
            </div>
            <div className="text-sm text-slate-400 mt-1">Chat with our team on WhatsApp for immediate assistance.</div>
          </div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.69.46-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
            </svg>
            Open WhatsApp
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social links */}
        <div className="mt-8 flex items-center gap-4">
          <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Follow us</span>
          {[
            {
              href: "https://linkedin.com/company/accelerate-media-rwanda",
              label: "LinkedIn",
              icon: (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              ),
            },
            {
              href: "https://instagram.com/acceleratemedia.rw",
              label: "Instagram",
              icon: (
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              ),
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#FF004F]/50 hover:bg-[#FF004F] text-slate-400 hover:text-white flex items-center justify-center transition-all"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
