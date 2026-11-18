import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import ContactForm from "@/components/common/ContactForm";
import { COMPANY_PROFILE } from "@/data/companyData";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Building2,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Corporate RFP | Accelerate Media Rwanda",
  description:
    "Get in touch with Accelerate Media Rwanda. HQ address: P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda. Request a campaign proposal, discuss fleet partnerships, or schedule an executive consultation.",
  openGraph: {
    title: "Contact Accelerate Media Rwanda",
    description: "Corporate headquarters and RFP desk for Rwanda's premier transit advertising network.",
    url: "https://acceleratemedia.rw/contact",
  },
};

export default function ContactPage() {
  const hq = COMPANY_PROFILE.headquarters;

  return (
    <PageShell>
      {/* Page Header */}
      <section className="relative pt-24 sm:pt-28 pb-14 bg-gradient-to-b from-[#0A0F1C] via-[#0E1526] to-[#0A0F1C] border-b border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF004F] text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              Corporate Communications
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Headquarters &amp; Commercial Inquiries</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-[1.12]">
              Connect with Our <span className="text-[#FF004F]">Enterprise Media Desk</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Whether you are an enterprise brand manager preparing a quarterly campaign brief, an advertising agency requesting rate cards, or a bus fleet operator exploring network integration — our leadership team is at your disposal.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Details Left, Form Right */}
      <section className="py-16 bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: HQ Details & Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-white font-heading">
                  Kigali Commercial Headquarters
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Located at P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda. Visits by corporate brand teams and agency partners are welcomed by prior appointment.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Physical Address */}
                <div className="p-5 rounded-2xl bg-[#0D1424] border border-[#232F46] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/30 flex items-center justify-center text-[#FF004F] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                      Physical Location
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {hq.building}
                    </div>
                    <div className="text-xs text-slate-400">
                      {hq.street}, {hq.city} • {hq.poBox}
                    </div>
                  </div>
                </div>

                {/* Direct Telephone */}
                <div className="p-5 rounded-2xl bg-[#0D1424] border border-[#232F46] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                      Telephone & WhatsApp
                    </div>
                    <div className="text-sm font-semibold text-white font-mono">
                      <a href={`tel:${hq.phone}`} className="hover:text-[#FF004F] transition-colors">
                        {hq.phone}
                      </a>
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      Alternative: {hq.phoneSecondary}
                    </div>
                  </div>
                </div>

                {/* Corporate Emails */}
                <div className="p-5 rounded-2xl bg-[#0D1424] border border-[#232F46] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                      Electronic Mail
                    </div>
                    <div className="text-sm font-semibold text-white">
                      <a href={`mailto:${hq.email}`} className="hover:text-[#FF004F] transition-colors">
                        {hq.email}
                      </a>
                    </div>
                    <div className="text-xs text-slate-400">
                      Proposals Desk: <a href={`mailto:${hq.rfpEmail}`} className="text-slate-300 hover:text-white underline">{hq.rfpEmail}</a>
                    </div>
                  </div>
                </div>

                {/* Operational Hours */}
                <div className="p-5 rounded-2xl bg-[#0D1424] border border-[#232F46] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                      Hours of Operation
                    </div>
                    <div className="text-xs text-slate-300">
                      {hq.workingHours}
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Action */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    Instant Executive WhatsApp
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Direct channel with our Commercial Director.
                  </p>
                </div>
                <a
                  href={`https://wa.me/250796883398?text=${encodeURIComponent("Hello Accelerate Media Rwanda. I would like to inquire about advertising opportunities for our brand.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md transition-colors shrink-0"
                >
                  Message Desk
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white font-heading">
                  Submit a Media Brief or Inquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Fill in your requirements below. Our commercial team will respond with a tailored media recommendation within 24 hours.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Registration & Compliance Strip */}
      <section className="py-12 bg-[#080C16] border-t border-[#1E273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{COMPANY_PROFILE.name} • {COMPANY_PROFILE.legalRegistration}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>RURA Advertising Compliant</span>
            <span>•</span>
            <span>Rwanda Revenue Authority (RRA) Tax Compliant</span>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
