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

const FAQS: FAQItem[] = [
  {
    id: "when-launch",
    category: "launch",
    question: "When does the Accelerate Media screen network officially launch?",
    answer:
      "We are rolling out across Kigali's primary transit corridors in phased tranches. Like any major public infrastructure rollout, a date we miss is worse than no date at all. Joining our early advertiser waitlist is how you find out the exact week slots open, with first priority on prime route packages before public release.",
    highlight: "Waitlist members receive first notification and priority scheduling the week we go live.",
    actionText: "Join early waitlist",
    actionHref: "#get-on-board",
  },
  {
    id: "early-booking",
    category: "pricing",
    question: "Can our brand reserve advertising slots or pilot discounts today?",
    answer:
      "Yes. We are onboarding a select cohort of Founding Brand Partners for our Phase 1 deployment. Early partners secure grandfathered introductory rates, guaranteed peak-hour loop share (up to 480 broadcast plays per day per screen), and dedicated pre-launch testing of your video creatives on our physical hardware.",
    highlight: "Founding Brand Partners receive locked introductory rates and guaranteed loop frequency.",
    actionText: "Request pilot rate card",
    actionHref: "#get-on-board",
  },
  {
    id: "routes-coverage",
    category: "routes",
    question: "Which bus routes and transit hubs in Kigali will be active first?",
    answer:
      "Phase 1 prioritizes Kigali's 9 core economic transit arteries radiating from Central Kigali: Nyabugogo, Nyarugenge CBD, Kimironko, Kacyiru, Kimihurura, Kanombe Airport, Kicukiro, Gisozi, and Gacuriro. These lines carry over 850,000+ daily commuter trips with an average captive dwell time of 35 to 55 minutes per passenger.",
    highlight: "Phase 1 covers 9 key transit routes capturing over 850,000+ daily commuter trips with 35–55 min dwell times.",
    actionText: "View network coverage",
    actionHref: "#route-coverage",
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
      "We accept corporate electronic bank transfers and corporate mobile money settlement. Invoices are completely transparent with zero hidden equipment or distribution fees—the package price named on your approved booking schedule is the exact price you are billed.",
    highlight: "Pay with Corporate Mobile Money, Electronic Bank Wire, or direct transfer. No hidden fees.",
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
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "when-launch": true,
  });

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="faq"
      className="relative bg-white text-slate-900 overflow-hidden select-none"
    >
      {/* ── Top Wave Entrance: Dark to Crisp White ── */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mt-px bg-[#080D1D]">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35 L1440,70 L0,70 Z"
            fill="#FFFFFF"
          />
          <path
            d="M0,20 C360,65 720,70 1080,30 C1260,10 1380,25 1440,35"
            stroke="#FF0055"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_#FF0055]"
          />
        </svg>
      </div>

      {/* Subtle Ambient Radial Glow on White */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,0,85,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 pt-10 pb-20 sm:pb-28 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-black uppercase tracking-[0.2em]">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF0055]" />
            <span>Questions &amp; Answers</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            The Things Advertisers <span className="text-[#FF0055]">Ask.</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Clear, honest answers about our Kigali rollout, founding advertiser slots, and hardware deployment before we switch the network on.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 pt-2">
          {FAQS.map((faq) => {
            const isOpen = !!openIds[faq.id];
            return (
              <div
                key={faq.id}
                id={`faq-card-${faq.id}`}
                className={`rounded-[20px] transition-all duration-300 border ${
                  isOpen
                    ? "bg-white border-2 border-[#FF0055] shadow-[0_12px_36px_rgba(255,0,85,0.10)]"
                    : "bg-white border border-slate-200/90 hover:border-[#FF0055]/40 hover:shadow-md shadow-sm"
                }`}
              >
                {/* Question Trigger */}
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex items-center justify-between text-left p-6 sm:p-7 gap-4 cursor-pointer group"
                >
                  <span
                    className={`text-base sm:text-lg font-black tracking-tight transition-colors duration-200 leading-snug ${
                      isOpen ? "text-slate-950" : "text-slate-800 group-hover:text-slate-950"
                    }`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {faq.question}
                  </span>

                  {/* Toggle Icon */}
                  <div
                    className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#FF0055] text-white rotate-45 shadow-md shadow-[#FF0055]/30"
                        : "bg-slate-100 text-slate-600 group-hover:text-slate-950 group-hover:bg-slate-200 rotate-0"
                    }`}
                    aria-hidden="true"
                  >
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
                    <div className="h-px w-full bg-slate-100 mb-4" />

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-[72ch] font-normal">
                      {faq.answer}
                    </p>

                    {faq.highlight && (
                      <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FF0055]/[0.05] border border-[#FF0055]/20 text-slate-800 text-xs sm:text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#FF0055] shrink-0 mt-0.5" />
                        <span>{faq.highlight}</span>
                      </div>
                    )}

                    {faq.actionText && faq.actionHref && (
                      <div className="pt-2">
                        <a
                          href={faq.actionHref}
                          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FF0055] hover:text-[#D10030] transition-colors group/link"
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

        {/* Closing Quick Contact Strip */}
        <div className="p-7 sm:p-9 rounded-[24px] bg-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3
              className="text-lg font-black text-white flex items-center justify-center sm:justify-start gap-2"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <Sparkles className="w-4 h-4 text-[#FF0055]" />
              Have a question about a specific route or fleet?
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm font-normal">
              Our commercial planning team at KG 9 Ave, House No. 11 (near RDB), Kigali is ready to assist your media desk.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              id="faq-whatsapp-cta"
              href="https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%20have%20a%20question%20about%20your%20upcoming%20network."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.10] hover:bg-white/[0.18] border border-white/15 text-white text-xs font-bold transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              id="faq-enquiry-cta"
              href="#get-on-board"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF0055] hover:bg-[#D10030] text-white text-xs font-black tracking-wider uppercase shadow-lg shadow-[#FF0055]/30 hover:shadow-[#FF0055]/50 transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Enquire For Space</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom Wave Exit: Crisp White back to Dark Section ── */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mb-px">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C360,45 720,50 1080,15 C1260,-5 1380,10 1440,20 L1440,70 L0,70 Z"
            fill="#060913"
          />
          <path
            d="M0,0 C360,45 720,50 1080,15 C1260,-5 1380,10 1440,20"
            stroke="#FF0055"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_#FF0055]"
          />
        </svg>
      </div>

    </section>
  );
}
