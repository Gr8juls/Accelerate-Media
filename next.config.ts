import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── Image Optimization (Modern Next-Gen Formats) ─────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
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
        source: "/media/:path(.*\\.mp4$)",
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

  // ─── Compiler: Drop console.logs in production ────────────────────────────
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // ─── Tree-shaking: Lucide icon package import optimization ────────────────
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
