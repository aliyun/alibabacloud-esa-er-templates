import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    qualities: [5, 50, 75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zos.alipayobjects.com",
      },
    ],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
