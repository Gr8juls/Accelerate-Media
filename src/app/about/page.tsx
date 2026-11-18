import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import { COMPANY_PROFILE } from "@/data/companyData";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Accelerate Media Rwanda | Rwanda's In-Bus Digital Advertising Pioneer",
  description:
    "Learn about Accelerate Media Rwanda — our story, mission, core values, leadership team, and why leading Rwandan institutions choose us for transit advertising.",
  openGraph: {
    title: "About Accelerate Media Rwanda",
    description: "Rwanda's first in-bus digital advertising network. Meet the team behind the screens.",
    url: "https://acceleratemedia.rw/about",
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      {/* Page Header */}
      <section className="pt-24 sm:pt-28 pb-12 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              Company Profile
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              About Accelerate Media Rwanda
            </h1>
            <p className="text-base text-slate-400 leading-relaxed">
              Pioneering digital transit media across Rwanda since {COMPANY_PROFILE.story.foundedYear}. Connecting enterprise brands with commuters on Rwanda&apos;s most travelled intercity routes.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">Our Story</h2>
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {COMPANY_PROFILE.story.narrative.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <span className="text-xs font-bold text-[#FF004F] uppercase tracking-wider">Our Vision</span>
              <p className="text-sm text-slate-300 leading-relaxed">{COMPANY_PROFILE.vision}</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Our Mission</span>
              <p className="text-sm text-slate-300 leading-relaxed">{COMPANY_PROFILE.mission}</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{COMPANY_PROFILE.legalRegistration}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Founded {COMPANY_PROFILE.story.foundedYear} — Kigali, Rwanda</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-[#070A14] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">Core Values</h2>
            <p className="text-sm text-slate-400">The operating principles that guide every business decision and client relationship.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {COMPANY_PROFILE.coreValues.map((val, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-black text-[#FF004F] text-lg">{val.code}</span>
                  <h3 className="text-lg font-bold text-white font-heading">{val.title}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{val.description}</p>
                <div className="text-xs text-[#FF004F] font-semibold italic">{val.principle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">Executive Leadership</h2>
            <p className="text-sm text-slate-400">Experienced operators in media, technology, and African commercial markets.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_PROFILE.leadership.map((member, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#182338] border-2 border-[#2B3A54] flex items-center justify-center text-white font-heading font-extrabold text-xl">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-heading">{member.name}</h3>
                    <p className="text-xs text-[#FF004F] font-semibold mt-0.5">{member.role}</p>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{member.bio}</p>
                </div>
                <div className="pt-3 border-t border-[#1E273D] text-[11px] text-slate-400">
                  {member.credentials}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Brands Work With Us */}
      <section className="py-16 bg-[#070A14] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading text-center">
            Why Leading Brands Choose Accelerate Media
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_PROFILE.whyBrandsWorkWithUs.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] text-center space-y-2">
                <div className="text-3xl font-extrabold text-[#FF004F] font-heading">{item.stat}</div>
                <div className="text-sm font-bold text-white font-heading">{item.label}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-500 italic">
            * Figures marked &ldquo;Est.&rdquo; are projected estimates based on fleet capacity. They are not independently audited or guaranteed.
          </p>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading text-center">What Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_PROFILE.clientTestimonials.map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#0D1424] border border-[#232F46] flex flex-col justify-between space-y-4">
                <p className="text-sm text-slate-300 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="pt-3 border-t border-[#1E273D] text-xs">
                  <div className="font-bold text-white">{t.author}</div>
                  <div className="text-slate-400">{t.role}, {t.organization}</div>
                  <div className="text-[10px] text-[#FF004F] font-mono mt-1">{t.verifiedFlight}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
