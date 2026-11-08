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
      { rootMargin: "1200px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <div
              className="min-h-[700px] bg-[#060913]"
              aria-hidden="true"
            />
          }
        >
          <CreativeVisualizer />
        </Suspense>
      ) : (
        <section
          id="creative-visualizer"
          className="min-h-[700px] bg-[#060913] px-4 py-24 text-center md:py-32"
          aria-labelledby="creative-visualizer-heading"
          aria-busy="true"
        >
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#FF004F]">
              In-Bus Screen Visualizer
            </p>
            <h2
              id="creative-visualizer-heading"
              className="text-4xl font-black uppercase leading-tight text-white sm:text-6xl"
            >
              See Your Brand Inside The Bus
            </h2>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Preview your campaign on a Kigali commuter-bus screen. The
              interactive editor loads as you approach this section.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
