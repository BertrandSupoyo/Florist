import type { NextConfig } from "next";

const pagesExport = process.env.npm_lifecycle_event === "build:pages";
const basePath = pagesExport ? "/Florist" : "";

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  devIndicators: false,
  poweredByHeader: false,
  ...(pagesExport && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
