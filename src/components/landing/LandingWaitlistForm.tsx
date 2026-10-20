"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Copy, Check, MessageSquare, Loader2, Sparkles, ShieldCheck } from "lucide-react";

type RoleType = "brand" | "agency" | "fleet";

interface WaitlistResult {
  referenceNumber: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

export default function LandingWaitlistForm() {
  const [role, setRole] = useState<RoleType>("brand");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState<WaitlistResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in your name and email.");
      return;
    }
    setLoading(true);
    setError("");

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company:
        company.trim() ||
        (role === "fleet" ? "Fleet Partner" : role === "agency" ? "Agency Partner" : "Brand Partner"),
      role,
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setResult({
        referenceNumber: data.referenceNumber || `AM-WL-${Math.floor(1000 + Math.random() * 9000)}`,
        name: payload.name,
        email: payload.email,
        company: payload.company,
        role: payload.role,
      });
      setDone(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Network error. Please try again or tap WhatsApp below."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyRef = () => {
    if (!result?.referenceNumber) return;
    navigator.clipboard.writeText(result.referenceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setCompany("");
    setDone(false);
    setResult(null);
    setError("");
  };

  const ROLES: { id: RoleType; label: string; sub: string }[] = [
    { id: "brand", label: "Brand", sub: "I want to advertise" },
    { id: "agency", label: "Agency", sub: "I buy media for clients" },
    { id: "fleet", label: "Fleet Operator", sub: "I own buses" },
  ];

  const waMessage = result
    ? `Hello Accelerate Media! I just joined the Phase 1 waitlist (Ref: ${result.referenceNumber}) for ${result.company}. I'd like to fast-track my early access slot.`
    : `Hello Accelerate Media! I'd like to join the Phase 1 early access waitlist.`;

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="join" className="py-24 md:py-32 bg-[#050810] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#FF004F]/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto px-6 sm:px-8">
        {done && result ? (
          /* ── SUCCESS STATE WITH AUDITABLE RECEIPT ── */
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            {/* Header Badge */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                Waitlist Spot Confirmed
              </div>
              <h2
                className="text-3xl sm:text-4xl font-black text-white tracking-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                You&apos;re officially on the list!
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
                Your Phase 1 early access spot has been reserved. Keep your reference code handy for launch perks.
              </p>
            </div>

            {/* Confirmation Card */}
            <div className="rounded-2xl bg-[#0A0F1C] border border-white/10 p-6 sm:p-7 space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block">
                    Confirmation Code
                  </span>
                  <span
                    className="text-2xl font-black text-white font-mono tracking-wider flex items-center gap-2 mt-0.5"
                    style={{ fontFamily: "Montserrat, monospace" }}
                  >
                    {result.referenceNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs text-slate-300 transition-colors"
                  title="Copy reference code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Submitted Details Summary */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Applicant</span>
                  <span className="text-white font-semibold truncate block mt-0.5">{result.name}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Role</span>
                  <span className="text-[#FF004F] font-bold uppercase truncate block mt-0.5">{result.role}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Organization</span>
                  <span className="text-white font-semibold truncate block mt-0.5">{result.company}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Status</span>
                  <span className="text-emerald-400 font-semibold truncate block mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Priority Active
                  </span>
                </div>
              </div>

              {/* Founding Partner Perks */}
              <div className="pt-2 space-y-2 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                  <span>
                    <strong>Locked-in Pilot Pricing:</strong> 25% launch discount secured for your brand.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                  <span>
                    <strong>Corridor Priority:</strong> First pick of Kigali&apos;s prime Remera &amp; Kimironko routes.
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#050810] font-black text-sm uppercase tracking-wider shadow-lg shadow-[#25D366]/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Fast-Track on WhatsApp (+250 796 883 398)</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white text-xs font-semibold transition-colors text-center"
              >
                Register another brand or team member
              </button>
            </div>
          </div>
        ) : (
          /* ── FORM VIEW ── */
          <div className="space-y-10">
            {/* Header */}
            <div className="text-center space-y-4">
              <span
                className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Join the Waitlist
              </span>
              <h2
                className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Get early access.<br />
                <span className="text-[#FF004F]">Before we launch.</span>
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Founding partners secure locked-in pilot rates, priority route share, and first broadcast slots on Phase 1 launch day.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role selector */}
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                      role === r.id
                        ? "bg-[#FF004F]/10 border-[#FF004F]/60 text-white"
                        : "bg-white/[0.03] border-white/[0.08] text-slate-400 hover:border-white/20"
                    }`}
                  >
                    <span
                      className="text-xs font-black block"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {r.label}
                    </span>
                    <span className="text-[11px] mt-0.5 leading-tight opacity-70">
                      {r.sub}
                    </span>
                  </button>
                ))}
              </div>

              {/* Fields */}
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border border-white/[0.10] focus:border-[#FF004F]/60 focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                  required
                />
                <input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border border-white/[0.10] focus:border-[#FF004F]/60 focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                  required
                />
                <input
                  type="text"
                  placeholder={
                    role === "fleet"
                      ? "Fleet or transport company name"
                      : role === "agency"
                      ? "Agency name"
                      : "Brand or company name"
                  }
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border border-white/[0.10] focus:border-[#FF004F]/60 focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                />
              </div>

              {/* Error Banner with WhatsApp Fallback */}
              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 space-y-1.5">
                  <p className="font-semibold">{error}</p>
                  <p className="text-slate-400">
                    If this persists,{" "}
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline font-bold hover:text-red-200"
                    >
                      tap here to message us on WhatsApp
                    </a>{" "}
                    to secure your spot immediately.
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-[#FF004F]/30 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60 cursor-pointer"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Reserving your spot...</span>
                  </div>
                ) : (
                  <>
                    <span>Secure My Spot</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* WhatsApp direct link */}
              <p className="text-center text-xs text-slate-500">
                Prefer direct WhatsApp?{" "}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF004F] hover:underline font-semibold"
                >
                  Chat with Julius (+250 796 883 398)
                </a>
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
