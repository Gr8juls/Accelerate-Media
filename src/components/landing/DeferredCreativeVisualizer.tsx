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
      { rootMargin: "1000px 0px" },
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
              className="min-h-[706px] bg-[#060308]"
              aria-hidden="true"
            />
          }
        >
          <CreativeVisualizer />
        </Suspense>
      ) : (
        <section
          id="creative-visualizer"
          className="min-h-[706px] bg-[#060308] text-white px-5 py-20 border-b border-white/10 flex items-center"
          aria-labelledby="creative-visualizer-heading"
          aria-busy="true"
        >
          <div className="mx-auto max-w-4xl text-center space-y-3">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FF0055]">
              Campaign Visualiser
            </p>
            <h2
              id="creative-visualizer-heading"
              className="text-3xl sm:text-5xl font-black uppercase leading-[1.04] text-white"
            >
              YOUR BRAND <span className="block text-[#FF0055]">OUR SCREENS.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              See your campaign come to life on Kigali&apos;s in-bus digital network.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
