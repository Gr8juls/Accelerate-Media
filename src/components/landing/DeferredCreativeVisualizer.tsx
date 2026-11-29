"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function VisualizerFallback() {
  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-10 pb-10 lg:py-16 min-h-[600px] lg:min-h-[580px] xl:min-h-[650px] flex items-center">
      <div className="w-full lg:w-[43%] xl:w-[41%] space-y-5">
        <div className="flex items-center gap-3">
          <span
            className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FF0055]"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            CAMPAIGN VISUALISER
          </span>
          <span className="w-20 sm:w-28 h-[2.5px] rounded-full bg-[#FF0055]" />
        </div>
        <h2
          className="text-[clamp(2.1rem,5.2vw,3.65rem)] font-black uppercase tracking-tight leading-[0.98]"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          <span className="text-white block">YOUR BRAND</span>
          <span className="text-[#FF0055] block">OUR SCREENS.</span>
        </h2>
        <div className="rounded-2xl sm:rounded-3xl bg-white/10 border border-white/15 h-[260px] w-full" aria-hidden="true" />
      </div>
    </div>
  );
}

const LandingCreativeVisualizer = dynamic(() => import("./LandingCreativeVisualizer"), {
  ssr: false,
  loading: () => <VisualizerFallback />,
});

/**
 * Keeps the 48KB+ interactive HTML5 Canvas visualizer studio & upload logic
 * out of initial Hero JS parse/hydration until the visitor approaches it,
 * navigates to #creative-visualizer, or clicks any CTA linking to it.
 */
export default function DeferredCreativeVisualizer() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    if (window.location.hash === "#creative-visualizer") {
      const id = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(id);
    }

    const onHashOrAnchor = (e: Event) => {
      if (e.type === "hashchange") {
        if (window.location.hash === "#creative-visualizer") setShouldLoad(true);
        return;
      }
      const target = (e.target as HTMLElement | null)?.closest?.('a[href="#creative-visualizer"]');
      if (target) setShouldLoad(true);
    };

    window.addEventListener("hashchange", onHashOrAnchor);
    document.addEventListener("click", onHashOrAnchor, { capture: true, passive: true });

    let observer: IntersectionObserver | null = null;
    if (sentinelRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "1000px 0px" }
      );
      observer.observe(sentinelRef.current);
    } else {
      const id = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => {
        window.cancelAnimationFrame(id);
        window.removeEventListener("hashchange", onHashOrAnchor);
        document.removeEventListener("click", onHashOrAnchor, true);
      };
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("hashchange", onHashOrAnchor);
      document.removeEventListener("click", onHashOrAnchor, true);
    };
  }, [shouldLoad]);

  if (shouldLoad) {
    return <LandingCreativeVisualizer />;
  }

  return (
    <section
      ref={sentinelRef}
      id="creative-visualizer"
      className="relative bg-[#060308] text-white border-b border-white/10 overflow-hidden scroll-mt-[84px] sm:scroll-mt-[124px]"
    >
      <VisualizerFallback />
    </section>
  );
}
