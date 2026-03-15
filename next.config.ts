import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/qiji-viber-studio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
