"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const CreativeVisualizer = lazy(() => import("./LandingCreativeVisualizer"));

export default function DeferredCreativeVisualizer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <section
              id="creative-visualizer"
              className="min-h-[760px] bg-[#FAFBFD]"
              aria-hidden="true"
            />
          }
        >
          <CreativeVisualizer />
        </Suspense>
      ) : (
        <section
          id="creative-visualizer"
          className="min-h-[760px] bg-[#FAFBFD] px-5 py-20 text-center border-b border-slate-200/80"
          aria-labelledby="creative-visualizer-heading"
          aria-busy="true"
        >
          <div className="mx-auto max-w-3xl space-y-3">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#E60050]">
              Campaign Visualiser
            </p>
            <h2
              id="creative-visualizer-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.04] text-slate-950"
            >
              Your brand. <span className="text-[#E60050]">Our screens.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Create a realistic in-bus mock-up, tailored to your campaign. Upload your creative,
              preview it on our in-bus screens and download a high-quality visual for your team.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
