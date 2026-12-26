import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static copy for the GitHub Pages preview, which is
// served from /bell-and-sons-butchers. Static exports cannot use Cache
// Components or the image optimiser, so those are switched off for that build.
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export",
        basePath: "/bell-and-sons-butchers",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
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
