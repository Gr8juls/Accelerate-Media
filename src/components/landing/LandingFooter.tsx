import React, { memo } from "react";
import BrandLogo from "@/components/common/BrandLogo";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";

const FOOTER_NAV = [
  { label: "Home",              href: "/#"                 },
  { label: "Why In-Bus",        href: "/#why-in-bus"       },
  { label: "Our Network",       href: "/#our-network"      },
  { label: "How It Works",      href: "/#how-it-works"     },
  { label: "Campaigns",         href: "/#campaign-examples"},
  { label: "About",             href: "/#who-we-work-with" },
  { label: "Contact",           href: "/#get-on-board"     },
];

const SOCIAL_LINKS = [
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
  {
    label: "YouTube",
    href: "https://youtube.com/@acceleratemedia-rw",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-2.7A56.07 56.07 0 0 0 12 4a56.07 56.07 0 0 0-3.82.03 4.83 4.83 0 0 1-3.77 2.7A5.6 5.6 0 0 0 4 12a5.6 5.6 0 0 0 .41 5.27 4.83 4.83 0 0 1 3.77 2.7A56.07 56.07 0 0 0 12 20a56.07 56.07 0 0 0 3.82-.03 4.83 4.83 0 0 1 3.77-2.7A5.6 5.6 0 0 0 20 12a5.6 5.6 0 0 0-.41-5.31zM9.75 15.02V8.98L15.5 12z",
  },
];

const LandingFooter = memo(function LandingFooter() {
  return (
    <footer className="relative bg-[#070709] border-t border-white/10 text-slate-400 overflow-hidden">
      {/* Subtle atmospheric glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,85,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 pb-10 sm:pb-12 border-b border-white/10">

          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo size="md" variant="horizontal" href="/" />
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Rwanda&apos;s first in-bus digital advertising network. Connecting brands with
              commuters across Kigali&apos;s public transport corridors through high-impact,
              non-skippable digital screens.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Accelerate Media on ${social.label}`}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#FF0055] hover:text-[#FF0055] text-slate-300 flex items-center justify-center shadow-sm hover:shadow-[0_6px_16px_-3px_rgba(255,0,85,0.35)] hover:-translate-y-0.5 transition-[transform,background-color,border-color,color] duration-200 group"
                >
                  <svg className="w-4 h-4 fill-current transition-colors" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}

              {/* WhatsApp Quick Link */}
              <a
                href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20would%20like%20to%20enquire%20about%20in-bus%20advertising%20in%20Kigali."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 flex items-center justify-center shadow-sm hover:shadow-[0_6px_16px_-3px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 transition-[transform,background-color,border-color,color] duration-200"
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
                    className="text-xs text-slate-400 hover:text-white hover:translate-x-0.5 inline-block transition-[transform,color] duration-200"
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
                <MapPin className="w-4 h-4 text-[#FF0055] shrink-0 mt-0.5" />
                <span>P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF0055] shrink-0" />
                <a href="tel:+250796883398" className="hover:text-white transition-colors">+250 796 883 398</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF0055] shrink-0" />
                <a href="mailto:info@acceleratemedia.rw" className="hover:text-white transition-colors">info@acceleratemedia.rw</a>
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
            <a href="#hero" className="hover:text-slate-300 transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
});

export default LandingFooter;
