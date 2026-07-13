import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@online-store/database"],
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
