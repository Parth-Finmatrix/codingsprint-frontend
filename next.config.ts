import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "picsum.photos",
      "images.unsplash.com",
      "images.pexels.com",
      "dummyimage.com",
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
