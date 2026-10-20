"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, HelpCircle, Sparkles, CheckCircle2 } from "lucide-react";

interface FAQItem {
  id: string;
  category: "all" | "launch" | "routes" | "specs" | "pricing";
  question: string;
  answer: string;
  highlight?: string;
  actionText?: string;
  actionHref?: string;
}

const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "launch", label: "Launch & Timing" },
  { id: "routes", label: "Kigali Routes & Reach" },
  { id: "specs", label: "Formats & Tech Specs" },
  { id: "pricing", label: "Pilot Rates & Booking" },
];

const FAQS: FAQItem[] = [
  {
    id: "when-launch",
    category: "launch",
    question: "When does the Accelerate Media screen network officially launch?",
    answer:
      "We are rolling out across Kigali's primary transit corridors in phased tranches. Like any major public infrastructure rollout, a date we miss is worse than no date at all. Joining our early advertiser waitlist is how you find out the exact week slots open, with first priority on prime route packages before public release.",
    highlight: "Waitlist members receive first notification and priority scheduling the week we go live.",
    actionText: "Join early waitlist",
    actionHref: "#enquire",
  },
  {
    id: "early-booking",
    category: "pricing",
    question: "Can our brand reserve advertising slots or pilot discounts today?",
    answer:
      "Yes. We are onboarding a select cohort of Founding Brand Partners for our Phase 1 deployment. Early partners secure grandfathered introductory rates, guaranteed peak-hour loop share (up to 480 broadcast plays per day per screen), and dedicated pre-launch testing of your video creatives on our physical hardware.",
    highlight: "Founding Brand Partners receive locked introductory rates and guaranteed loop frequency.",
    actionText: "Request pilot rate card",
    actionHref: "#enquire",
  },
  {
    id: "routes-coverage",
    category: "routes",
    question: "Which bus routes and transit hubs in Kigali will be active first?",
    answer:
      "Phase 1 prioritizes Kigali's highest-density economic arteries: Nyabugogo Hub, Downtown CBD, Remera, Airport Road, Kicukiro, and Kimironko. These lines carry over 450,000+ daily commuter trips with an average captive dwell time of 45 to 75 minutes per passenger.",
    highlight: "Phase 1 routes capture over 450,000+ daily commuter trips with 45–75 min dwell times.",
    actionText: "View network coverage",
    actionHref: "#network",
  },
  {
    id: "proof-of-play",
    category: "specs",
    question: "How will we verify proof of play and audience exposure?",
    answer:
      "Every screen is connected to our cloud broadcast network with automated GPS timestamping and real-time telemetry logs. Advertisers receive audit-ready proof-of-play reports showing exact broadcast times, vehicle routes, and estimated commuter impression counts—leaving zero room for guesswork.",
    highlight: "Audit-ready telemetry reports with exact play counts, route timestamps, and verified reach.",
  },
  {
    id: "ad-formats",
    category: "specs",
    question: "What ad formats, resolutions, and video lengths do you support?",
    answer:
      "Our 1080p full-HD transit screens support 10-second, 15-second, and 30-second video spots (MP4 / H.264), dynamic motion graphics, and split-screen ticker takeovers with high-contrast scannable QR codes. If you only have raw assets or TV spots, our creative production studio in Kigali can adapt them to our exact transit display specifications.",
    highlight: "1080p Full-HD video (10s, 15s, 30s) + scannable QR codes. Full creative adaptation support in Kigali.",
  },
  {
    id: "why-in-bus",
    category: "routes",
    question: "How does in-bus transit advertising compare to outdoor billboards and social media in Rwanda?",
    answer:
      "A roadside billboard in Kigali gets only 2 to 3 seconds of fleeting glance time, and over 80% of social media feeds are swiped past in under 2 seconds. In-bus digital displays command 45 to 120 minutes of seated, captive commuter attention with zero ad-blockers, zero skip buttons, and verified daily brand recall.",
    highlight: "Captive audience seated for 45–120 minutes with 0% skip rate and non-fragmented attention.",
  },
  {
    id: "payment-methods",
    category: "pricing",
    question: "How do payments work, and do you accept local mobile money?",
    answer:
      "We accept corporate bank transfers, MTN MoMo for Business, and Airtel Money for Business. Invoices are completely transparent with zero hidden equipment or distribution fees—the package price named on your approved booking schedule is the exact price you are billed.",
    highlight: "Pay with MTN MoMo, Airtel Money, or direct corporate bank wire. No hidden tech fees.",
  },
  {
    id: "hardware-demo",
    category: "launch",
    question: "Can we schedule a physical demonstration of the screens before committing?",
    answer:
      "Absolutely. We invite brand managers, media directors, and agency planners to our Kigali office for a live hardware demonstration. We can also simulate how your video creative will look and sound inside a commuter cabin.",
    highlight: "Book a live hardware simulation with your own brand creative at our Kigali office.",
    actionText: "Book hardware demo",
    actionHref: "https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20would%20like%20to%20schedule%20a%20hardware%20screen%20demonstration.",
  },
];

export default function LandingFAQ() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "when-launch": true, // First question open by default for immediate engagement
  });

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFaqs =
    activeCategory === "all"
      ? FAQS
      : FAQS.filter((faq) => faq.category === activeCategory);

  return (
    <section
      id="faq"
      className="py-24 md:py-32 bg-[#050810] relative overflow-hidden select-none border-t border-white/[0.08]"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF004F]/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-[350px] h-[350px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 space-y-12">
        {/* Header — Rushcart-inspired Eyebrow + Statement Headline */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] text-xs font-black uppercase tracking-[0.2em]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Questions & Answers</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            The things advertisers ask.
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Honest answers about our Kigali rollout, founding advertiser slots, and hardware deployment before we switch the network on.
          </p>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
          {FAQ_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`faq-tab-${cat.id}`}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#FF004F] text-white shadow-lg shadow-[#FF004F]/30 scale-[1.02]"
                    : "bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"
                }`}
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Accordion List — Rushcart Accordion Pattern */}
        <div className="space-y-3 pt-4">
          {filteredFaqs.map((faq) => {
            const isOpen = !!openIds[faq.id];
            return (
              <div
                key={faq.id}
                id={`faq-card-${faq.id}`}
                className={`rounded-[18px] transition-all duration-300 border ${
                  isOpen
                    ? "bg-[#0A0F1C] border-[#FF004F]/40 shadow-xl shadow-black/60"
                    : "bg-[#080C16] border-white/[0.08] hover:border-white/20 hover:bg-[#0A0F1C]/70"
                }`}
              >
                {/* Question / Summary Trigger */}
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex items-center justify-between text-left p-6 sm:p-7 gap-4 cursor-pointer group"
                >
                  <span
                    className={`text-base sm:text-lg font-bold tracking-tight transition-colors duration-200 leading-snug ${
                      isOpen ? "text-white" : "text-slate-200 group-hover:text-white"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {faq.question}
                  </span>

                  {/* Rushcart + / x Toggle Icon drawn with pure geometry */}
                  <div
                    className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#FF004F] text-white rotate-45 shadow-md shadow-[#FF004F]/40"
                        : "bg-white/[0.06] text-slate-400 group-hover:text-white group-hover:bg-white/[0.12] rotate-0"
                    }`}
                    aria-hidden="true"
                  >
                    {/* Centered cross icon */}
                    <svg
                      className="w-4 h-4 fill-none stroke-current"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>

                {/* Animated Answer Box */}
                <div
                  id={`faq-answer-${faq.id}`}
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-7 sm:px-7 sm:pb-8 pt-0 space-y-4">
                    <div className="h-px w-full bg-white/[0.06] mb-4" />

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-[72ch]">
                      {faq.answer}
                    </p>

                    {faq.highlight && (
                      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FF004F]/[0.06] border border-[#FF004F]/15 text-slate-300 text-xs sm:text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#FF004F] shrink-0 mt-0.5" />
                        <span>{faq.highlight}</span>
                      </div>
                    )}

                    {faq.actionText && faq.actionHref && (
                      <div className="pt-2">
                        <a
                          href={faq.actionHref}
                          className="inline-flex items-center gap-2 text-xs font-bold text-[#FF004F] hover:text-white transition-colors group/link"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          <span>{faq.actionText}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Ask / Quick Contact Strip (Rushcart Footer Teaser Style) */}
        <div className="p-7 sm:p-8 rounded-[22px] bg-gradient-to-r from-[#0e1424] via-[#0A0F1C] to-[#080C16] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3
              className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <Sparkles className="w-4 h-4 text-[#FF004F]" />
              Have a question about a specific route or fleet?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm">
              Our commercial planning team is based in Kigali and ready to assist your media desk.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              id="faq-whatsapp-cta"
              href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20have%20a%20question%20about%20your%20upcoming%20network."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-bold transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              id="faq-enquiry-cta"
              href="#enquiry"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white text-xs font-black tracking-wide shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Ask Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
