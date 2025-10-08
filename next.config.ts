import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'servisbot.com',
      },
    ],
  },
};

export default nextConfig;
