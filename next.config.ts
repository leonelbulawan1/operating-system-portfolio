import type { NextConfig } from "next";

// Set BASE_PATH when the site is served from a sub-folder,
// e.g. BASE_PATH=/os-portfolio for https://username.github.io/os-portfolio
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
