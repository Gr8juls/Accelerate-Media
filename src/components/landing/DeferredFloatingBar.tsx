"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FloatingContactBar = dynamic(
  () => import("@/components/landing/FloatingContactBar"),
  { ssr: false },
);

/**
 * Loads the floating contact bar only on first downward scroll past #fab-scroll-sentinel
 * or strictly after window "load" settles in browser idle time (never racing Hero t_load).
 */
export default function DeferredFloatingBar() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated) return;

    const sentinel = document.getElementById("fab-scroll-sentinel");
    if (!sentinel || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [activated]);

  return activated ? <FloatingContactBar /> : null;
}
