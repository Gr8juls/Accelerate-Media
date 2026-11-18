"use client";

import React, { useEffect, useRef, useState } from "react";

interface ViewportDeferredProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  rootMargin?: string;
  id?: string;
  className?: string;
}

/**
 * Defers mounting of heavy interactive child trees until the user approaches
 * the section in the viewport, reducing initial hydration work and JS execution.
 */
export default function ViewportDeferred({
  children,
  fallback,
  rootMargin = "500px 0px",
  id,
  className,
}: ViewportDeferredProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      const t = window.setTimeout(() => setMounted(true), 0);
      return () => window.clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, rootMargin]);

  return (
    <div ref={ref} id={id} className={className}>
      {mounted ? children : fallback}
    </div>
  );
}
