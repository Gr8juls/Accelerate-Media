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
      "We're rolling out across Kigali's primary transit corridors in stages. We'd rather give you a date we can hit than one that slips. Getting on our early advertiser list is how you find out the exact week slots open — with first access to prime routes before anyone else.",
    highlight: "Waitlist members get first notification and priority scheduling the week we go live.",
    actionText: "Join early waitlist",
    actionHref: "#get-on-board",
  },
  {
    id: "early-booking",
    category: "pricing",
    question: "Can our brand reserve advertising slots or pilot discounts today?",
    answer:
      "Yes. We're onboarding a small group of early brands for Phase 1. These partners lock in introductory rates that won't be available after public launch, guaranteed peak-hour play frequency (up to 480 plays per day per screen), and they get to test their creative on the actual hardware before we go live.",
    highlight: "Early partners lock in introductory rates and guaranteed loop frequency — before public release.",
    actionText: "Request pilot rate card",
    actionHref: "#get-on-board",
  },
  {
    id: "routes-coverage",
    category: "routes",
    question: "Which bus routes and transit hubs in Kigali will be active first?",
    answer:
      "Phase 1 covers Kigali's 9 main transit corridors: Nyabugogo, Nyarugenge CBD, Kimironko, Kacyiru, Kimihurura, Kanombe Airport, Kicukiro, Gisozi, and Gacuriro. These routes handle over 850,000 commuter trips a day, with passengers typically seated for 35 to 55 minutes.",
    highlight: "9 key routes — 850,000+ daily trips — 35 to 55 minutes average dwell time per passenger.",
    actionText: "View network coverage",
    actionHref: "#route-coverage",
  },
  {
    id: "proof-of-play",
    category: "specs",
    question: "How will we verify proof of play and audience exposure?",
    answer:
      "Every screen logs to our cloud network with GPS timestamps and play records in real time. You get a report showing exact broadcast times, vehicle routes, and commuter impression counts. No estimates, no grey areas.",
    highlight: "GPS-verified play logs with exact timestamps, routes, and impression counts.",
  },
  {
    id: "ad-formats",
    category: "specs",
    question: "What ad formats, resolutions, and video lengths do you support?",
    answer:
      "Our 1080p screens run 10-second, 15-second, and 30-second video spots (MP4 / H.264), motion graphics, and split-screen formats with scannable QR codes. If you only have a TV spot or raw assets, our Kigali production team can adapt them to fit.",
    highlight: "1080p video (10s, 15s, 30s) + QR codes. Creative adaptation available in Kigali.",
  },
  {
    id: "why-in-bus",
    category: "routes",
    question: "How does in-bus advertising compare to billboards and social media in Rwanda?",
    answer:
      "A roadside billboard in Kigali gets 2 to 3 seconds of attention — if the driver isn't looking at the road. Social media ads are swiped past in under 2 seconds by over 80% of people. Inside the bus, your ad is in front of a seated passenger for 45 to 120 minutes with no skip button and nowhere else to look.",
    highlight: "45–120 minutes of seated, undivided attention. No skips. No ad-blockers.",
  },
  {
    id: "payment-methods",
    category: "pricing",
    question: "How do payments work, and do you accept local mobile money?",
    answer:
      "We accept corporate bank transfers and mobile money settlement. The price on your confirmed booking is what you pay — no equipment fees, no hidden distribution charges bolted on afterwards.",
    highlight: "Corporate mobile money, bank wire, or direct transfer. What you're quoted is what you pay.",
  },
  {
    id: "hardware-demo",
    category: "launch",
    question: "Can we schedule a physical demonstration of the screens before committing?",
    answer:
      "Yes. Bring your team to our Kigali office and we'll show you exactly how your creative looks and sounds inside a commuter cabin on the actual hardware. No obligation, no sales pitch — just the screens.",
    highlight: "Live hardware demo with your own creative at our Kigali office. No commitment required.",
    actionText: "Book a demo",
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
      <div className="perf-blur-orb absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF004F]/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="perf-blur-orb absolute -bottom-20 right-10 w-[350px] h-[350px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 space-y-12">
        {/* Header — Rushcart-inspired Eyebrow + Statement Headline */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/25 text-[#FF004F] text-xs font-black uppercase tracking-[0.2em]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Real Questions, Straight Answers</span>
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
              href="#get-on-board"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white text-xs font-black tracking-wide shadow-lg shadow-[#FF004F]/30 hover:shadow-[#FF004F]/50 transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Enquire For Space</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
