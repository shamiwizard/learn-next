import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://www.dogseechew.in/storage/**")
    ]
  }
};

export default nextConfig;
