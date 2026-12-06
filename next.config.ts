import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
  },
  async redirects() {
    return [
      { source: "/case-studies/rugburn", destination: "/work/rugburn", permanent: true },
      { source: "/case-studies/nakupenda", destination: "/work/nakupenda", permanent: true },
      { source: "/case-studies/dash", destination: "/work/dash", permanent: true },
      { source: "/case-studies/rasman", destination: "/work/rasman", permanent: true },
      { source: "/case-studies/pearl", destination: "/work/pearlcity", permanent: true },
      { source: "/case-studies/bleenk", destination: "/work#bleenk", permanent: true },
      { source: "/case-studies/sleep-surveillance", destination: "/elsewhere", permanent: true },
    ]
  },
}

export default nextConfig
