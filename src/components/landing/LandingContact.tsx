"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function LandingContact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#050810] text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF004F]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            <span
              className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              GET IN TOUCH
            </span>

            <h2
              className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Let&apos;s move your <br className="hidden sm:inline" />
              brand forward.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Whether you are ready to book specific transit routes or want to explore customized 
              campaign packages, our advertising advisory team is here to assist.
            </p>

            {/* Red Accent Divider */}
            <div className="w-12 h-1 bg-[#FF004F] rounded-full" />

            {/* Contact Details List */}
            <div className="space-y-4 pt-2 w-full max-w-md">
              <a
                href="tel:+250796883398"
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FF004F]/50 hover:bg-white/[0.06] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Direct Line / WhatsApp</div>
                  <div className="text-base font-bold text-white group-hover:text-[#FF004F] transition-colors">
                    +250 796 883 398
                  </div>
                </div>
              </a>

              <a
                href="mailto:hello@acceleratemedia.rw"
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FF004F]/50 hover:bg-white/[0.06] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email Enquiries</div>
                  <div className="text-base font-bold text-white group-hover:text-[#FF004F] transition-colors">
                    hello@acceleratemedia.rw
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Headquarters</div>
                  <div className="text-base font-bold text-white">
                    Kigali, Rwanda
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <div className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3">Connect With Us</div>
              <div className="flex items-center gap-3">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/company/accelerate-media-rwanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#FF004F] text-slate-300 hover:text-white hover:bg-[#FF004F] flex items-center justify-center transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://twitter.com/acceleratemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X Twitter"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#FF004F] text-slate-300 hover:text-white hover:bg-[#FF004F] flex items-center justify-center transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/acceleratemedia.rw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#FF004F] text-slate-300 hover:text-white hover:bg-[#FF004F] flex items-center justify-center transition-all"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com/@acceleratemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#FF004F] text-slate-300 hover:text-white hover:bg-[#FF004F] flex items-center justify-center transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Night Skyline Photo & Enquire Card */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image
                src="/kigali-skyline-aerial.jpg"
                alt="Accelerate Media Kigali Night Skyline Illuminated"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Glassmorphic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Floating Action Box */}
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 p-6 sm:p-8 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3
                    className="text-xl sm:text-2xl font-black text-white"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Start Your Campaign
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 font-normal">
                    Lock in prime transit corridors for maximum reach.
                  </p>
                </div>

                <Link
                  href="#enquire"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF004F] hover:bg-[#e00045] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#FF004F]/40 hover:scale-105 active:scale-95 whitespace-nowrap"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Enquire Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
