"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
  variant?: "horizontal" | "stacked";
  href?: string;
}

/**
 * Official Accelerate Media Brand Logo Component
 * Incorporates the authentic 3D ribbon 'a' symbol asset directly provided by the client,
 * paired with high-contrast geometric typography.
 */
export default function BrandLogo({
  size = "md",
  className = "",
  showTagline = false,
  variant = "horizontal",
  href = "/",
}: BrandLogoProps) {
  // Sizing tokens for horizontal layout (Header & Footer)
  const horizontalSizeMap = {
    sm: {
      imgH: "h-7 sm:h-8",
      title: "text-[16px] sm:text-[17px] tracking-tight leading-none",
      media: "text-[8px] sm:text-[8.5px] tracking-[0.32em] mt-0.5",
      gap: "gap-2.5",
    },
    md: {
      imgH: "h-8 sm:h-9 md:h-10",
      title: "text-[19px] sm:text-[21px] tracking-tight leading-none",
      media: "text-[9px] sm:text-[10px] tracking-[0.35em] mt-0.5",
      gap: "gap-3",
    },
    lg: {
      imgH: "h-11 sm:h-13",
      title: "text-2xl sm:text-[28px] tracking-tight leading-none",
      media: "text-[10.5px] sm:text-[12px] tracking-[0.38em] mt-1",
      gap: "gap-3.5",
    },
  };

  // Sizing tokens for stacked layout (Display & Hero)
  const stackedSizeMap = {
    sm: {
      imgH: "h-12",
      title: "text-xl tracking-tight leading-none mt-2.5",
      media: "text-[9.5px] tracking-[0.35em] mt-0.5",
    },
    md: {
      imgH: "h-16 sm:h-20",
      title: "text-2xl sm:text-3xl tracking-tight leading-none mt-3.5",
      media: "text-[11px] sm:text-xs tracking-[0.38em] mt-1",
    },
    lg: {
      imgH: "h-24 sm:h-28",
      title: "text-3xl sm:text-4xl tracking-tight leading-none mt-4.5",
      media: "text-xs sm:text-sm tracking-[0.42em] mt-1.5",
    },
  };

  // Authentic 3D Ribbon 'a' Symbol rendered with pure alpha transparency and drop glow
  const SymbolImage = ({ heightClass }: { heightClass: string }) => (
    <img
      src="/accelerate-symbol.png"
      alt="Accelerate Media Symbol"
      className={`${heightClass} w-auto object-contain select-none shrink-0 filter drop-shadow-[0_2px_12px_rgba(255,0,79,0.45)] transition-transform duration-300 group-hover:scale-105`}
      draggable={false}
    />
  );

  const content = variant === "stacked" ? (
    <div className={`inline-flex flex-col items-center text-center group ${className}`}>
      <SymbolImage heightClass={stackedSizeMap[size].imgH} />
      <span
        className={`font-black text-white tracking-tight uppercase ${stackedSizeMap[size].title}`}
        style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
      >
        Accelerate
      </span>
      <span
        className={`font-black text-[#FF004F] uppercase ${stackedSizeMap[size].media}`}
        style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
      >
        MEDIA
      </span>
    </div>
  ) : (
    <div className={`inline-flex items-center ${horizontalSizeMap[size].gap} group shrink-0 ${className}`}>
      {/* Authentic Symbol */}
      <SymbolImage heightClass={horizontalSizeMap[size].imgH} />

      {/* Typography: Accelerate (White) + MEDIA (Red Spaced) */}
      <div className="flex flex-col justify-center leading-none select-none">
        <span
          className={`font-black text-white tracking-tight ${horizontalSizeMap[size].title}`}
          style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
        >
          Accelerate
        </span>
        <span
          className={`font-black text-[#FF004F] uppercase ${horizontalSizeMap[size].media}`}
          style={{ fontFamily: "Montserrat, var(--font-heading), sans-serif" }}
        >
          MEDIA
        </span>
      </div>

      {/* Optional Tagline Separator */}
      {showTagline && (
        <div className="hidden xl:block border-l border-white/15 pl-3.5 leading-tight">
          <span className="block text-[11px] font-bold text-slate-200 tracking-wider uppercase">
            In-Bus Digital Network
          </span>
          <span className="block text-[9px] text-[#FF004F] font-extrabold tracking-widest uppercase mt-0.5">
            Rwanda • East Africa
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF004F] rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
}
