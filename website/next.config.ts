import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the site can be deployed to GitHub Pages,
  // Netlify, S3, Cloudflare Pages, or any static host with zero config.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
