import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  async rewrites() {
    return [
      {
        source: "/api/trpc/:path*",
        destination: `${process.env.BACKEND_URL ?? "http://localhost:3701"}/trpc/:path*`,
      },
    ]
  },
}

export default nextConfig
