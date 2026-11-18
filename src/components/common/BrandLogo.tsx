"use client";

import React, { useId } from "react";
import Link from "next/link";

interface BrandLogoProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
  variant?: "horizontal" | "stacked";
  href?: string | null;
  onNavigateHome?: () => void;
}

/**
 * Crisp inline vector of the sharp folded ribbon 'A' brand mark.
 * Uses unique per-instance gradient IDs so multiple logos on a page never collide.
 */
export function BrandMarkSvg({
  className = "h-9 w-auto",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `${uid}-main`;
  const gradShadow = `${uid}-shadow`;
  const gradRight = `${uid}-right`;

  return (
    <svg
      viewBox="0 0 112 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none drop-shadow-[0_2px_12px_rgba(255,0,85,0.45)] transition-transform duration-300 group-hover:scale-105`}
    >
      <defs>
        <linearGradient
          id={gradMain}
          x1="8"
          y1="88"
          x2="68"
          y2="6"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D90049" />
          <stop offset="55%" stopColor="#FF0055" />
          <stop offset="100%" stopColor="#FF2975" />
        </linearGradient>
        <linearGradient
          id={gradShadow}
          x1="28"
          y1="64"
          x2="84"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7D002B" />
          <stop offset="55%" stopColor="#AD003B" />
          <stop offset="100%" stopColor="#D9004B" />
        </linearGradient>
        <linearGradient
          id={gradRight}
          x1="56"
          y1="6"
          x2="98"
          y2="90"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF206E" />
          <stop offset="45%" stopColor="#FF0055" />
          <stop offset="100%" stopColor="#E0004C" />
        </linearGradient>
      </defs>
      {/* Inner recessed crossbar fold */}
      <path d="M35 55 L76 55 L84 73 L28 73 Z" fill={`url(#${gradShadow})`} />
      {/* Right descending ribbon leg */}
      <path d="M44 4 L69 4 L107 92 L82 92 Z" fill={`url(#${gradRight})`} />
      {/* Left primary slanted leg rising to the top ribbon peak */}
      <path d="M4 92 L41 4 L69 4 L29 92 Z" fill={`url(#${gradMain})`} />
    </svg>
  );
}

// Sizing tokens for horizontal layout (Header & Footer)
const horizontalSizeMap = {
  xs: {
    markH: "h-6 min-[375px]:h-7 sm:h-9",
    title: "text-[13px] min-[375px]:text-[14.5px] sm:text-[17px] tracking-tight leading-none",
    media: "text-[6.5px] min-[375px]:text-[7.5px] sm:text-[8.5px] tracking-[0.28em] sm:tracking-[0.34em] mt-[2px]",
    rwanda: "text-[5.5px] min-[375px]:text-[6px] sm:text-[7px] tracking-[0.26em] sm:tracking-[0.32em] mt-[1.5px]",
    gap: "gap-1.5 min-[375px]:gap-2 sm:gap-2.5",
  },
  sm: {
    markH: "h-7 sm:h-9 lg:h-10",
    title: "text-[15px] sm:text-[18px] tracking-tight leading-none",
    media: "text-[7.5px] sm:text-[9px] tracking-[0.34em] mt-[2px]",
    rwanda: "text-[6px] sm:text-[7px] tracking-[0.32em] mt-[1.5px]",
    gap: "gap-2 sm:gap-2.5",
  },
  md: {
    markH: "h-8 sm:h-10 md:h-11",
    title: "text-[18px] sm:text-[21px] tracking-tight leading-none",
    media: "text-[9px] sm:text-[10.5px] tracking-[0.36em] mt-[2px]",
    rwanda: "text-[7px] sm:text-[8px] tracking-[0.34em] mt-[2px]",
    gap: "gap-2.5 sm:gap-3",
  },
  lg: {
    markH: "h-11 sm:h-13",
    title: "text-2xl sm:text-[27px] tracking-tight leading-none",
    media: "text-[11px] sm:text-[12.5px] tracking-[0.38em] mt-1",
    rwanda: "text-[8px] sm:text-[9px] tracking-[0.36em] mt-0.5",
    gap: "gap-3.5",
  },
};

// Sizing tokens for stacked layout (Display & Cards)
const stackedSizeMap = {
  xs: {
    markH: "h-9",
    title: "text-base tracking-tight leading-none mt-1.5",
    media: "text-[8px] tracking-[0.32em] mt-0.5",
    rwanda: "text-[6.5px] tracking-[0.3em] mt-0.5",
  },
  sm: {
    markH: "h-11",
    title: "text-lg tracking-tight leading-none mt-2",
    media: "text-[9px] tracking-[0.34em] mt-0.5",
    rwanda: "text-[7px] tracking-[0.32em] mt-0.5",
  },
  md: {
    markH: "h-14 sm:h-16",
    title: "text-2xl sm:text-[26px] tracking-tight leading-none mt-3",
    media: "text-[11px] sm:text-xs tracking-[0.38em] mt-1",
    rwanda: "text-[8.5px] sm:text-[9px] tracking-[0.35em] mt-0.5",
  },
  lg: {
    markH: "h-20 sm:h-24",
    title: "text-3xl sm:text-4xl tracking-tight leading-none mt-4",
    media: "text-xs sm:text-sm tracking-[0.42em] mt-1.5",
    rwanda: "text-[9.5px] sm:text-[11px] tracking-[0.38em] mt-1",
  },
};

/**
 * Official Accelerate Media Rwanda Brand Logo Component.
 * Pairs the folded uppercase 'A' ribbon mark with stacked geometric typography:
 * accelerate / MEDIA / RWANDA.
 */
export default function BrandLogo({
  size = "md",
  className = "",
  showTagline = false,
  variant = "horizontal",
  href = "/",
  onNavigateHome,
}: BrandLogoProps) {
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
  const headingStyle = {
    fontFamily: "Montserrat, var(--font-heading), sans-serif",
  };

  const content =
    variant === "stacked" ? (
      <div className={`inline-flex flex-col items-center text-center group ${className}`}>
        <BrandMarkSvg className={stackedSizeMap[size].markH} />
        <span
          className={`font-black text-white lowercase ${stackedSizeMap[size].title}`}
          style={headingStyle}
        >
          accelerate
        </span>
        <span
          className={`font-black text-[#FF0055] uppercase ${stackedSizeMap[size].media}`}
          style={headingStyle}
        >
          MEDIA
        </span>
        <span
          className={`font-bold text-white/95 uppercase ${stackedSizeMap[size].rwanda}`}
          style={headingStyle}
        >
          RWANDA
        </span>
      </div>
    ) : (
      <div
        className={`inline-flex items-center ${horizontalSizeMap[size].gap} group shrink-0 ${className}`}
      >
        <BrandMarkSvg className={horizontalSizeMap[size].markH} />

        {/* Typography Stack: accelerate / MEDIA / RWANDA */}
        <div className="flex flex-col items-start justify-center leading-none select-none">
          <span
            className={`font-black text-white lowercase ${horizontalSizeMap[size].title}`}
            style={headingStyle}
          >
            accelerate
          </span>
          <span
            className={`font-black text-[#FF0055] uppercase ${horizontalSizeMap[size].media}`}
            style={headingStyle}
          >
            MEDIA
          </span>
          <span
            className={`font-bold text-white/90 uppercase ${horizontalSizeMap[size].rwanda}`}
            style={headingStyle}
          >
            RWANDA
          </span>
        </div>

        {/* Optional Tagline Separator */}
        {showTagline && (
          <div className="hidden xl:block border-l border-white/15 pl-3.5 leading-tight">
            <span className="block text-[11px] font-bold text-slate-200 tracking-wider uppercase">
              In-Bus Digital Network
            </span>
            <span className="block text-[9px] text-[#FF0055] font-extrabold tracking-widest uppercase mt-0.5">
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
        onClick={handleHomeClick}
        aria-label="Accelerate Media Rwanda Home"
        className="inline-flex items-center min-h-[40px] sm:min-h-[44px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0055] rounded-lg"
      >
        {content}
      </Link>
    );
  }

  return content;
}
