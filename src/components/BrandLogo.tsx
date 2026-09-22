"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
}

export default function BrandLogo({
  size = "md",
  className = "",
  showTagline = false,
}: BrandLogoProps) {
  const heightMap = {
    sm: "h-8",
    md: "h-10 sm:h-11",
    lg: "h-14 sm:h-16",
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-3 shrink-0 group ${className}`}>
      {/* Official Accelerate Media Brand Logo */}
      <div className="relative flex items-center justify-center overflow-hidden rounded-md transition-transform duration-200 group-hover:scale-[1.01]">
        <img
          src="/logo.png"
          alt="Accelerate Media Rwanda"
          className={`${heightMap[size]} w-auto object-contain brightness-110 contrast-125`}
        />
      </div>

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
    </Link>
  );
}
