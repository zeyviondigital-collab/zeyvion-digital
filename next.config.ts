import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 only allows quality 75 unless others are listed. The homepage hero uses 85.
    qualities: [75, 85],
  },
};

export default nextConfig;
