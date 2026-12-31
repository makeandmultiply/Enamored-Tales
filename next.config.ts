import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["enamored-tales.vercel.app", "www.enamoredtales.com"].map(host => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
      destination: "https://enamoredtales.com/:path*",
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [384, 480, 640, 750, 828, 960, 1080, 1280, 1600, 1920],
    qualities: [85],
    minimumCacheTTL: 86400,
  },
  async headers() {
    return [
      ...["/projects/:path*", "/videos/:path*", "/images/:path*"].map(source => ({
        source, headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
      ...(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" ? [{
        source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      }] : []),
    ];
  },
};

export default nextConfig;
