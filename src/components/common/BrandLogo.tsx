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
 * Precision inline vector of the Accelerate Media folded crimson-magenta Möbius 'a' emblem.
 * Uses unique per-instance gradient IDs so multiple logos on a page never collide.
 */
export function BrandMarkSvg({
  className = "h-9 w-auto",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradWing = `${uid}-wing`;
  const gradBowl = `${uid}-bowl`;
  const gradLoop = `${uid}-loop`;
  const gradCurl = `${uid}-curl`;
  const gradSwoosh = `${uid}-swoosh`;
  const gradCrease = `${uid}-crease`;

  return (
    <svg
      viewBox="0 0 274 208"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none transition-transform duration-200 group-hover:scale-105`}
    >
      <defs>
        <linearGradient
          id={gradWing}
          x1="175"
          y1="60"
          x2="262"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4A0230" />
          <stop offset="55%" stopColor="#6E043E" />
          <stop offset="100%" stopColor="#8C074B" />
        </linearGradient>

        <linearGradient
          id={gradBowl}
          x1="60"
          y1="185"
          x2="195"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#A60548" />
          <stop offset="48%" stopColor="#750442" />
          <stop offset="100%" stopColor="#4B0232" />
        </linearGradient>

        <radialGradient
          id={gradLoop}
          cx="28"
          cy="112"
          r="145"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF0E4A" />
          <stop offset="38%" stopColor="#EC0448" />
          <stop offset="72%" stopColor="#BA0342" />
          <stop offset="100%" stopColor="#9A023B" />
        </radialGradient>

        <linearGradient
          id={gradCurl}
          x1="88"
          y1="168"
          x2="144"
          y2="122"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#C80444" stopOpacity="0" />
          <stop offset="60%" stopColor="#F60A49" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FF1E52" stopOpacity="1" />
        </linearGradient>

        <linearGradient
          id={gradSwoosh}
          x1="88"
          y1="12"
          x2="256"
          y2="194"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FA1B4B" />
          <stop offset="50%" stopColor="#FC234E" />
          <stop offset="100%" stopColor="#FF2953" />
        </linearGradient>

        <linearGradient
          id={gradCrease}
          x1="56"
          y1="22"
          x2="146"
          y2="75"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#B80340" stopOpacity="0.72" />
          <stop offset="48%" stopColor="#FA1E4B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Back-right curved dark plum wing */}
      <path
        d="M 184 37 C 212 20, 238 11, 264 10 C 246 42, 232 76, 224 114 L 182 86 Z"
        fill={`url(#${gradWing})`}
      />

      {/* Lower & inner plum cradle tucked behind right inner rim & front ribbon */}
      <path
        d="M 32 146 C 55 182, 86 198, 120 198 C 166 198, 202 164, 212 106 L 154 92 C 148 134, 114 168, 32 146 Z"
        fill={`url(#${gradBowl})`}
      />

      {/* Left outer loop sweeping down into pointed crimson inner flame curl */}
      <path
        d="M 58 22 C 25 38, 11 69, 11 105 C 11 151, 44 185, 86 185 C 114 185, 133 160, 144 124 C 131 139, 114 144, 96 144 C 74 144, 57 127, 57 105 C 57 83, 74 66, 96 66 C 114 66, 128 74, 138 92 L 154 66 C 132 30, 92 14, 58 22 Z"
        fill={`url(#${gradLoop})`}
      />
      <path
        d="M 58 22 C 25 38, 11 69, 11 105 C 11 151, 44 185, 86 185 C 114 185, 133 160, 144 124 C 131 139, 114 144, 96 144 C 74 144, 57 127, 57 105 C 57 83, 74 66, 96 66 C 114 66, 128 74, 138 92 L 154 66 C 132 30, 92 14, 58 22 Z"
        fill={`url(#${gradCurl})`}
      />

      {/* Foreground sweeping coral-red S-ribbon overlapping the crest down to sharp tip */}
      <path
        d="M 56 22 C 75 13, 98 10, 122 10 C 184 10, 224 56, 236 124 C 242 154, 250 178, 264 197 C 222 197, 188 176, 160 138 C 142 114, 132 72, 102 42 C 86 27, 71 22, 56 22 Z"
        fill={`url(#${gradSwoosh})`}
      />
      <path
        d="M 56 22 C 75 13, 98 10, 122 10 C 184 10, 224 56, 236 124 C 242 154, 250 178, 264 197 C 222 197, 188 176, 160 138 C 142 114, 132 72, 102 42 C 86 27, 71 22, 56 22 Z"
        fill={`url(#${gradCrease})`}
      />
    </svg>
  );
}

/**
 * Exact geometric light-lowercase "accelerate" + bold tracked crimson "MEDIA"
 * vector wordmark matching Screenshot 2 across every OS and viewport size.
 */
export function BrandWordmarkSvg({
  className = "h-8 w-auto",
  theme = "dark",
  strokeWidth = 5.4,
}: {
  className?: string;
  theme?: "dark" | "light";
  strokeWidth?: number;
}) {
  const titleStroke = theme === "light" ? "#0F172A" : "#FFFFFF";
  const mediaFill = theme === "light" ? "#D90032" : "#FF1246";

  return (
    <svg
      viewBox="0 0 640 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none`}
    >
      {/* Thin geometric lowercase "accelerate" */}
      <g
        fill="none"
        stroke={titleStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="32" cy="65" r="22.5" />
        <line x1="54.5" y1="42.5" x2="54.5" y2="87.5" />
        <path d="M 122 52 A 23.5 23.5 0 1 0 122 78" />
        <path d="M 192 52 A 23.5 23.5 0 1 0 192 78" />
        <path d="M 264 78 A 23.5 23.5 0 1 1 267 64 L 220 64" />
        <line x1="296" y1="11" x2="296" y2="87.5" />
        <path d="M 371 78 A 23.5 23.5 0 1 1 374 64 L 327 64" />
        <line x1="405" y1="42.5" x2="405" y2="87.5" />
        <path d="M 405 56 C 409 45, 419 42.5, 431 44" />
        <circle cx="474" cy="65" r="22.5" />
        <line x1="496.5" y1="42.5" x2="496.5" y2="87.5" />
        <path d="M 527 21 L 527 74 C 527 83, 531 87.5, 539 87.5 L 545 87.5" />
        <line x1="517" y1="43" x2="544" y2="43" />
        <path d="M 615 78 A 23.5 23.5 0 1 1 618 64 L 570 64" />
      </g>

      {/* Bold tracked crimson "M E D I A" left-aligned cleanly below "accelerate" */}
      <g fill={mediaFill} fillRule="evenodd">
        <path d="M 10 122 L 21 122 L 39 156 L 57 122 L 68 122 L 68 178 L 58 178 L 58 139 L 41 170 L 37 170 L 20 139 L 20 178 L 10 178 Z" />
        <path d="M 102 122 L 141 122 L 141 131 L 112 131 L 112 145 L 137 145 L 137 154 L 112 154 L 112 169 L 141 169 L 141 178 L 102 178 Z" />
        <path d="M 170 122 L 191 122 C 209 122, 220 132, 220 150 C 220 168, 209 178, 191 178 L 170 178 Z M 180 131 L 180 169 L 191 169 C 203 169, 209 162, 209 150 C 209 138, 203 131, 191 131 Z" />
        <rect x="248" y="122" width="10" height="56" />
        <path d="M 304 122 L 315 122 L 337 178 L 326 178 L 320 162 L 299 162 L 293 178 L 282 178 Z M 302 153 L 317 153 L 309.5 133 Z" />
      </g>
    </svg>
  );
}

// Sizing tokens for horizontal layout (Header & Footer)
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

// Sizing tokens for stacked / emblem layout
const stackedSizeMap = {
  xs: {
    markH: "h-8",
    wordH: "h-5 mt-1.5",
  },
  sm: {
    markH: "h-11",
    wordH: "h-6 mt-2",
  },
  md: {
    markH: "h-16 sm:h-[72px]",
    wordH: "h-9 sm:h-10 mt-3",
  },
  lg: {
    markH: "h-22 sm:h-26",
    wordH: "h-12 sm:h-14 mt-4",
  },
};

/**
 * Official Accelerate Media Brand Logo Component.
 * Pairs the crimson-magenta folded Möbius 'a' emblem with the matching
 * lightweight lowercase "accelerate" and bold crimson "MEDIA" wordmark.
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

  const content =
    variant === "emblem" ? (
      <div
        className={`relative inline-flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_42%,#17030F_0%,#060308_68%,#020204_100%)] border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] overflow-hidden p-5 group ${className}`}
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
