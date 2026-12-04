import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/docs/react/components",
        destination: "/docs/components",
        permanent: true,
      },
      {
        source: "/docs/react/components/:slug",
        destination: "/docs/components/:slug",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/r/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization" },
          { key: "Cache-Control", value: "public, max-age=60, s-maxage=3600" },
        ],
      },
    ]
  },
}

export default nextConfig
