import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

// Next.js and the static pages use inline scripts, so those stay allowed.
// Everything else is limited to this site.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Cloudflare adds its Web Analytics script to the live site.
      `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "connect-src 'self' https://cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    // The private CV route sends its own, stricter headers.
    return [{ source: "/((?!cv$).*)", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      { source: "/pawwatch", destination: "/pawwatch.html" },
      { source: "/pawwatch/install", destination: "/pawwatch-install.html" },
    ];
  },
  // One stylesheet per page, loaded after the layout so page styles win over Once UI's classes.
  experimental: { cssChunking: false },
  outputFileTracingIncludes: { "/cv": ["./src/app/cv/*.html", "./src/app/cv/*.css"] },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Restrict the UI barrel to the modules used by this portfolio.
  turbopack: {},
  webpack(config) {
    config.module.rules.push({
      test: /[\\/]@once-ui-system[\\/]core[\\/]dist[\\/](components|modules)[\\/]index\.js$/,
      enforce: "pre",
      loader: new URL("./portfolio-ui.cjs", import.meta.url).pathname,
    });
    return config;
  },
  transpilePackages: ["next-mdx-remote"],
  images: {
    formats: ["image/avif", "image/webp"],
    // The defaults jump from 384 to 640. Phones need about 512 for the hero.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    // 90 is for the enlarged view, see EnlargeableMedia.
    qualities: [75, 90],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
