"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { FileText, X, Copy, Check } from "lucide-react";

interface VisualizerSpecsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VisualizerSpecsModal({
  isOpen,
  onClose,
}: VisualizerSpecsModalProps) {
  const [copiedSpecs, setCopiedSpecs] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copySpecsToClipboard = useCallback(() => {
    const text = `ACCELERATE MEDIA — IN-BUS TRANSIT AD SPECS:
• Resolution: 1920 × 1080 (16:9 Full HD)
• Video Format: MP4 (H.264), 30 fps
• Image Format: JPEG / PNG (72–150 DPI)
• Durations: 10s or 15s commercial loops
• Audio: Stereo, 48 kHz, Normalized to -14 LUFS
• Over-The-Air Turnaround: 24 to 48 Hours
• Contact: +250 796 883 398 | hello@acceleratemedia.rw`;
    navigator.clipboard.writeText(text);
    setCopiedSpecs(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopiedSpecs(false), 2500);
  }, []);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Transit Creative Guidelines and Specs"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-[2.5rem] bg-[#0A0F1E] border border-white/20 p-5 sm:p-8 shadow-2xl space-y-5 sm:space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-[#FF004F] shrink-0" />
            <h3
              className="text-base sm:text-xl font-black text-white uppercase truncate"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Transit Creative Guidelines &amp; Specs
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical specifications"
            className="w-10 h-10 min-h-[40px] min-w-[40px] rounded-full bg-white/10 hover:bg-[#FF004F] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
            <div className="font-black uppercase text-[11px] text-[#FF004F]">Video Specifications</div>
            <div className="text-slate-300">• Resolution: 1920 × 1080 (16:9 FHD)</div>
            <div className="text-slate-300">• Format: MP4 (H.264 / AVC)</div>
            <div className="text-slate-300">• Frame Rate: 30 fps (progressive)</div>
            <div className="text-slate-300">• Bitrate: 8,000–12,000 kbps</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
            <div className="font-black uppercase text-[11px] text-[#FF004F]">Still Image Specifications</div>
            <div className="text-slate-300">• Resolution: 1920 × 1080 px</div>
            <div className="text-slate-300">• Format: JPEG / PNG (24-bit RGB)</div>
            <div className="text-slate-300">• Max File Size: 15 MB</div>
            <div className="text-slate-300">• Color Profile: sRGB</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
            <div className="font-black uppercase text-[11px] text-[#FF004F]">Audio Delivery</div>
            <div className="text-slate-300">• Format: Stereo AAC 48 kHz / 320 kbps</div>
            <div className="text-slate-300">• Target Loudness: -14 LUFS (broadcast)</div>
            <div className="text-slate-300">• Max Peak: -1 dBFS</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
            <div className="font-black uppercase text-[11px] text-[#FF004F]">Broadcast &amp; Turnaround</div>
            <div className="text-slate-300">• Slot Durations: 10s, 15s or 30s loop</div>
            <div className="text-slate-300">• OTA Turnaround: 24 to 48 hours</div>
            <div className="text-slate-300">• Emergency Mid-Flight Swap: Under 2h</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400">Need creative adaptation from TV/Social to Transit?</span>
          <span className="text-white font-bold">In-House Studio Support Available</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={copySpecsToClipboard}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            {copiedSpecs ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSpecs ? "Copied to Clipboard!" : "Copy Spec Sheet"}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 min-h-[44px] rounded-full bg-[#FF004F] hover:bg-[#d00040] text-white font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
