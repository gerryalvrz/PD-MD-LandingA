import type { NextConfig } from "next";
import { buildHubRewrites } from "./src/lib/academy/hub-rewrites";

const nextConfig: NextConfig = {
  // The Hub owns the `/_next/*` namespace on academia.motusdao.org.
  // Landing assets live under this prefix so both Next.js apps can coexist.
  assetPrefix: "/landing-static",
  images: {
    // Landing images are served directly. Hub pages still emit /_next/image URLs
    // through the rewrite; Vercel validates those remote sources against this
    // landing project's config before they reach the Hub optimizer.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.postimg.cc",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    // Chatbots sometimes lowercase URLs; static files on Vercel are case-sensitive.
    return [
      { source: "/skill.md", destination: "/SKILL.md", permanent: true },
      { source: "/Skill.md", destination: "/SKILL.md", permanent: true },
      { source: "/SKILL.MD", destination: "/SKILL.md", permanent: true },
    ];
  },
  async rewrites() {
    return buildHubRewrites();
  },
};

export default nextConfig;
