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

    const activate = () => setActivated(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | null = null;
    let timerId: number | null = null;

    const scheduleIdle = () => {
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(activate, { timeout: 1500 });
      } else {
        timerId = window.setTimeout(activate, 900);
      }
    };

    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    const sentinel = document.getElementById("fab-scroll-sentinel");
    let observer: IntersectionObserver | null = null;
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
      observer?.disconnect();
      window.removeEventListener("load", scheduleIdle);
      if (idleId !== null && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [activated]);

  return activated ? <FloatingContactBar /> : null;
}
