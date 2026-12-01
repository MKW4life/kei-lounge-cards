import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  assetPrefix: "/lounge-assets",
  async rewrites() {
    return [{ source: "/lounge", destination: "/" }];
  },
};

export default nextConfig;
