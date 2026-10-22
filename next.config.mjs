/** @type {import('next').NextConfig} */

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
]

const nextConfig = {
  poweredByHeader: false,
  eslint: {
    // No ESLint config in the repo yet
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Type errors must fail the build
    ignoreBuildErrors: false,
  },
  images: {
    // Originals are up to 2000px / 400 KB: serve resized AVIF/WebP instead (cached on the CDN)
    formats: ["image/avif", "image/webp"],
    // 7 days. Replacing a file under the same name can show the old version until then: rename it instead
    minimumCacheTTL: 604800,
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // Admin links carry a secret token in the URL: never send it as a referrer (last match wins)
      { source: "/api/reservations/:path*", headers: [{ key: "Referrer-Policy", value: "no-referrer" }] },
    ]
  },
}

export default nextConfig
