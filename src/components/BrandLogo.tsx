"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showTagline?: boolean;
}

export default function BrandLogo({ size = "md", className = "", showTagline = false }: BrandLogoProps) {
  // Height options
  const heightMap = {
    sm: "h-9",
    md: "h-11 sm:h-12",
    lg: "h-14 sm:h-16",
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-3 shrink-0 group ${className}`}>
      <div className="relative flex items-center justify-center overflow-hidden rounded-md transition-transform duration-200 group-hover:scale-[1.02]">
        <img
          src="/logo.png"
          alt="Accelerate Media Rwanda"
          className={`${heightMap[size]} w-auto object-contain mix-blend-screen brightness-110 contrast-125`}
        />
      </div>
      {showTagline && (
        <div className="hidden xl:block border-l border-white/10 pl-3 leading-tight">
          <span className="block text-[11px] font-semibold text-slate-300 tracking-wider uppercase">
            In-Bus Digital Network
          </span>
          <span className="block text-[9px] text-[#FF004F] font-bold tracking-widest uppercase">
            Rwanda
          </span>
        </div>
      )}
    </Link>
  );
}
