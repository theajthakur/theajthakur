import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // OG image assets are read from disk at request time; make sure they ship with the serverless bundle.
  outputFileTracingIncludes: { "/**/*": ["./src/lib/og-sketch.png", "./src/lib/og-display.ttf"] },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/(dashboard|login)(.*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old URLs that may have been shared or indexed
      { source: "/projects", destination: "/p/projects", permanent: true },
      { source: "/about", destination: "/p/about", permanent: true },
      { source: "/contact", destination: "/p/contact", permanent: true },
      { source: "/skills", destination: "/p/skills", permanent: true },
      { source: "/hire", destination: "/p/hire", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/sitemap-0.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/rss.xml", destination: "/feed.xml", permanent: true },
    ];
  },
};

export default nextConfig;
