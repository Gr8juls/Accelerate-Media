import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,

  // ─── Image Delivery (Pre-optimized Static WebP via Direct Global CDN) ───
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: false,
  },

  // ─── HTTP Headers: Aggressive Caching & Modern Performance ────────────────
  async headers() {
    return [
      {
        // Static assets: 1-year immutable cache
        source: "/:path(.*\\.(?:jpg|jpeg|png|webp|avif|svg|ico|woff2|woff|ttf)$)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Media video: 30-day cache with partial-content range support
        source: "/videos/:path(.*\\.(?:mp4|webm)$)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000" },
          { key: "Accept-Ranges", value: "bytes" },
        ],
      },
      {
        // All pages: Security & browser hygiene headers
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },

  // ─── Compiler: Preserve errors & warnings for production CRM observability ─
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // ─── Tree-shaking: Lucide icon package import optimization ────────────────
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
