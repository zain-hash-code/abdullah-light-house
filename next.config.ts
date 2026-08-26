import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoids flaky dev-only "SegmentViewNode" / React Client Manifest errors (Next 15.5 + devtools).
  devIndicators: false,
  experimental: {
    devtoolSegmentExplorer: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "downloads.ctfassets.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
