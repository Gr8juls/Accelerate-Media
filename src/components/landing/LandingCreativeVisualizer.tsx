"use client";

import React, { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, FileText } from "lucide-react";

const preloadStudioShell = () => import("./VisualizerInteractiveShell");

function subscribeSavedLead(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("am-visualizer-lead", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("am-visualizer-lead", onChange);
  };
}

function getHasSavedLeadSnapshot() {
  try {
    const raw = window.sessionStorage.getItem("am_visualizer_lead_v1");
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { email?: string; companyName?: string } | null;
    return Boolean(parsed?.email && parsed?.companyName);
  } catch {
    return false;
  }
}

function getServerHasSavedLead() {
  return false;
}

const STEPPER_ITEMS = [
  { num: 1, title: "Your\ndetails" },
  { num: 2, title: "Upload\ncreative" },
  { num: 3, title: "Preview\nyour campaign" },
];

const VisualizerInteractiveShell = dynamic(preloadStudioShell, { ssr: false });

/**
 * Lightweight SSR-safe Visualiser facade:
 * Renders the full initial State 0 layout + bus preview with minimal client JS (zero mid-scroll skeleton jumps
 * or heavy studio DOM hydration), and swaps in the full interactive studio on demand.
 */
export default function LandingCreativeVisualizer() {
  const hasSavedLead = useSyncExternalStore(
    subscribeSavedLead,
    getHasSavedLeadSnapshot,
    getServerHasSavedLead
  );
  const [engaged, setEngaged] = useState(false);
  const [launchState, setLaunchState] = useState({
    initialHasStarted: false,
    initialOpenSpecs: false,
    initialFocusFirstName: false,
  });

  useEffect(() => {
    if (engaged || hasSavedLead) return;

    const warmModule = () => {
      void preloadStudioShell();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | null = null;
    let timerId: number | null = null;

    const scheduleWarm = () => {
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(warmModule, { timeout: 2200 });
      } else {
        timerId = window.setTimeout(warmModule, 1600);
      }
    };

    if (document.readyState === "complete") {
      scheduleWarm();
    } else {
      window.addEventListener("load", scheduleWarm, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleWarm);
      if (idleId !== null && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [engaged, hasSavedLead]);

  const launchStudio = useCallback((opts: { startForm?: boolean; openSpecs?: boolean; focusInput?: boolean }) => {
    setLaunchState({
      initialHasStarted: Boolean(opts.startForm),
      initialOpenSpecs: Boolean(opts.openSpecs),
      initialFocusFirstName: Boolean(opts.focusInput),
    });
    setEngaged(true);
  }, []);

  if (engaged || hasSavedLead) {
    return (
      <VisualizerInteractiveShell
        initialHasStarted={launchState.initialHasStarted}
        initialOpenSpecs={launchState.initialOpenSpecs}
        initialFocusFirstName={launchState.initialFocusFirstName}
      />
    );
  }

  return (
    <section
      id="creative-visualizer"
      onPointerEnter={() => void preloadStudioShell()}
      className="relative bg-[#060308] text-white border-b border-white/10 overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 42% 65% at 14% 20%, rgba(230,0,80,0.22) 0%, rgba(120,0,48,0.08) 52%, transparent 76%)",
      }}
    >
      <div className="relative flex flex-col lg:block lg:min-h-[700px] xl:min-h-[760px]">
        {/* ─── LEFT OVERLAY COLUMN ─── */}
        <div className="relative lg:absolute lg:inset-y-0 lg:left-0 w-full z-20 flex items-center lg:pointer-events-none">
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-10 pb-6 lg:py-10">
            <div className="w-full lg:w-[43%] xl:w-[41%] lg:pointer-events-auto space-y-5 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FF0055] font-heading">
                    CAMPAIGN VISUALISER
                  </span>
                  <span className="w-20 sm:w-28 h-[2.5px] rounded-full bg-[#FF0055]" />
                </div>

                <h2 className="text-[clamp(2.1rem,5.2vw,3.65rem)] font-black uppercase tracking-tight leading-[0.98] font-heading">
                  <span className="text-white block">YOUR BRAND</span>
                  <span className="text-[#FF0055] block">OUR SCREENS.</span>
                </h2>

                <div className="flex items-stretch gap-3 max-w-md pt-0.5">
                  <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
                  <p className="text-sm sm:text-[15.5px] text-slate-200 leading-relaxed font-normal">
                    See your campaign come to life on Kigali&apos;s in-bus digital network.
                  </p>
                </div>
              </div>

              {/* White 3-Step Launcher Card */}
              <div className="light-form-surface rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-5 sm:p-7 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.65)] border border-white/80 space-y-5">
                <div className="relative grid grid-cols-3 gap-2 items-start">
                  <div
                    className="hidden min-[380px]:block absolute top-4 left-[18%] right-[18%] h-[2px] bg-slate-200 pointer-events-none"
                    aria-hidden="true"
                  />
                  {STEPPER_ITEMS.map(({ num, title }) => {
                    const isActive = num === 1;
                    return (
                      <div key={num} className="relative z-10 flex flex-col items-center text-center">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black font-heading ${
                            isActive
                              ? "bg-[#E60050] text-white shadow-[0_6px_14px_-2px_rgba(230,0,80,0.45)]"
                              : "bg-[#F8FAFC] border-2 border-slate-300 text-slate-500"
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`mt-2 text-xs font-bold leading-tight whitespace-pre-line ${
                            isActive ? "text-[#E60050]" : "text-slate-700"
                          }`}
                        >
                          {title}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-5 pt-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-center sm:text-left">
                    Tell us about your campaign and we&apos;ll create a branded mock-up on our in-bus
                    screens.
                  </p>
                  <button
                    type="button"
                    onClick={() => launchStudio({ startForm: true, focusInput: true })}
                    className="w-full py-3.5 px-6 min-h-[48px] rounded-full bg-gradient-to-r from-[#D80048] via-[#E60050] to-[#B0003A] hover:from-[#BF0040] hover:to-[#980032] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_20px_-6px_rgba(230,0,80,0.45)] hover:-translate-y-0.5 transition-[transform,background-color] duration-150 flex items-center justify-center gap-2.5 cursor-pointer font-heading"
                  >
                    <span>START YOUR PREVIEW</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => launchStudio({ openSpecs: true })}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-[#E60050] transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#E60050]" />
                      <span className="underline underline-offset-4 decoration-slate-300">
                        1080p Technical Ad Specs
                      </span>
                    </button>
                    <span className="text-[11px] font-semibold text-slate-400">Free instant mock-up</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── RIGHT BUS VISUAL LAYER ─── */}
        <div
          id="visualizer-screen-preview"
          className="w-full lg:w-[63%] xl:w-[61%] lg:ml-auto px-4 pb-10 lg:p-0 relative"
        >
          <div
            className="relative w-full rounded-2xl lg:rounded-none overflow-hidden bg-[#060308] border border-white/15 lg:border-0 select-none"
            style={{ aspectRatio: "1248 / 1008" }}
          >
            <picture className="block w-full h-full pointer-events-none">
              <source media="(max-width: 640px)" srcSet="/images/visualizer/bus-closeup-clean-mobile.webp" />
              <img
                src="/images/visualizer/bus-closeup-clean.webp"
                alt="Close-up commuter perspective inside Kigali bus looking at Advertise Here overhead display"
                width={1248}
                height={1008}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </picture>

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="hidden lg:block absolute inset-y-0 left-0 h-full w-[42%] pointer-events-none z-10"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="visCurveGrad" x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#060308" stopOpacity="1" />
                  <stop offset="68%" stopColor="#14020B" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#2B0015" stopOpacity="0.82" />
                </linearGradient>
              </defs>
              <path d="M 0 0 L 76 0 C 56 32, 34 68, 12 100 L 0 100 Z" fill="url(#visCurveGrad)" />
              <path
                d="M 76 0 C 56 32, 34 68, 12 100"
                stroke="#FF0055"
                strokeOpacity="0.35"
                strokeWidth="0.6"
                fill="none"
              />
            </svg>

            <div
              className="hidden lg:block absolute inset-x-0 bottom-0 h-16 pointer-events-none z-10"
              style={{
                background: "linear-gradient(180deg, transparent 0%, rgba(5,5,7,0.75) 100%)",
              }}
            />

            <div
              role="button"
              tabIndex={0}
              onClick={() => launchStudio({ startForm: true, focusInput: true })}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  launchStudio({ startForm: true, focusInput: true });
                }
              }}
              aria-label="In-bus screen preview — click to customize or upload your creative"
              className="group/screen absolute z-20 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF0055]"
              style={{
                left: "32.61%",
                top: "19.15%",
                width: "49.92%",
                height: "36.41%",
                clipPath: "polygon(0% 6.54%, 100% 0%, 100% 97.55%, 0% 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
