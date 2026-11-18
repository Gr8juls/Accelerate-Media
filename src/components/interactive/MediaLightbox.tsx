"use client";

import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { MEDIA_GALLERY_ITEMS, MediaItem } from "@/data/mediaGallery";
import { Tv, Play, MapPin, X, Maximize2, Bus, Wrench } from "lucide-react";

type MediaTab = "all" | "screens" | "campaigns" | "fleet" | "video" | "activities";

function MediaLightbox() {
  const [activeTab, setActiveTab] = useState<MediaTab>("all");
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!selectedMedia) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMedia(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMedia]);

  const filteredItems = useMemo(
    () =>
      activeTab === "all"
        ? MEDIA_GALLERY_ITEMS
        : MEDIA_GALLERY_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  return (
    <div className="space-y-6">
      {/* Category Filter Controls */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "all"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          All Assets ({MEDIA_GALLERY_ITEMS.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("screens")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "screens"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          Bus Screens
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("campaigns")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "campaigns"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          Campaign Displays
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("fleet")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "fleet"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          Fleet & Routes
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("video")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "video"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          Video Playback Samples
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("activities")}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors shrink-0 ${
            activeTab === "activities"
              ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/30"
              : "bg-[#141C2E] text-slate-400 hover:text-white border border-[#232F46]"
          }`}
        >
          Company Operations
        </button>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedMedia(item)}
            className="group cursor-pointer rounded-2xl bg-[#0D1424] border border-[#232F46] hover:border-[#384869] overflow-hidden transition-[transform,border-color] duration-200 hover:-translate-y-1 shadow-lg"
          >
            {/* Visual Screen Mockup Box */}
            <div className="aspect-[16/9] bg-[#090D18] relative overflow-hidden flex items-center justify-center border-b border-[#1E273D]">
              {/* Stylized Screen Frame */}
              <div className="w-[88%] h-[80%] rounded-lg bg-gradient-to-br from-[#121A2C] via-[#0E1524] to-[#0A0E18] border border-[#2B3B59] flex flex-col justify-between p-3.5 relative shadow-inner">
                {/* On-screen Header */}
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-mono text-[#FF004F] font-semibold">ACCELERATE LIVE</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    1080p 60fps
                  </span>
                </div>

                {/* Center Content Motif */}
                <div className="text-center space-y-1 my-auto">
                  {item.category === 'video' ? (
                    <div className="w-10 h-10 rounded-full bg-[#FF004F]/20 border border-[#FF004F]/40 text-[#FF004F] flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                  ) : item.category === 'fleet' ? (
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Bus className="w-5 h-5" />
                    </div>
                  ) : item.category === 'activities' ? (
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Wrench className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#FF004F]/20 border border-[#FF004F]/40 text-[#FF004F] flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Tv className="w-5 h-5" />
                    </div>
                  )}
                  <div className="text-xs font-bold text-white font-heading line-clamp-1">
                    {item.highlightStat}
                  </div>
                </div>

                {/* Screen Footer ticker */}
                <div className="text-[9px] text-slate-500 font-mono truncate">
                  {item.specs}
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#FF004F]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-lg bg-[#0A0F1C]/90 text-white text-xs font-semibold border border-[#FF004F]/50 flex items-center gap-1.5 shadow-xl">
                  <Maximize2 className="w-3.5 h-3.5 text-[#FF004F]" />
                  Inspect Hardware Specs
                </span>
              </div>
            </div>

            {/* Asset Info Card */}
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF004F] px-2 py-0.5 rounded bg-[#FF004F]/10 border border-[#FF004F]/30">
                  {item.categoryLabel}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  {item.location}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white font-heading group-hover:text-[#FF004F] transition-colors leading-snug">
                {item.title}
              </h4>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal (Portaled to document.body) */}
      {selectedMedia &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedMedia.title}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/90 animate-fadeIn"
            onClick={() => setSelectedMedia(null)}
          >
          <div
            className="relative w-full max-w-2xl max-h-[90dvh] flex flex-col bg-[#0D1424] border border-[#2B3A54] rounded-2xl shadow-2xl overflow-hidden text-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#090D18] p-4 border-b border-[#1E273D] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider shrink-0">
                  {selectedMedia.categoryLabel}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-xs text-slate-400 truncate">
                  {selectedMedia.location}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMedia(null)}
                className="p-1 rounded text-slate-400 hover:text-white transition-colors shrink-0"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto">
              {/* Display View */}
              <div className="aspect-[16/9] bg-[#050811] flex items-center justify-center p-4 sm:p-8 border-b border-[#1E273D]">
                <div className="w-full h-full rounded-xl bg-[#0F172A] border-2 border-[#334155] p-4 sm:p-6 flex flex-col justify-between relative shadow-2xl">
                  <div className="flex justify-between items-center text-[10px] sm:text-xs text-slate-400 gap-2">
                    <span className="font-mono text-[#FF004F] font-bold truncate">
                      ACCELERATE TRANSIT BROADCAST
                    </span>
                    <span className="text-emerald-400 font-mono shrink-0">
                      LIVE 1080P SYNC
                    </span>
                  </div>

                  <div className="text-center space-y-1.5 sm:space-y-2 my-auto">
                    <div className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
                      {selectedMedia.highlightStat}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-300">
                      {selectedMedia.title}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] sm:text-[11px] text-slate-400 border-t border-[#1E293B] pt-2 gap-2">
                    <span className="shrink-0">Hardware SLA: 99.8%</span>
                    <span className="font-mono text-cyan-400 truncate">
                      {selectedMedia.specs}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-3">
                <h4 className="text-base sm:text-lg font-bold text-white font-heading">
                  {selectedMedia.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedMedia.description}
                </p>
                <div className="p-3 rounded-lg bg-[#141C2E] border border-[#232F46] text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-400">Technical Configuration:</span>
                  <span className="text-slate-200 font-mono font-semibold">
                    {selectedMedia.specs}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default React.memo(MediaLightbox);
