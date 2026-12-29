import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/pawwatch", destination: "/pawwatch.html" },
      { source: "/pawwatch/install", destination: "/pawwatch-install.html" },
    ];
  },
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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
