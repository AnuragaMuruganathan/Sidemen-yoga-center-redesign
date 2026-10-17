import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sources are already WebP at layout size; keep Vercel's optimizer output to
    // one format and a short size ladder so few variants get generated and cached.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 256, 384],
    qualities: [70, 75],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
