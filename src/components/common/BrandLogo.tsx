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

const MARK_OUTLINE =
  "M 203 18 C 94 18, 10 92, 10 185 C 10 278, 86 339, 174 339 C 228 339, 274 316, 305 276 L 325 338 L 430 338 C 402 250, 376 164, 345 104 C 314 44, 265 18, 203 18 Z M 185.5 111 C 228 111, 254 137, 266 178 C 264 222, 230 252, 185.5 252 C 141 252, 106 222, 106 181.5 C 106 141, 141 111, 185.5 111 Z";

/**
 * Precision inline vector of the Accelerate Media 3D crimson looped 'a' emblem.
 * Uses unique per-instance gradient and clip-path IDs so multiple logos on a page never collide.
 */
export function BrandMarkSvg({
  className = "h-9 w-auto",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradWing = `${uid}-wing`;
  const gradBase = `${uid}-base`;
  const gradSpecular = `${uid}-spec`;
  const gradFold = `${uid}-fold`;
  const mainClip = `${uid}-clip`;

  return (
    <svg
      viewBox="0 0 465 348"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none transition-transform duration-200 group-hover:scale-105`}
    >
      <defs>
        <linearGradient
          id={gradWing}
          x1="330"
          y1="150"
          x2="438"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#36000F" />
          <stop offset="52%" stopColor="#78011E" />
          <stop offset="100%" stopColor="#CC0230" />
        </linearGradient>

        <linearGradient
          id={gradBase}
          x1="120"
          y1="30"
          x2="395"
          y2="338"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FA062B" />
          <stop offset="55%" stopColor="#EE0329" />
          <stop offset="100%" stopColor="#A80021" />
        </linearGradient>

        <radialGradient
          id={gradSpecular}
          cx="38"
          cy="204"
          r="185"
          fx="28"
          fy="206"
          gradientTransform="translate(38 204) scale(1 1.32) translate(-38 -204)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF838E" stopOpacity="0.86" />
          <stop offset="42%" stopColor="#FD5567" stopOpacity="0.46" />
          <stop offset="78%" stopColor="#FA1436" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FA062B" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id={gradFold}
          x1="195"
          y1="265"
          x2="298"
          y2="278"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#29000B" stopOpacity="0" />
          <stop offset="35%" stopColor="#560116" stopOpacity="0.34" />
          <stop offset="72%" stopColor="#6B011B" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#26000A" stopOpacity="0.96" />
        </linearGradient>

        <clipPath id={mainClip}>
          <path clipRule="evenodd" d={MARK_OUTLINE} />
        </clipPath>
      </defs>

      {/* Upper-right ascending ribbon tail */}
      <path d="M 353 10 L 456 10 L 368 172 L 285 118 Z" fill={`url(#${gradWing})`} />

      {/* Seamless sculpted foreground torus loop & descending diagonal leg */}
      <g clipPath={`url(#${mainClip})`}>
        <rect width="465" height="348" fill={`url(#${gradBase})`} />
        <rect width="465" height="348" fill={`url(#${gradSpecular})`} />
        <polygon
          points="185,220 266,178 306,278 306,348 185,348"
          fill={`url(#${gradFold})`}
        />
      </g>
    </svg>
  );
}

/**
 * Exact geometric Accelerate / MEDIA vector wordmark matching the single-story 'a'
 * letterforms and slim wide-tracked crimson MEDIA subtitle across every OS and viewport.
 */
export function BrandWordmarkSvg({
  className = "h-8 w-auto",
  theme = "dark",
}: {
  className?: string;
  theme?: "dark" | "light";
}) {
  const titleFill = theme === "light" ? "#0F172A" : "#FFFFFF";
  const mediaFill = theme === "light" ? "#D90024" : "#FF2448";

  return (
    <svg
      viewBox="0 0 680 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none`}
    >
      <g fill={titleFill} fillRule="evenodd">
        {/* A */}
        <path d="M 47 7 L 63 7 L 99 94 L 80 94 L 71 71 L 37 71 L 28 94 L 9 94 Z M 43 55 L 65 55 L 54 25 Z" />
        {/* c1 */}
        <path d="M 141 28 C 156 28, 167 36, 171 48 L 155 54 C 152 46, 147 42, 139 42 C 128 42, 121 50, 121 62 C 121 74, 128 82, 139 82 C 147 82, 153 78, 156 70 L 172 76 C 167 89, 156 96, 141 96 C 119 96, 104 81, 104 62 C 104 43, 119 28, 141 28 Z" />
        {/* c2 */}
        <path d="M 212 28 C 227 28, 238 36, 241 48 L 226 54 C 223 46, 218 42, 210 42 C 199 42, 193 50, 193 62 C 193 74, 199 82, 210 82 C 218 82, 224 78, 227 70 L 242 76 C 238 89, 227 96, 212 96 C 190 96, 176 81, 176 62 C 176 43, 190 28, 212 28 Z" />
        {/* e1 */}
        <path d="M 279 28 C 301 28, 314 43, 314 63 C 314 65, 314 67, 313.5 69 L 260 69 C 262 77.5, 270 82.5, 280 82.5 C 289 82.5, 295 79, 300 74 L 310 84 C 303 91, 293 96, 280 96 C 259 96, 244 81, 244 62 C 244 43, 259 28, 279 28 Z M 260 56 L 298 56 C 296 46.5, 289 41.5, 279 41.5 C 270 41.5, 262 46.5, 260 56 Z" />
        {/* l */}
        <rect x="324" y="2" width="17" height="92" rx="1" />
        {/* e2 */}
        <path d="M 386 28 C 408 28, 421 43, 421 63 C 421 65, 421 67, 420.5 69 L 367 69 C 369 77.5, 377 82.5, 387 82.5 C 396 82.5, 402 79, 407 74 L 417 84 C 410 91, 400 96, 387 96 C 366 96, 351 81, 351 62 C 351 43, 366 28, 386 28 Z M 367 56 L 405 56 C 403 46.5, 396 41.5, 386 41.5 C 377 41.5, 369 46.5, 367 56 Z" />
        {/* r */}
        <path d="M 430 29 L 446 29 L 446 39 C 450 31, 458 28, 469 29 L 468 43 C 456 42, 447 48, 447 62 L 447 94 L 430 94 Z" />
        {/* a (single-story geometric) */}
        <path d="M 506 28 C 514 28, 520 31, 524 37 L 524 29 L 539 29 L 539 94 L 524 94 L 524 86 C 520 92, 514 96, 505 96 C 487 96, 475 81, 475 62 C 475 43, 487 28, 506 28 Z M 507 43 C 497 43, 491 51, 491 62 C 491 73, 497 81, 507 81 C 517 81, 523 73, 523 62 C 523 51, 517 43, 507 43 Z" />
        {/* t */}
        <path d="M 555 10 L 571 10 L 571 29 L 589 29 L 589 43 L 571 43 L 571 72 C 571 79, 574 82, 581 82 C 584 82, 587 81, 590 80 L 592 93 C 587 95, 581 96, 576 96 C 562 96, 555 88, 555 73 L 555 43 L 545 43 L 545 29 L 555 29 Z" />
        {/* e3 */}
        <path d="M 631 28 C 653 28, 666 43, 666 63 C 666 65, 666 67, 665.5 69 L 612 69 C 614 77.5, 622 82.5, 632 82.5 C 641 82.5, 647 79, 652 74 L 662 84 C 655 91, 645 96, 632 96 C 611 96, 596 81, 596 62 C 596 43, 611 28, 631 28 Z M 612 56 L 650 56 C 648 46.5, 641 41.5, 631 41.5 C 622 41.5, 614 46.5, 612 56 Z" />
      </g>

      {/* Slim wide-tracked crimson MEDIA centered underneath Accelerate */}
      <g fill={mediaFill} fillRule="evenodd">
        <path d="M 165 139 L 174.5 139 L 193 163.5 L 211.5 139 L 221 139 L 221 178.5 L 212.5 178.5 L 212.5 152.5 L 195.5 175 L 190.5 175 L 173.5 152.5 L 173.5 178.5 L 165 178.5 Z" />
        <path d="M 262.5 139 L 296.5 139 L 296.5 146.5 L 271.5 146.5 L 271.5 155 L 293 155 L 293 162.5 L 271.5 162.5 L 271.5 171 L 297.5 171 L 297.5 178.5 L 262.5 178.5 Z" />
        <path d="M 336.5 139 L 356 139 C 370 139, 380 146.5, 380 158.75 C 380 171, 370 178.5, 356 178.5 L 336.5 178.5 Z M 345.5 146.5 L 345.5 171 L 356 171 C 364.8 171, 371 166, 371 158.75 C 371 151.5, 364.8 146.5, 356 146.5 Z" />
        <rect x="416" y="139" width="8.5" height="39.5" />
        <path d="M 480 139 L 489 139 L 510 178.5 L 500.5 178.5 L 494.5 167.5 L 474 167.5 L 468 178.5 L 459 178.5 Z M 477.5 160.5 L 491 160.5 L 484.25 147 Z" />
      </g>
    </svg>
  );
}

// Sizing tokens for horizontal layout (Header & Footer)
const horizontalSizeMap = {
  xs: {
    markH: "h-6 min-[375px]:h-7 sm:h-9",
    wordH: "h-[22px] min-[375px]:h-[25px] sm:h-[31px]",
    gap: "gap-2 min-[375px]:gap-2.5 sm:gap-3",
  },
  sm: {
    markH: "h-7 sm:h-9 lg:h-10",
    wordH: "h-[25px] sm:h-[31px] lg:h-[35px]",
    gap: "gap-2 sm:gap-3",
  },
  md: {
    markH: "h-8 sm:h-10 md:h-11",
    wordH: "h-[28px] sm:h-[35px] md:h-[38px]",
    gap: "gap-2.5 sm:gap-3.5",
  },
  lg: {
    markH: "h-11 sm:h-13",
    wordH: "h-[38px] sm:h-[45px]",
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
 * Pairs the crimson looped 'a' emblem with the matching geometric Accelerate / MEDIA wordmark.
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
        className={`relative inline-flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_42%,#140409_0%,#060307_68%,#020204_100%)] border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] overflow-hidden p-5 group ${className}`}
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
              <stop offset="0%" stopColor="#6E0014" stopOpacity="0.08" />
              <stop offset="52%" stopColor="#EA042C" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FF3D58" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M0 36 C 64 42, 114 66, 178 44 C 208 34, 226 16, 240 2 L 240 72 L 0 72 Z"
            fill="rgba(165, 0, 28, 0.32)"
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
