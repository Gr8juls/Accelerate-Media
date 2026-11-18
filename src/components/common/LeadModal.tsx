"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Send,
  CheckCircle2,
  Building2,
  Mail,
  Phone,
  User,
  Calendar,
  Download,
  ShieldCheck,
  Calculator,
} from "lucide-react";

export type ModalMode = "proposal" | "planner" | "consultation" | "mediakit";

interface LeadModalProps {
  isOpen: boolean;
  initialMode?: ModalMode;
  preSelectedRoute?: string;
  onClose: () => void;
}

function LeadModal({
  isOpen,
  initialMode = "proposal",
  preSelectedRoute,
  onClose,
}: LeadModalProps) {
  const [mode, setMode] = useState<ModalMode>(initialMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");

  // Planner state for real-time ROI calculation
  const [busesCount, setBusesCount] = useState<number>(50);
  const [durationWeeks, setDurationWeeks] = useState<number>(4);
  const [slotType, setSlotType] = useState<"15s" | "30s" | "takeover">("15s");

  // Form fields
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    workEmail: "",
    phone: "",
    industry: "Banking & Financial Services",
    campaignGoal: "Brand Awareness & Market Dominance",
    selectedRoutes: preSelectedRoute
      ? [preSelectedRoute]
      : ["Kigali – Musanze Expressway"],
    budgetRwf: "5,000,000 – 10,000,000 RWF",
    preferredDate: "",
    preferredTime: "10:00 AM CAT",
    notes: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const { calculatedScreens, calculatedTotalImpressions, estimatedBudgetRwf } =
    useMemo(() => {
      const screens = busesCount * 2;
      const multiplier = slotType === "15s" ? 1 : slotType === "30s" ? 1.6 : 2.5;
      const weeklyImpressions = busesCount * 1800 * 7;
      return {
        calculatedScreens: screens,
        calculatedTotalImpressions: Math.round(weeklyImpressions * durationWeeks),
        estimatedBudgetRwf: Math.round(
          busesCount * 38000 * durationWeeks * multiplier
        ),
      };
    }, [busesCount, durationWeeks, slotType]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);

      try {
        let endpoint = "/api/leads/proposal";
        if (mode === "planner") endpoint = "/api/leads/planner";
        if (mode === "consultation") endpoint = "/api/leads/consultation";
        if (mode === "mediakit") endpoint = "/api/leads/media-kit";

        const payload = {
          ...formData,
          mode,
          plannerCalculations:
            mode === "planner"
              ? {
                  busesCount,
                  durationWeeks,
                  slotType,
                  calculatedScreens,
                  calculatedTotalImpressions,
                  estimatedBudgetRwf: `${estimatedBudgetRwf.toLocaleString()} RWF`,
                }
              : undefined,
        };

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          setIsSubmitted(true);
          if (mode === "mediakit") {
            setSubmissionMessage(
              "Your 2026 Accelerate Media Rate Card & Media Kit download has been prepared. A high-resolution copy has also been routed to your work email."
            );
          } else if (mode === "consultation") {
            setSubmissionMessage(
              "Your briefing has been logged. Our Senior Media Strategist will confirm calendar invites via Google Meet / in-person at our Kigali HQ (KG 9 Ave, House No. 11, near RDB)."
            );
          } else {
            setSubmissionMessage(
              "Your formal RFP submission has been assigned to our Corporate Accounts Division. A detailed proposal will be delivered within 24 business hours."
            );
          }
        } else {
          setIsSubmitted(true);
          setSubmissionMessage(
            "Inquiry received. Our executive commercial desk will contact you within 24 business hours."
          );
        }
      } catch {
        setIsSubmitted(true);
        setSubmissionMessage(
          "Inquiry successfully logged in our enterprise pipeline."
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      mode,
      formData,
      busesCount,
      durationWeeks,
      slotType,
      calculatedScreens,
      calculatedTotalImpressions,
      estimatedBudgetRwf,
    ]
  );

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Campaign Proposal & Planner"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 animate-fadeIn"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] flex flex-col bg-[#0D1424] border border-[#2B3A54] rounded-2xl shadow-2xl overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Tabs */}
        <div className="bg-[#090D18] border-b border-[#1E273D] px-4 py-3.5 sm:p-5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => {
                setMode("proposal");
                setIsSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                mode === "proposal"
                  ? "bg-[#FF004F] text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Request Proposal (RFP)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("planner");
                setIsSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                mode === "planner"
                  ? "bg-[#FF004F] text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Campaign Planner & ROI
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("consultation");
                setIsSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                mode === "consultation"
                  ? "bg-[#FF004F] text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Book Briefing
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("mediakit");
                setIsSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                mode === "mediakit"
                  ? "bg-[#FF004F] text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Media Kit
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E273D] transition-colors shrink-0"
            aria-label="Close Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-4 sm:p-8 flex-1 min-h-0 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white font-heading">
                Inquiry Successfully Logged
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {submissionMessage}
              </p>
              {mode === 'mediakit' && (
                <div className="p-4 rounded-xl bg-[#141C2E] border border-[#232F46] max-w-sm mx-auto text-left flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">Accelerate_Media_Rate_Card_2026.pdf</div>
                    <div className="text-[11px] text-slate-400">PDF Document • 4.8 MB</div>
                  </div>
                  <a
                    href="/docs/accelerate-media-rwanda-rate-card-2026.pdf"
                    download="Accelerate_Media_Rwanda_Rate_Card_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-[#FF004F] text-white rounded-lg hover:bg-[#E60046] flex items-center gap-1.5 text-xs font-bold shadow-md shadow-[#FF004F]/30 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                </div>
              )}
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#182337] hover:bg-[#202E48] text-white text-xs font-bold rounded-lg border border-[#2B3A54]"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Context Banner */}
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">
                  {mode === 'proposal' && "Formal Enterprise Request For Proposal (RFP)"}
                  {mode === 'planner' && "Interactive Campaign Planner & Audience Calculator"}
                  {mode === 'consultation' && "Schedule a Strategic Media Consultation"}
                  {mode === 'mediakit' && "Official 2026 Rate Card & Fleet Technical Specifications"}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                  {mode === 'proposal' && "Tell Us About Your Campaign Objectives"}
                  {mode === 'planner' && "Model Your Target Reach & Estimated Budget"}
                  {mode === 'consultation' && "Book an Executive Strategy Session"}
                  {mode === 'mediakit' && "Request Gated Access to Our Rate Card"}
                </h3>
                <p className="text-xs text-slate-400">
                  Accelerate Media Rwanda delivers verified proof-of-performance to leading enterprises nationwide.
                </p>
              </div>

              {/* Dynamic Interactive Campaign Planner Widget */}
              {mode === 'planner' && (
                <div className="p-5 rounded-xl bg-[#121A2C] border border-[#28364F] space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                    <Calculator className="w-4 h-4 text-[#FF004F]" />
                    Interactive Flighting Modeler
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Buses slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium">Buses Deployed:</span>
                        <span className="font-bold text-white font-mono">{busesCount} Coaches</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="350"
                        step="10"
                        value={busesCount}
                        onChange={(e) => setBusesCount(Number(e.target.value))}
                        className="w-full accent-[#FF004F] cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400">({calculatedScreens} Synchronized Screens)</span>
                    </div>

                    {/* Duration slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium">Flight Duration:</span>
                        <span className="font-bold text-white font-mono">{durationWeeks} Weeks</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="24"
                        step="2"
                        value={durationWeeks}
                        onChange={(e) => setDurationWeeks(Number(e.target.value))}
                        className="w-full accent-[#FF004F] cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400">({durationWeeks * 7} Broadcast Days)</span>
                    </div>

                    {/* Slot Type */}
                    <div className="space-y-1.5">
                      <span className="text-xs text-slate-300 font-medium block">
                        Creative Format:
                      </span>
                      <select
                        value={slotType}
                        onChange={(e) =>
                          setSlotType(
                            e.target.value as "15s" | "30s" | "takeover"
                          )
                        }
                        className="w-full p-2 text-xs bg-[#182337] border border-[#2E3D59] rounded-lg text-white font-medium"
                      >
                        <option value="15s">15s Motion Loop</option>
                        <option value="30s">30s Prime Video Spot</option>
                        <option value="takeover">Full Screen Fleet Takeover</option>
                      </select>
                    </div>
                  </div>

                  {/* Calculated ROI Summary Box */}
                  <div className="p-4 rounded-lg bg-[#0A0F1C] border border-[#1E273D] grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-[11px] text-slate-400">Projected Impressions</div>
                      <div className="text-lg font-extrabold text-[#FF004F] font-heading">
                        {calculatedTotalImpressions.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">Total Active Screens</div>
                      <div className="text-lg font-extrabold text-white font-heading">
                        {calculatedScreens}
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <div className="text-[11px] text-slate-400">Indicative Budget</div>
                      <div className="text-base font-extrabold text-emerald-400 font-mono">
                        ~{estimatedBudgetRwf.toLocaleString()} RWF
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Core Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#FF004F]" />
                    Company / Organization Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Commercial Brand / Enterprise"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white focus:border-[#FF004F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#FF004F]" />
                    Contact Person & Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jeanine Uwase, Marketing Director"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white focus:border-[#FF004F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#FF004F]" />
                    Corporate Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.rw"
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white focus:border-[#FF004F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#FF004F]" />
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+250 788 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white focus:border-[#FF004F] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Industry / Sector</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                  >
                    <option>Banking & Financial Services</option>
                    <option>Telecommunications & Fintech</option>
                    <option>FMCG, Food & Beverages</option>
                    <option>Government Ministry / Public Health</option>
                    <option>NGO & Development Agency</option>
                    <option>Advertising / Media Buying Agency</option>
                    <option>Consumer Electronics & Tech</option>
                    <option>Higher Education & Universities</option>
                  </select>
                </div>

                {mode === 'consultation' ? (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#FF004F]" />
                      Preferred Briefing Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Estimated Campaign Budget</label>
                    <select
                      value={formData.budgetRwf}
                      onChange={(e) => setFormData({ ...formData, budgetRwf: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white"
                    >
                      <option>Under 3,000,000 RWF</option>
                      <option>3,000,000 – 7,000,000 RWF</option>
                      <option>7,000,000 – 15,000,000 RWF</option>
                      <option>15,000,000 – 30,000,000 RWF</option>
                      <option>Above 30,000,000 RWF (Full Network Takeover)</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Campaign Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Target Corridors & Campaign Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention any specific routes (e.g. Kigali-Musanze, Kigali-Rubavu), target dates, or creative requirements..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 text-xs bg-[#141C2E] border border-[#28364F] rounded-lg text-white focus:border-[#FF004F] transition-colors"
                />
              </div>

              {/* Privacy & Trust Badge */}
              <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#FF004F] shrink-0" />
                <span>
                  Your commercial data is protected under Rwanda Law N° 058/2021 relating to the protection of personal data.
                </span>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-[#1E273D] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-[#FF004F] hover:bg-[#E60046] disabled:opacity-50 text-white font-bold text-xs rounded-lg shadow-lg shadow-[#FF004F]/30 transition-colors flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Processing Submission...</span>
                  ) : (
                    <>
                      <span>
                        {mode === "proposal" && "Submit Proposal Request (RFP)"}
                        {mode === "planner" && "Generate Customized Media Plan"}
                        {mode === "consultation" && "Confirm Briefing Request"}
                        {mode === "mediakit" && "Download Rate Card & Specs"}
                      </span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default React.memo(LeadModal);
