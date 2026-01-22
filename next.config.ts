import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "travelum-dev.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "travelum-dev.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "*",
      },
    ],
  },
};

export default nextConfig;
