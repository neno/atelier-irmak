/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig = {
  experimental: {
    serverActions: true,
  },
  async redirects() {
    return [
      {
        source: "/wir-feiern",
        destination: "/jubilaeum-40-jahre-atelier-irmak",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/cloudinary/:path*",
        destination: `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/:path*`,
      },
    ];
  },
  images: {
    domains: ["images.ctfassets.net", "res.cloudinary.com"],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

module.exports = withBundleAnalyzer(nextConfig);
