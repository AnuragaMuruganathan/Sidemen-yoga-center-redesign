import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the files in public/images as-is, so no Vercel Image Optimization quota is used.
    // They are pre-sized WebP exported from assets-originals for the size each one is shown at.
    unoptimized: true,
  },
};

export default nextConfig;
