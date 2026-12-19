import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Keep images simple for Cloudflare. Turn this off later if you set up
  // Cloudflare Images for next/image optimization.
  images: { unoptimized: true },
  allowedDevOrigins: ["127.0.0.1"],
};

initOpenNextCloudflareForDev();

export default nextConfig;
