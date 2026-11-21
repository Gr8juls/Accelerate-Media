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
              className="min-h-[680px] bg-[#0A0A0A]"
              aria-hidden="true"
            />
          }
        >
          <CreativeVisualizer />
        </Suspense>
      ) : (
        <section
          id="creative-visualizer"
          className="min-h-[680px] bg-[#0A0A0A] px-5 py-24 text-center md:py-32"
          aria-labelledby="creative-visualizer-heading"
          aria-busy="true"
        >
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FF004F]">
              In-Bus Screen Visualizer
            </p>
            <h2
              id="creative-visualizer-heading"
              className="text-[clamp(1.35rem,4.4vw,2rem)] sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-black uppercase leading-[1.04] text-white"
            >
              See Your Brand Inside The Bus
            </h2>
            <p className="text-sm sm:text-lg leading-relaxed text-slate-300">
              Rwanda&apos;s first in-bus digital screen network. Upload your ad creative, play a video commercial, or type your campaign message to see it live inside the Kigali commuter cabin.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
