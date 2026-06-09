import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.preview.bl.run"],
  serverExternalPackages: ["better-auth", "pg"],
};

export default nextConfig;
