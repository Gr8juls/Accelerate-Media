"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

/** Tiny client island solely for Privacy Policy & Terms of Use modal toggles in LandingFooter. */
export default function LandingFooterLegalLinks() {
  const [legalDoc, setLegalDoc] = useState<"privacy" | "terms" | null>(null);

  return (
    <>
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

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0E0A12] border border-white/15 p-6 text-slate-200 space-y-4 shadow-xl animate-fadeIn text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-black text-white font-heading">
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
    </>
  );
}
