import "./src/lib/dotenv.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites() {
    const costumAPIDomain = process.env.API_SERVER;
    let listRedirect = [];
    if (costumAPIDomain) {
      listRedirect.push({
        source: "/api/:path*",
        destination: `${costumAPIDomain}/api/:path*`,
      });
    }
    return listRedirect;
  },
  experimental: {
    turbopack: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
  },
  images: {
    qualities: [75, 90],
    minimumCacheTTL: 10,
    localPatterns: [{ pathname: "**" }],
    remotePatterns: [
      { protocol: "http", hostname: "**", search: "" },
      { protocol: "https", hostname: "**", search: "" },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      use: [{ loader: "@svgr/webpack", options: { icon: true } }],
    });
    return config;
  },
  reactCompiler: true,
  devIndicators: false,
};

export default nextConfig;
