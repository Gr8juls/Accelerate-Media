"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { CaseStudy } from "@/data/caseStudies";
import {
  X,
  CheckCircle2,
  Tv,
  Quote,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onRequestProposal: (mode?: "proposal" | "planner" | "consultation" | "mediakit") => void;
}

function CaseStudyModal({ study, onClose, onRequestProposal }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [study, onClose]);

  if (!study || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={study.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 animate-fadeIn"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0D1424] border border-[#2B3A54] rounded-2xl shadow-2xl overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#090D18] border-b border-[#1E273D] px-4 py-4 sm:p-6 flex items-start sm:items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <span className="px-2.5 py-1 rounded bg-[#FF004F]/20 text-[#FF004F] border border-[#FF004F]/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider leading-snug max-w-full break-words">
              {study.badge}
            </span>
            <span className="text-xs text-slate-400 font-medium truncate max-w-full">
              {study.industry}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E273D] transition-colors shrink-0"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 flex-1 min-h-0 overflow-y-auto space-y-6 sm:space-y-8">
          <div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
              {study.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#FF004F] font-semibold mt-1">
              Client: {study.client} • Flight: {study.duration}
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {study.results.map((res, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#141C2E] border border-[#24314A]">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#FF004F] font-heading">
                  {res.metric}
                </div>
                <div className="text-xs font-bold text-white mt-0.5">
                  {res.value}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                  {res.subtext}
                </div>
              </div>
            ))}
          </div>

          {/* Objective & Execution */}
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-[#111827] border border-[#1E273D] space-y-1.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0" />
                Client Objective
              </span>
              <p className="text-slate-300 leading-relaxed">
                {study.objective}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#111827] border border-[#1E273D] space-y-1.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Tv className="w-4 h-4 text-cyan-400 shrink-0" />
                Transit Fleet Execution
              </span>
              <p className="text-slate-300 leading-relaxed">
                {study.execution}
              </p>
            </div>
          </div>

          {/* Coverage Summary Box */}
          <div className="p-4 rounded-xl bg-[#131C2E] border border-[#232F46] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <div className="text-[11px] text-slate-400">Buses Deployed</div>
              <div className="text-base sm:text-lg font-bold text-white font-heading">{study.coverage.busesDeployed} Coaches</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Screens Active</div>
              <div className="text-base sm:text-lg font-bold text-white font-heading">{study.coverage.screensActive} Displays</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Airtime Audited</div>
              <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono">{study.coverage.totalBroadcastHours}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Routes Included</div>
              <div className="text-xs font-bold text-slate-200 mt-1">{study.coverage.routes.length} Corridors</div>
            </div>
          </div>

          {/* Client Testimonial */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-[#182338] to-[#12192A] border border-[#283955] relative">
            <Quote className="w-8 h-8 text-[#FF004F]/20 absolute top-4 right-4" />
            <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed mb-4 pr-6">
              &ldquo;{study.testimonial.quote}&rdquo;
            </p>
            <div className="text-xs">
              <div className="font-bold text-white">{study.testimonial.author}</div>
              <div className="text-slate-400">{study.testimonial.title}, {study.testimonial.company}</div>
            </div>
          </div>

          {/* Visual Proof Tag */}
          <div className="p-4 rounded-xl bg-[#090D18] border border-[#1E273D] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-white font-bold block">{study.visualProofTitle}</span>
              <span className="text-slate-400">{study.visualProofDescription}</span>
            </div>
            <span className="px-3 py-1 rounded bg-[#1C273D] text-[#FF004F] font-mono text-[11px] font-semibold self-start sm:self-auto shrink-0">
              {study.screenSpecsTag}
            </span>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="bg-[#090D18] border-t border-[#1E273D] px-4 py-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Audited campaign case study archive</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-3 sm:px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestProposal("proposal");
              }}
              className="px-4 sm:px-5 py-2.5 bg-[#FF004F] hover:bg-[#E60046] text-white font-bold text-xs rounded-lg shadow-md shadow-[#FF004F]/30 transition-colors flex items-center gap-1.5"
            >
              <span>Build a Similar Campaign</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default React.memo(CaseStudyModal);
