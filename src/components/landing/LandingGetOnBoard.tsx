"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Loader2,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  MapPin,
  ChevronDown,
} from "lucide-react";

export default function LandingGetOnBoard() {
  const [form, setForm] = useState({
    firstName: "",
    surname: "",
    companyName: "",
    email: "",
    phone: "",
    fleetSize: "25 Buses (Core Corridors)",
    service: "Brand Awareness",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [optInNews, setOptInNews] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      setError("Please check the box to agree to the Privacy Policy and Terms of Use.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const fullName = `${form.firstName} ${form.surname}`.trim();
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName: form.companyName,
          email: form.email,
          phone: form.phone,
          industry: "Transit Advertising",
          service: form.service,
          message: `[Target Fleet: ${form.fleetSize}] ${form.message || "Requesting campaign rate card and corridor availability."}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again or chat with us on WhatsApp.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or reach out on WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="get-on-board" className="py-24 md:py-36 bg-[#060913] relative overflow-hidden">
      
      {/* ─── Global Media Signature: Ambient Cyan & Magenta Gradient Mesh ─── */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.12)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,122,0.13)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header: "Every great campaign starts with a conversation" ─── */}
        <div id="inquiry-form-container" className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-sm border border-white/15 shadow-sm text-white text-[11px] font-black uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF004F] shadow-[0_0_8px_#FF004F]" />
            <span>Get On Board</span>
          </div>

          <h2
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[1.02] drop-shadow-sm"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Every Great Campaign Starts With A Conversation
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Send us a message and find out more about advertising with Accelerate Media across Kigali.
          </p>
        </div>

        {/* ─── Global Media Contact Div: Clean, Curving Luxury Form Card (Image 2) ─── */}
        <div className="rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-b from-[#0E1426]/95 to-[#090D1A]/95 backdrop-blur-xl border border-white/12 p-8 sm:p-14 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] space-y-10">
          
          {success ? (
            <div className="text-center py-16 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3
                className="text-3xl sm:text-4xl font-black text-white uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Thank You for Getting in Touch
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                Your message has been delivered to our commercial media planning team. We will review your target corridor objectives and respond with a customized proposal within 24 hours.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-8 py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all duration-300"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {error && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
                  {error}
                </div>
              )}

              {/* Row 1: First Name & Surname (Matching Image 2 exact form fields) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    First Name <span className="text-[#FF004F]">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="e.g. Eric"
                    className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="surname" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    Surname <span className="text-[#FF004F]">*</span>
                  </label>
                  <input
                    type="text"
                    id="surname"
                    name="surname"
                    required
                    value={form.surname}
                    onChange={handleChange}
                    placeholder="e.g. Mugisha"
                    className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out"
                  />
                </div>
              </div>

              {/* Row 2: Company & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="companyName" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    Company / Organization <span className="text-[#FF004F]">*</span>
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Your Company / Brand Name"
                    className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    Business Email <span className="text-[#FF004F]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.rw"
                    className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out"
                  />
                </div>
              </div>

              {/* Row 3: Phone & Fleet Scale */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    Phone / WhatsApp <span className="text-[#FF004F]">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+250 796 883 398"
                    className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="fleetSize" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                    Target Fleet Scale
                  </label>
                  <div className="relative">
                    <select
                      id="fleetSize"
                      name="fleetSize"
                      value={form.fleetSize}
                      onChange={handleChange}
                      className="w-full px-5 py-4 pr-12 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out cursor-pointer appearance-none"
                    >
                      <option value="10 Buses (Corridor Starter)">10 Buses (Corridor Starter)</option>
                      <option value="25 Buses (Core Corridors)">25 Buses (Core Corridors)</option>
                      <option value="50+ Buses (Kigali Dominance)">50+ Buses (Kigali Dominance)</option>
                      <option value="Custom Enterprise Allocation">Custom Enterprise Allocation</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 4: Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-black text-slate-200 uppercase tracking-wider block cursor-pointer">
                  How can we help? (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your campaign goals, target flight dates, or preferred transit routes..."
                  className="w-full px-5 py-4 rounded-xl sm:rounded-2xl bg-[#050811]/90 hover:bg-[#070B16] border border-white/10 hover:border-white/20 text-white text-sm placeholder:text-slate-500 shadow-inner focus:outline-none focus:border-[#FF004F] focus:ring-2 focus:ring-[#FF004F]/20 transition-all duration-200 ease-in-out resize-none"
                />
              </div>

              {/* ─── Global Media Agreement Checkboxes ─── */}
              <div className="space-y-3 pt-2 pb-1">
                <label htmlFor="agreeTerms" className="flex items-start gap-3 cursor-pointer group select-none">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    required
                    className="mt-0.5 w-4 h-4 rounded border-white/20 bg-[#060A14] text-[#FF004F] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#FF004F]"
                  />
                  <span className="text-xs text-slate-300 leading-relaxed font-normal">
                    I have read and agree to the{" "}
                    <span className="underline underline-offset-2 hover:text-white transition-colors cursor-pointer">
                      Privacy Policy
                    </span>{" "}
                    and the{" "}
                    <span className="underline underline-offset-2 hover:text-white transition-colors cursor-pointer">
                      Terms of Use
                    </span>
                  </span>
                </label>

                <label htmlFor="optInNews" className="flex items-start gap-3 cursor-pointer group select-none">
                  <input
                    type="checkbox"
                    id="optInNews"
                    checked={optInNews}
                    onChange={(e) => setOptInNews(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-white/20 bg-[#060A14] text-[#FF004F] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#FF004F]"
                  />
                  <span className="text-xs text-slate-300 leading-relaxed font-normal">
                    Please tick if you want to be first to hear about news, special promotions and offers by email from us.
                  </span>
                </label>
              </div>

              {/* Submit Button (Global Media Style Solid Pill) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-4 rounded-full bg-white hover:bg-[#FF004F] text-slate-950 hover:text-white font-black text-xs uppercase tracking-wider shadow-[0_10px_30px_-5px_rgba(255,255,255,0.2)] hover:shadow-[0_14px_35px_-5px_rgba(255,0,79,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send your message</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>24-Hour Executive Response Guaranteed</span>
                </div>
              </div>

            </form>
          )}

          {/* Direct channels footer inside the card */}
          <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-300">
            {/* Commercial Headquarters */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] hover:border-white/15 transition-all duration-200 ease-in-out">
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 shadow-sm flex items-center justify-center text-[#FF004F] shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">HQ Address</div>
                <div className="font-bold text-white leading-snug">P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda</div>
              </div>
            </div>

            <a
              href="tel:+250796883398"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/15 hover:text-white hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
            >
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 shadow-sm flex items-center justify-center text-[#FF004F] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Call Us Direct</div>
                <div className="font-bold text-white">+250 796 883 398</div>
              </div>
            </a>

            <a
              href="mailto:info@acceleratemedia.rw"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/15 hover:text-white hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
            >
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 shadow-sm flex items-center justify-center text-[#FF004F] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Media Desk</div>
                <div className="font-bold text-white">info@acceleratemedia.rw</div>
              </div>
            </a>

            <a
              href="https://wa.me/250796883398"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-500/[0.04] hover:bg-emerald-500/[0.09] border border-emerald-500/15 hover:border-emerald-500/35 text-emerald-400 hover:text-emerald-300 hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 shadow-sm flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">WhatsApp Quick Chat</div>
                <div className="font-bold">+250 796 883 398</div>
              </div>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
