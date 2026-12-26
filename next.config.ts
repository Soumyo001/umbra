import type { NextConfig } from "next";

// Side-effect import: validates env vars as soon as Next.js loads this file.
import "./lib/env";

const nextConfig: NextConfig = {
  // Stop `next dev` from generating an AGENTS.md file.
  agentRules: false,
  experimental: { agentUpgrade: false },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
