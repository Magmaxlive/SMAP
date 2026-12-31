import type { NextConfig } from "next";

const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;

const nextConfig: NextConfig = {
  images: {
    // Product, collection and swatch images come from Shopify's CDN
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
    // 75 is the default; 90 is allowed for large banners with fine texture (PageBanner)
    qualities: [75, 90],
  },
  // The contact email attaches the logo from public/, which isn't in the server function by default
  outputFileTracingIncludes: {
    "/api/contact": ["./public/images/smap_logo.png"],
  },
  async redirects() {
    // /admin → the store's Shopify admin (it redirects on to admin.shopify.com)
    return storeDomain
      ? [{ source: "/admin", destination: `https://${storeDomain}/admin`, permanent: false }]
      : [];
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
