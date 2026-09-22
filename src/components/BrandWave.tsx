"use client";

import React from "react";

interface BrandWaveProps {
  className?: string;
  flip?: boolean;
  intensity?: "subtle" | "medium" | "vibrant";
}

export default function BrandWave({
  className = "",
  flip = false,
  intensity = "medium",
}: BrandWaveProps) {
  const opacityMap = {
    subtle: "opacity-40",
    medium: "opacity-80",
    vibrant: "opacity-100",
  };

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className} ${
        flip ? "scale-y-[-1]" : ""
      }`}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`w-full h-16 sm:h-24 ${opacityMap[intensity]}`}
      >
        <defs>
          {/* Main Red Gradient */}
          <linearGradient id="brandWaveRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF004F" stopOpacity="0" />
            <stop offset="15%" stopColor="#FF004F" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#FF2E6A" stopOpacity="1" />
            <stop offset="85%" stopColor="#FF004F" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF004F" stopOpacity="0" />
          </linearGradient>

          {/* Secondary Secondary Glow Gradient */}
          <linearGradient id="brandWaveSecondary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E60046" stopOpacity="0" />
            <stop offset="30%" stopColor="#FF004F" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#FF4D82" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#E60046" stopOpacity="0" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="waveGlow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="intenseGlow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Glow Background Wave */}
        <path
          d="M0,50 C180,10 360,90 540,45 C720,0 900,80 1080,40 C1260,0 1350,60 1440,45"
          stroke="url(#brandWaveSecondary)"
          strokeWidth="6"
          fill="none"
          filter="url(#intenseGlow)"
          opacity="0.4"
        />

        {/* Main Illuminated Route Wave */}
        <path
          d="M0,50 C180,10 360,90 540,45 C720,0 900,80 1080,40 C1260,0 1350,60 1440,45"
          stroke="url(#brandWaveRed)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#waveGlow)"
        />

        {/* Parallel Secondary Fiber */}
        <path
          d="M0,58 C180,18 360,98 540,53 C720,8 900,88 1080,48 C1260,8 1350,68 1440,53"
          stroke="url(#brandWaveRed)"
          strokeWidth="1.2"
          fill="none"
          filter="url(#waveGlow)"
          opacity="0.6"
        />

        {/* Luminous Node Particles along the route */}
        {[0, 140, 280, 420, 540, 680, 800, 920, 1080, 1220, 1340, 1440].map((x, i) => {
          const yValues = [50, 22, 68, 75, 45, 12, 52, 70, 40, 12, 55, 45];
          const y = yValues[i % yValues.length];
          return (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r="3.5"
                fill="#FFFFFF"
                filter="url(#waveGlow)"
              />
              <circle
                cx={x}
                cy={y}
                r="6"
                fill="#FF004F"
                opacity="0.7"
                filter="url(#intenseGlow)"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
