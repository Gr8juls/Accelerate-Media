"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type RoleType = "brand" | "agency" | "fleet";

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27d%20like%20to%20join%20the%20waitlist.`;

export default function LandingWaitlistForm() {
  const [role, setRole] = useState<RoleType>("brand");
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone]     = useState(false);
  const [error, setError]   = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in your name and email.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name.trim(),
          contactName: name.trim(),
          companyName: company.trim() || (role === "fleet" ? "Fleet Operator" : role === "agency" ? "Agency" : "Brand"),
          workEmail: email.trim().toLowerCase(),
          email: email.trim().toLowerCase(),
          industry: role === "fleet" ? "Bus Fleet Partner" : role === "agency" ? "Advertising Agency" : "Brand Advertiser",
          notes: `[Waitlist] Role: ${role.toUpperCase()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setDone(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try WhatsApp below.");
    } finally {
      setLoading(false);
    }
  };

  const ROLES: { id: RoleType; label: string; sub: string }[] = [
    { id: "brand",  label: "Brand",        sub: "I want to advertise"    },
    { id: "agency", label: "Agency",        sub: "I buy media for clients" },
    { id: "fleet",  label: "Fleet Operator", sub: "I own buses"            },
  ];

  return (
    <section id="join" className="py-24 md:py-32 bg-[#050810] border-t border-white/[0.06] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#FF004F]/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto px-6 sm:px-8">

        {done ? (
          /* ── SUCCESS ── */
          <div className="flex flex-col items-center text-center space-y-6 py-16">
            <CheckCircle2 className="w-16 h-16 text-[#FF004F]" />
            <div>
              <h2 className="text-3xl font-black text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                You&apos;re on the list.
              </h2>
              <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                We&apos;ll reach out the moment Phase 1 slots open. Founding partners get first access and locked-in introductory rates.
              </p>
            </div>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.07] border border-white/20 text-white text-sm font-bold hover:bg-white/[0.12] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Chat with us on WhatsApp
            </a>
          </div>
        ) : (
          /* ── FORM ── */
          <div className="space-y-10">

            {/* Header */}
            <div className="text-center space-y-4">
              <span className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Join the Waitlist
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight" style={{ fontFamily: "Montserrat, sans-serif" }}>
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
                    <span className="text-xs font-black block" style={{ fontFamily: "Montserrat, sans-serif" }}>{r.label}</span>
                    <span className="text-[11px] mt-0.5 leading-tight opacity-70">{r.sub}</span>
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
                />
                <input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border border-white/[0.10] focus:border-[#FF004F]/60 focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder={role === "fleet" ? "Fleet or company name" : "Brand or company name"}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A0F1C] border border-white/[0.10] focus:border-[#FF004F]/60 focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-xs text-red-400 px-1">{error}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-[#FF004F]/30 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Secure My Spot</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* WhatsApp fallback */}
              <p className="text-center text-xs text-slate-500">
                Prefer to talk?{" "}
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="text-[#FF004F] hover:underline font-semibold">
                  WhatsApp us directly
                </a>
              </p>

            </form>
          </div>
        )}

      </div>
    </section>
  );
}
