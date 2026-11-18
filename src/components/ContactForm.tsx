"use client";

import React, { useState } from "react";
import { 
  Send, 
  CheckCircle2, 
  Loader2, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  ShieldCheck
} from "lucide-react";

export default function ContactForm() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("Campaign RFP");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          inquiryType,
          message
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit inquiry. Please try again.");
      }
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Network error. Please try again or reach out on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white font-heading">Inquiry Transmitted</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          Thank you, {contactName}. Your communication regarding &ldquo;{inquiryType}&rdquo; has been assigned to our corporate client services desk. An executive will respond to {email} within 24 business hours.
        </p>
        <button
          onClick={() => {
            setSuccess(false);
            setMessage("");
          }}
          className="px-5 py-2 rounded-lg bg-[#1E273D] hover:bg-[#283856] text-white text-xs font-semibold transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-[#0D1424] border border-[#232F46] p-6 lg:p-8 space-y-5 shadow-2xl">
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#FF004F]" />
            Organization Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Bank of Kigali / Agency"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#FF004F]" />
            Contact Person & Title *
          </label>
          <input
            type="text"
            required
            placeholder="Full Name & Role"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            Corporate Email *
          </label>
          <input
            type="email"
            required
            placeholder="name@organization.rw"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            Direct Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            placeholder="+250 78X XXX XXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
          Inquiry Type
        </label>
        <select
          value={inquiryType}
          onChange={(e) => setInquiryType(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs focus:outline-none focus:border-[#FF004F] transition-colors"
        >
          <option value="Campaign RFP">Formal Campaign RFP & Proposal Request</option>
          <option value="Fleet Operator Partnership">Fleet Operator / Bus Company Partnership</option>
          <option value="Agency Partnership">Advertising Agency Rate Card & Agreement</option>
          <option value="Institutional Consultation">Executive In-Person Media Briefing</option>
          <option value="General Inquiry">General Commercial Inquiry</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
          Brief / Specifications (Optional)
        </label>
        <textarea
          rows={4}
          placeholder="Specify campaign flight dates, target routes, target demographic, or any specific operational questions."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#090D18] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors resize-none"
        />
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Enterprise confidentiality strictly honored. Non-disclosure agreements available upon request.</span>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 bg-[#FF004F] hover:bg-[#E60046] disabled:opacity-60 text-white font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-colors text-xs flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Transmitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Direct Corporate Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
