import type { NextConfig } from "next";
import { pathnames } from "./src/i18n/config";

const localized = Object.values(pathnames).filter((p) => p.en !== p.es);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Slugs en inglés → carpeta interna en español.
  async rewrites() {
    return {
      beforeFiles: localized.map((p) => ({ source: `/en${p.en}`, destination: `/en${p.es}` })),
      afterFiles: [],
      fallback: [],
    };
  },
  // El slug en español bajo /en se redirige a su forma inglesa (y viceversa).
  async redirects() {
    return localized.flatMap((p) => [
      { source: `/en${p.es}`, destination: `/en${p.en}`, permanent: true },
      { source: `/es${p.en}`, destination: `/es${p.es}`, permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        source: "/(models|img|video)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
