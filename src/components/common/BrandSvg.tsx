import React, { useId } from "react";

/**
 * Precision inline vector of the Accelerate Media folded crimson-magenta Möbius 'a' emblem.
 * Pure Server Component-compatible (no client JS overhead).
 */
export function BrandMarkSvg({
  className = "h-9 w-auto",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradLoop = `${uid}-loop`;
  const gradSwoosh = `${uid}-swoosh`;

  return (
    <svg
      viewBox="0 0 274 208"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 select-none`}
    >
      <defs>
        <radialGradient id={gradLoop} cx="28" cy="112" r="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF0E4A" />
          <stop offset="55%" stopColor="#D60445" />
          <stop offset="100%" stopColor="#9A023B" />
        </radialGradient>
        <linearGradient id={gradSwoosh} x1="88" y1="12" x2="256" y2="194" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F51247" />
          <stop offset="100%" stopColor="#FF2953" />
        </linearGradient>
      </defs>
      <path d="M 184 37 C 212 20, 238 11, 264 10 C 246 42, 232 76, 224 114 L 182 86 Z" fill="#6E043E" />
      <path d="M 32 146 C 55 182, 86 198, 120 198 C 166 198, 202 164, 212 106 L 154 92 C 148 134, 114 168, 32 146 Z" fill="#750442" />
      <path d="M 58 22 C 25 38, 11 69, 11 105 C 11 151, 44 185, 86 185 C 114 185, 133 160, 144 124 C 131 139, 114 144, 96 144 C 74 144, 57 127, 57 105 C 57 83, 74 66, 96 66 C 114 66, 128 74, 138 92 L 154 66 C 132 30, 92 14, 58 22 Z" fill={`url(#${gradLoop})`} />
      <path d="M 56 22 C 75 13, 98 10, 122 10 C 184 10, 224 56, 236 124 C 242 154, 250 178, 264 197 C 222 197, 188 176, 160 138 C 142 114, 132 72, 102 42 C 86 27, 71 22, 56 22 Z" fill={`url(#${gradSwoosh})`} />
    </svg>
  );
}

/**
 * Exact geometric light-lowercase "accelerate" + bold tracked crimson "MEDIA" vector wordmark.
 * Pure Server Component-compatible (no client JS overhead).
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
