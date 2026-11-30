"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FloatingContactBar = dynamic(
  () => import("@/components/landing/FloatingContactBar"),
  { ssr: false },
);

/**
 * Mounts the lightweight floating contact bar during browser idle time after initial Hero paint
 * (or on immediate scroll past #fab-scroll-sentinel), preventing any chunk download or DOM mount
 * jank mid-scroll once the user starts scrolling down the page.
 */
export default function DeferredFloatingBar() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated) return;

    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let observer: IntersectionObserver | null = null;

    const activate = () => {
      setActivated(true);
      observer?.disconnect();
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(activate, { timeout: 1200 });
    } else {
      timerId = globalThis.setTimeout(activate, 900);
    }

    const sentinel = document.getElementById("fab-scroll-sentinel");
    if (sentinel && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) activate();
        },
        { threshold: 0 }
      );
      observer.observe(sentinel);
    }

    return () => {
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) globalThis.clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [activated]);

  return activated ? <FloatingContactBar /> : null;
}
