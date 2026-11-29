"use client";

import React, { memo, useId } from "react";
import Link from "next/link";
import { BrandMarkSvg, BrandWordmarkSvg } from "./BrandSvg";

export { BrandMarkSvg, BrandWordmarkSvg };

interface BrandLogoProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
  variant?: "horizontal" | "stacked" | "emblem";
  theme?: "dark" | "light";
  href?: string | null;
  onNavigateHome?: () => void;
}

const horizontalSizeMap = {
  xs: {
    markH: "h-6 min-[375px]:h-7 sm:h-9",
    wordH: "h-[24px] min-[375px]:h-[27px] sm:h-[34px]",
    gap: "gap-2 min-[375px]:gap-2.5 sm:gap-3",
  },
  sm: {
    markH: "h-7 sm:h-9 lg:h-10",
    wordH: "h-[27px] sm:h-[34px] lg:h-[38px]",
    gap: "gap-2 sm:gap-3",
  },
  md: {
    markH: "h-9 sm:h-11 md:h-12",
    wordH: "h-[33px] sm:h-[40px] md:h-[44px]",
    gap: "gap-2.5 sm:gap-3.5",
  },
  lg: {
    markH: "h-12 sm:h-14",
    wordH: "h-[44px] sm:h-[52px]",
    gap: "gap-3.5",
  },
};

const stackedSizeMap = {
  xs: { markH: "h-8", wordH: "h-5 mt-1.5" },
  sm: { markH: "h-11", wordH: "h-6 mt-2" },
  md: { markH: "h-16 sm:h-[72px]", wordH: "h-9 sm:h-10 mt-3" },
  lg: { markH: "h-22 sm:h-26", wordH: "h-12 sm:h-14 mt-4" },
};

/**
 * Interactive Brand Logo wrapper (memoized; prefetch disabled on "/" to avoid redundant RSC self-prefetches).
 */
const BrandLogo = memo(function BrandLogo({
  size = "md",
  className = "",
  showTagline = false,
  variant = "horizontal",
  theme = "dark",
  href = "/",
  onNavigateHome,
}: BrandLogoProps) {
  const waveId = useId().replace(/:/g, "");

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigateHome?.();
    if (
      href === "/" &&
      typeof window !== "undefined" &&
      window.location.pathname === "/"
    ) {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const content =
    variant === "emblem" ? (
      <div
        className={`relative inline-flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_42%,#17030F_0%,#060308_68%,#020204_100%)] border border-white/10 shadow-[0_10px_24px_rgba(0,0,0,0.6)] overflow-hidden p-5 group ${className}`}
      >
        <span className="sr-only">Accelerate Media</span>
        <svg
          viewBox="0 0 240 72"
          fill="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 w-full h-1/3 pointer-events-none"
        >
          <defs>
            <linearGradient id={`${waveId}-w`} x1="0%" y1="70%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6E0034" stopOpacity="0.08" />
              <stop offset="52%" stopColor="#F5054A" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FF3D72" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M0 36 C 64 42, 114 66, 178 44 C 208 34, 226 16, 240 2 L 240 72 L 0 72 Z"
            fill="rgba(165, 0, 62, 0.28)"
          />
          <path
            d="M0 40 C 66 46, 116 68, 180 46 C 210 36, 228 18, 240 4"
            stroke={`url(#${waveId}-w)`}
            strokeWidth="2.5"
          />
          <path
            d="M18 58 C 82 52, 134 68, 196 42 C 216 33, 230 22, 240 12"
            stroke={`url(#${waveId}-w)`}
            strokeWidth="1.2"
            strokeOpacity="0.72"
          />
        </svg>
        <BrandMarkSvg className={stackedSizeMap[size].markH} />
        <BrandWordmarkSvg
          theme="dark"
          className={`${stackedSizeMap[size].wordH} relative z-10`}
        />
      </div>
    ) : variant === "stacked" ? (
      <div className={`inline-flex flex-col items-center text-center group ${className}`}>
        <span className="sr-only">Accelerate Media</span>
        <BrandMarkSvg className={stackedSizeMap[size].markH} />
        <BrandWordmarkSvg theme={theme} className={stackedSizeMap[size].wordH} />
      </div>
    ) : (
      <div
        className={`inline-flex items-center ${horizontalSizeMap[size].gap} group shrink-0 ${className}`}
      >
        <span className="sr-only">Accelerate Media</span>
        <BrandMarkSvg className={horizontalSizeMap[size].markH} />
        <BrandWordmarkSvg theme={theme} className={horizontalSizeMap[size].wordH} />

        {showTagline && (
          <div
            className={`hidden xl:block border-l pl-3.5 leading-tight ${
              theme === "light" ? "border-slate-300" : "border-white/15"
            }`}
          >
            <span
              className={`block text-[11px] font-bold tracking-wider uppercase ${
                theme === "light" ? "text-slate-700" : "text-slate-200"
              }`}
            >
              In-Bus Digital Network
            </span>
            <span className="block text-[9px] text-[#FF1246] font-extrabold tracking-widest uppercase mt-0.5">
              Rwanda • East Africa
            </span>
          </div>
        )}
      </div>
    );

  if (href) {
    return (
      <Link
        href={href}
        prefetch={href === "/" ? false : undefined}
        onClick={handleHomeClick}
        aria-label="Accelerate Media Rwanda Home"
        className="inline-flex items-center min-h-[40px] sm:min-h-[44px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0055] rounded-lg"
      >
        {content}
      </Link>
    );
  }

  return content;
});

export default BrandLogo;
