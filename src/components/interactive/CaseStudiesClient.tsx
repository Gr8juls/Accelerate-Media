"use client";

import React, { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { CASE_STUDIES, CaseStudy } from "@/data/caseStudies";
import { ArrowRight, Quote } from "lucide-react";

const CaseStudyModal = dynamic(
  () => import("@/components/interactive/CaseStudyModal"),
  { ssr: false }
);

const INDUSTRIES = [
  "All",
  "Banking & Financial Services",
  "Telecommunications & Fintech",
  "FMCG & Consumer Goods",
  "Public Sector & Institutional",
] as const;

interface CaseStudiesClientProps {
  onOpenProposalModal?: () => void;
}

function CaseStudiesClient({ onOpenProposalModal }: CaseStudiesClientProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [filterIndustry, setFilterIndustry] = useState<string>("All");

  const filteredStudies = useMemo(
    () =>
      filterIndustry === "All"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((s) => s.industry === filterIndustry),
    [filterIndustry]
  );

  const handleCloseModal = useCallback(() => setSelectedStudy(null), []);
  const handleRequestProposal = useCallback(() => {
    setSelectedStudy(null);
    if (onOpenProposalModal) {
      onOpenProposalModal();
    }
  }, [onOpenProposalModal]);

  return (
    <div className="space-y-12">
      {/* Industry Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {INDUSTRIES.map((ind) => (
          <button
            type="button"
            key={ind}
            onClick={() => setFilterIndustry(ind)}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              filterIndustry === ind
                ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/25"
                : "bg-[#0E1526] border border-[#232F46] text-slate-400 hover:text-white"
            }`}
          >
            {ind}
          </button>
        ))}
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {filteredStudies.map((study) => (
          <div
            key={study.id}
            className="rounded-2xl bg-[#0D1424] border border-[#232F46] hover:border-[#FF004F]/60 transition-colors p-5 sm:p-7 flex flex-col justify-between space-y-6 group shadow-xl"
          >
            <div className="space-y-5">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-bold uppercase tracking-wider">
                  {study.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {study.duration}
                </span>
              </div>

              <div>
                <div className="text-xs text-slate-400 font-medium mb-1">
                  {study.industry}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading group-hover:text-[#FF004F] transition-colors">
                  {study.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {study.headline}
                </p>
              </div>

              {/* Key Results Row */}
              <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-3 p-4 rounded-xl bg-[#080C16] border border-[#1E273D]">
                {study.results.map((res, rIdx) => (
                  <div key={rIdx} className="text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FF004F] font-heading font-mono">
                      {res.metric}
                    </div>
                    <div className="text-[10px] font-bold text-slate-300 mt-0.5">
                      {res.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quote Snippet */}
              <div className="p-4 rounded-xl bg-[#121A2C] border border-[#1E273D] text-xs text-slate-300 italic flex items-start gap-2.5">
                <Quote className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                <span>&ldquo;{study.testimonial.quote.slice(0, 120)}...&rdquo;</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-[#1E273D] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                {study.coverage.busesDeployed} Buses • {study.coverage.screensActive} Screens
              </span>

              <button
                type="button"
                onClick={() => setSelectedStudy(study)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141C2E] hover:bg-[#FF004F] text-slate-200 hover:text-white text-xs font-bold border border-[#2B3A54] hover:border-[#FF004F] transition-colors"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Modal */}
      {selectedStudy && (
        <CaseStudyModal
          study={selectedStudy}
          onClose={handleCloseModal}
          onRequestProposal={handleRequestProposal}
        />
      )}
    </div>
  );
}

export default React.memo(CaseStudiesClient);
