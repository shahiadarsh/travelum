import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "travelum-dev.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
