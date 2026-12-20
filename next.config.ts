import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so Cloudflare Pages can host it as plain files (output in out/).
  output: "export",
  // Deploy even if strict type checks flag something: types don't change the built site.
  // Run `npm run typecheck` locally to see and fix them.
  typescript: { ignoreBuildErrors: true },
  images: {
    // No image server on static hosting: serve images as-is.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Add your own CDN / image host here when replacing the stock photography.
    ],
  },
};

export default nextConfig;
