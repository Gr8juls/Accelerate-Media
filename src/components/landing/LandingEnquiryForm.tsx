"use client";

import React, { useState } from "react";
import { ArrowRight, Loader2, CheckCircle2, User, Building2, Mail, Phone, ChevronDown } from "lucide-react";

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27m%20interested%20in%20advertising%20on%20your%20In-Bus%20Digital%20Network.`;

const WA_ICON = (
  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.69.46-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
  </svg>
);

const inputClass =
  "w-full pl-10 pr-4 py-3.5 bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.08] border border-white/[0.10] hover:border-white/20 focus:border-[#FF004F] focus:ring-1 focus:ring-[#FF004F]/30 rounded-xl text-white placeholder-white/25 text-sm transition-all outline-none";

export default function LandingEnquiryForm() {
  const [fullName,    setFullName]    = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email,       setEmail]       = useState("");
  const [phone,       setPhone]       = useState("");
  const [interest,    setInterest]    = useState("");
  const [submitting,  setSubmitting]  = useState(false);
  const [submitted,   setSubmitted]   = useState(false);
  const [errorMsg,    setErrorMsg]    = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !companyName.trim() || !email.trim() || !interest) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName:    fullName.trim(),
          contactName: fullName.trim(),
          companyName: companyName.trim(),
          workEmail:   email.trim().toLowerCase(),
          email:       email.trim().toLowerCase(),
          phone:       phone.trim() || "Not specified",
          industry:    "Transit Advertising",
          notes:       `Campaign Interest: ${interest}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit.");
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred. Try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquire" className="py-24 md:py-32 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-[#FF004F]/6 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: heading */}
          <div className="space-y-8 lg:sticky lg:top-32">
            <div className="space-y-5">
              <span
                className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Get In Touch
              </span>
              <h2
                className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-[0.92]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Ready to<br />
                <span className="text-[#FF004F]">advertise?</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-md">
                Fill in the form or reach us directly on WhatsApp. 
                We respond within one business day.
              </p>
            </div>

            {/* Prefer WhatsApp */}
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-4">
              <div className="text-sm font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Prefer WhatsApp?
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Chat directly with our team. Fastest way to get rates and availability.
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {WA_ICON}
                WhatsApp Us Now
              </a>
            </div>

            {/* Contact details */}
            <div className="space-y-3 text-sm text-slate-400">
              <div><span className="text-white font-semibold">Email:</span> hello@acceleratemedia.rw</div>
              <div><span className="text-white font-semibold">Phone:</span> +250 796 883 398</div>
              <div><span className="text-white font-semibold">Location:</span> Kigali, Rwanda</div>
            </div>
          </div>

          {/* Right: form */}
          <div className="w-full">
            {submitted ? (
              <div className="p-10 rounded-3xl bg-[#0A0F1C] border border-white/10 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "Montserrat, sans-serif" }}>Enquiry Received</h3>
                  <p className="text-slate-300 text-sm">We&apos;ll be in touch with <strong>{fullName}</strong> at <strong>{companyName}</strong> shortly.</p>
                </div>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm uppercase tracking-wider transition-all"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {WA_ICON}
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-[#0A0F1C] border border-white/[0.08] shadow-2xl shadow-black/60 space-y-5">
                <div className="mb-2">
                  <h3 className="text-2xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>Send an enquiry.</h3>
                  <p className="text-xs text-slate-500 mt-1.5">We respond within one business day.</p>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="relative">
                    <User className="w-4 h-4 text-white/25 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-white/25 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Company / Brand *"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-white/25 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-white/25 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="relative">
                    <select
                      required
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className={`${inputClass} appearance-none cursor-pointer pr-10`}
                    >
                      <option value="" disabled className="text-slate-400 bg-[#0A0F1C]">Campaign type *</option>
                      <option value="Network-Wide Campaign"  className="bg-[#0A0F1C]">Network-Wide Campaign</option>
                      <option value="Targeted Corridors"     className="bg-[#0A0F1C]">Targeted Corridors</option>
                      <option value="Product Launch"         className="bg-[#0A0F1C]">Product Launch</option>
                      <option value="Brand Awareness"        className="bg-[#0A0F1C]">Brand Awareness</option>
                      <option value="Rate Card Request"      className="bg-[#0A0F1C]">Rate Card / Media Kit</option>
                      <option value="Other"                  className="bg-[#0A0F1C]">Other</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/25 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  id="enquiry-submit-btn"
                  className="w-full py-4 bg-[#FF004F] hover:bg-[#e60046] text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {submitting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></>
                  ) : (
                    <><span>Send Enquiry</span><ArrowRight className="w-4 h-4" /></>
                  )}
                </button>

                <div className="text-center text-xs text-slate-500">
                  Prefer instant response?{" "}
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                    WhatsApp us →
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
