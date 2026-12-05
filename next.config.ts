import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Avoid loopback sockets for CSS transforms in restricted environments.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
