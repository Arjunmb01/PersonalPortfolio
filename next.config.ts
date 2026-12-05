import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local restricted environments need socket-free CSS transforms. Vercel uses
  // the default runtime, which avoids the Node 24 worker-thread warning.
  experimental: process.env.VERCEL
    ? undefined
    : { turbopackPluginRuntimeStrategy: "workerThreads" },
};

export default nextConfig;
