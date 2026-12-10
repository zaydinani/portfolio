import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // /showcase was renamed to /work
  async redirects() {
    return [
      { source: "/showcase", destination: "/work", permanent: true },
      { source: "/showcase/:slug", destination: "/work/:slug", permanent: true },
      { source: "/uses", destination: "/how-i-work", permanent: true },
    ];
  },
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
