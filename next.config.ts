import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/resume/david-liu-:role(mechanical|electrical|robotics).pdf",
      destination: "/resume/david-liu-engineering.pdf",
      permanent: false
    }];
  }
};

export default nextConfig;
