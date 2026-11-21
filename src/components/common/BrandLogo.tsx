"use client";

import React, { useId } from "react";
import Link from "next/link";

interface BrandLogoProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
  variant?: "horizontal" | "stacked" | "emblem";
  theme?: "dark" | "light";
  href?: string | null;
  onNavigateHome?: () => void;
}

/**
 * Crisp inline vector of the Accelerate Media sculptural looped 'a' brand mark.
 * Uses unique per-instance gradient and clip-path IDs so multiple logos on a page never collide.
 */
export function BrandMarkSvg({
  className = "h-9 w-auto",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradBack = `${uid}-back`;
  const gradBowl = `${uid}-bowl`;
  const gradDepth = `${uid}-depth`;
  const gradLegShadow = `${uid}-legshadow`;
  const wingClip = `${uid}-wingclip`;

  const wingPath =
    "M 45 64 C 52.5 64, 59 58, 65 45.5 L 86 4 L 109 4 L 79 62 C 71 78, 59 88.5, 45 88.5 Z";
  const bowlPath =
    "M 45 14 C 22 14, 6 31, 6 51.5 C 6 72.5, 22 89, 45 89 C 53.5 89, 61.5 86, 68 80 L 58 59 C 54.5 63.5, 50 66, 45 66 C 35 66, 28 59.5, 28 51.5 C 28 42.5, 35 36, 45 36 C 51.5 36, 56 39.5, 60.5 47.5 L 81 91 L 106 91 L 78 35 C 70 20, 58 14, 45 14 Z";

  return (
    <svg
      viewBox="0 0 112 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none drop-shadow-[0_2px_10px_rgba(255,15,58,0.4)] transition-transform duration-300 group-hover:scale-105`}
    >
      <defs>
        <linearGradient
          id={gradBack}
          x1="52"
          y1="74"
          x2="96"
          y2="4"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4A000E" />
          <stop offset="35%" stopColor="#8F001C" />
          <stop offset="72%" stopColor="#CC0029" />
          <stop offset="100%" stopColor="#EB0033" />
        </linearGradient>
        <radialGradient
          id={gradBowl}
          cx="30"
          cy="48"
          r="78"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF5470" />
          <stop offset="28%" stopColor="#FF1E42" />
          <stop offset="68%" stopColor="#EB002B" />
          <stop offset="100%" stopColor="#B80021" />
        </radialGradient>
        <linearGradient
          id={gradDepth}
          x1="36"
          y1="68"
          x2="66"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF0F35" stopOpacity="0" />
          <stop offset="55%" stopColor="#780015" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#38000A" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient
          id={gradLegShadow}
          x1="66"
          y1="47"
          x2="88"
          y2="37"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#220006" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#220006" stopOpacity="0" />
        </linearGradient>
        <clipPath id={wingClip}>
          <path d={wingPath} />
        </clipPath>
      </defs>
      {/* Back returning loop & upper-right ribbon wing */}
      <path d={wingPath} fill={`url(#${gradBack})`} />
      {/* Subtle occlusion shadow cast by the overlapping front leg */}
      <path
        d="M 55 29 L 81 66 L 96 66 L 70 23 Z"
        fill={`url(#${gradLegShadow})`}
        clipPath={`url(#${wingClip})`}
      />
      {/* Seamless front bowl & diagonal ribbon leg */}
      <path d={bowlPath} fill={`url(#${gradBowl})`} />
      {/* Depth shading wrapping behind the intersection */}
      <path d={bowlPath} fill={`url(#${gradDepth})`} />
    </svg>
  );
}

// Sizing tokens for horizontal layout (Header & Footer)
const horizontalSizeMap = {
  xs: {
    markH: "h-6 min-[375px]:h-7 sm:h-9",
    title:
      "text-[14px] min-[375px]:text-[15.5px] sm:text-[19px] tracking-tight leading-none",
    media:
      "text-[7px] min-[375px]:text-[7.5px] sm:text-[9px] tracking-[0.34em] sm:tracking-[0.42em] mt-[2.5px] pl-[1px]",
    gap: "gap-2 min-[375px]:gap-2.5 sm:gap-3",
  },
  sm: {
    markH: "h-7 sm:h-9 lg:h-10",
    title: "text-[16px] sm:text-[20px] tracking-tight leading-none",
    media: "text-[8px] sm:text-[9.5px] tracking-[0.4em] mt-[3px] pl-[1px]",
    gap: "gap-2 sm:gap-3",
  },
  md: {
    markH: "h-8 sm:h-10 md:h-11",
    title: "text-[19px] sm:text-[23px] tracking-tight leading-none",
    media: "text-[9px] sm:text-[10.5px] tracking-[0.42em] mt-[3px] pl-[1px]",
    gap: "gap-2.5 sm:gap-3.5",
  },
  lg: {
    markH: "h-11 sm:h-13",
    title: "text-2xl sm:text-[28px] tracking-tight leading-none",
    media: "text-[10.5px] sm:text-[12px] tracking-[0.44em] mt-1 pl-[1px]",
    gap: "gap-3.5",
  },
};

// Sizing tokens for stacked / emblem layout
const stackedSizeMap = {
  xs: {
    markH: "h-8",
    title: "text-[15px] tracking-tight leading-none mt-1.5",
    media: "text-[7px] tracking-[0.36em] mt-0.5",
  },
  sm: {
    markH: "h-10",
    title: "text-lg tracking-tight leading-none mt-2",
    media: "text-[8.5px] tracking-[0.4em] mt-1",
  },
  md: {
    markH: "h-14 sm:h-16",
    title: "text-2xl sm:text-[26px] tracking-tight leading-none mt-3",
    media: "text-[10.5px] sm:text-xs tracking-[0.42em] mt-1",
  },
  lg: {
    markH: "h-20 sm:h-24",
    title: "text-3xl sm:text-4xl tracking-tight leading-none mt-4",
    media: "text-xs sm:text-sm tracking-[0.46em] mt-1.5",
  },
};

/**
 * Official Accelerate Media Brand Logo Component.
 * Pairs the crimson looped 'a' ribbon mark with clean geometric typography:
 * Accelerate / MEDIA.
 */
export default function BrandLogo({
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

  const headingStyle = {
    fontFamily: "var(--font-montserrat), Montserrat, var(--font-heading), sans-serif",
  };
  const titleColor = theme === "light" ? "text-slate-950" : "text-white";
  const mediaColor = theme === "light" ? "text-[#E60038]" : "text-[#FF123B]";

  const content =
    variant === "emblem" ? (
      <div
        className={`relative inline-flex flex-col items-center justify-center rounded-full bg-[#060305] border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] overflow-hidden p-5 group ${className}`}
      >
        <svg
          viewBox="0 0 200 60"
          fill="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 w-full h-1/3 pointer-events-none"
        >
          <defs>
            <linearGradient id={`${waveId}-w`} x1="0%" y1="50%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6E0014" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FF0D35" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF4D6A" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M0 32 C 55 34, 90 54, 145 38 C 172 30, 188 18, 200 6 L 200 60 L 0 60 Z"
            fill="rgba(180, 0, 32, 0.24)"
          />
          <path
            d="M0 34 C 55 36, 90 56, 146 40 C 174 32, 189 20, 200 8"
            stroke={`url(#${waveId}-w)`}
            strokeWidth="2.5"
          />
        </svg>
        <BrandMarkSvg className={stackedSizeMap[size].markH} />
        <span
          className={`font-bold text-white ${stackedSizeMap[size].title} relative z-10`}
          style={headingStyle}
        >
          Accelerate
        </span>
        <span
          className={`font-semibold text-[#FF123B] uppercase ${stackedSizeMap[size].media} relative z-10`}
          style={headingStyle}
        >
          MEDIA
        </span>
      </div>
    ) : variant === "stacked" ? (
      <div
        className={`inline-flex flex-col items-center text-center group ${className}`}
      >
        <BrandMarkSvg className={stackedSizeMap[size].markH} />
        <span
          className={`font-bold ${titleColor} ${stackedSizeMap[size].title}`}
          style={headingStyle}
        >
          Accelerate
        </span>
        <span
          className={`font-semibold ${mediaColor} uppercase ${stackedSizeMap[size].media}`}
          style={headingStyle}
        >
          MEDIA
        </span>
      </div>
    ) : (
      <div
        className={`inline-flex items-center ${horizontalSizeMap[size].gap} group shrink-0 ${className}`}
      >
        <BrandMarkSvg className={horizontalSizeMap[size].markH} />

        {/* Typography Stack: Accelerate / MEDIA */}
        <div className="flex flex-col items-start justify-center leading-none select-none">
          <span
            className={`font-bold ${titleColor} ${horizontalSizeMap[size].title}`}
            style={headingStyle}
          >
            Accelerate
          </span>
          <span
            className={`font-semibold ${mediaColor} uppercase ${horizontalSizeMap[size].media}`}
            style={headingStyle}
          >
            MEDIA
          </span>
        </div>

        {/* Optional Tagline Separator */}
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
            <span className="block text-[9px] text-[#FF123B] font-extrabold tracking-widest uppercase mt-0.5">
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
