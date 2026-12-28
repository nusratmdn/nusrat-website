import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // The new site is plain HTML, CSS and JavaScript in /public, one file per
  // page. These rules show each file at its normal address. To go back to the
  // old design, delete rewrites().
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/:page(about|projects|achievements|gallery|learn|contact)", destination: "/:page.html" },
        { source: "/projects/:slug(artilink|iris|neurosched|theres-no-planet-b)", destination: "/projects/:slug.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
