import type { NextConfig } from "next";

const walkIns = ["atelier-walk-in", "estate-walk-in"];

const nextConfig: NextConfig = {
  // The 3D walk-ins are static pages in /public. These give them clean addresses.
  async rewrites() {
    return walkIns.map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` }));
  },
  async headers() {
    return ["walk3d", ...walkIns].map((name) => ({
      source: `/${name}/:file(.*\\.(?:webp|glb|hdr|jpg|woff2))`,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
    }));
  },
  images: {
    // Next 16 only allows quality 75 unless others are listed. The homepage hero uses 85.
    qualities: [75, 85],
  },
};

export default nextConfig;
