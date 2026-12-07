import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to /out that Vercel or
// Netlify can serve with no server.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
