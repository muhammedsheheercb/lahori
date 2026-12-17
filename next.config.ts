import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // The original site ships pre-encoded WebP variants (160/640/1000/full).
    // A custom loader serves those exact files instead of re-encoding them.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: [160],
    deviceSizes: [640, 1000, 1600],
  },
};

export default nextConfig;
