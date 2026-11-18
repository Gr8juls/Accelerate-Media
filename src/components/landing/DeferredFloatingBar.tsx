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
    const checkScroll = () => {
      if (window.scrollY > 40) {
        setActivated(true);
      }
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [activated]);

  return activated ? <FloatingContactBar /> : null;
}
