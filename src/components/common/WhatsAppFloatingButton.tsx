"use client";

import React, { useState, useEffect, useCallback } from "react";
import { MessageSquare, X, Send, ShieldCheck } from "lucide-react";
import { COMPANY_PROFILE } from "@/data/companyData";

function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState(
    "Hello Accelerate Media Rwanda, I would like to inquire about corporate transit advertising slots and route availability."
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSendWhatsApp = useCallback(() => {
    const encoded = encodeURIComponent(customMessage);
    const whatsappUrl = `https://wa.me/${COMPANY_PROFILE.headquarters.whatsapp.replace("+", "")}?text=${encoded}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  }, [customMessage]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {/* Popover Bubble */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Business Concierge"
          className="mb-3 w-[calc(100vw-2rem)] max-w-[340px] sm:w-80 bg-[#0D1424] border border-[#2B3A54] rounded-2xl shadow-2xl overflow-hidden animate-fadeIn text-slate-200"
        >
          <div className="bg-[#12192A] p-4 border-b border-[#1E273D] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white font-heading">
                  Accelerate Media Concierge
                </div>
                <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Corporate Media Desk Online
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded transition-colors"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs">
            <p className="text-slate-300 leading-relaxed">
              Connect directly with our media planners for immediate rate card queries, fleet availability checks, and flighting questions.
            </p>

            <div className="space-y-1">
              <label
                htmlFor="whatsapp-custom-message"
                className="text-[11px] font-semibold text-slate-400"
              >
                Direct WhatsApp Message:
              </label>
              <textarea
                id="whatsapp-custom-message"
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#232F46] rounded-lg text-white focus:border-emerald-500 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md shadow-emerald-900/30 text-xs"
            >
              <span>Chat via WhatsApp Business</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-[#090D18] px-4 py-2 border-t border-[#1E273D] text-[10px] text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Official WhatsApp Business: +250 796 883 398</span>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-900/50 hover:scale-105 transition-[transform,background-color] focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
        aria-label="Contact via WhatsApp Business"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>
  );
}

export default React.memo(WhatsAppFloatingButton);
