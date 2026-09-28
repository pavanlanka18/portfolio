import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the dev-only "N" badge; compile and runtime errors still show.
  devIndicators: false,
};

export default nextConfig;
