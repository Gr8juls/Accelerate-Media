"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FloatingContactBar = dynamic(
  () => import("@/components/landing/FloatingContactBar"),
  { ssr: false },
);

/**
 * Avoids downloading and hydrating the sticky floating bar JS bundle on initial hero load.
 * Loads only after the user starts scrolling past the fold.
 */
export default function DeferredFloatingBar() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated) return;
    let rafId = 0;
    const checkScroll = () => {
      if (window.scrollY > 40) {
        setActivated(true);
      }
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkScroll();
      });
    };

    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activated]);

  return activated ? <FloatingContactBar /> : null;
}
