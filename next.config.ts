import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Product images are served from the Fake Store API.
    remotePatterns: [new URL("https://fakestoreapi.com/img/**")],
  },
};

export default nextConfig;
