import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    localPatterns: [
      {
        pathname: "/_next/static/media/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost", //FIXME: CHANGE ON PROD (HARDCODED)
      },
      {
        protocol: "https",
        hostname: "lvivmetalwp.click", //FIXME: CHANGE ON PROD (HARDCODED)
        port: "",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "cs-hub-three-mu.vercel.app", //FIXME: CHANGE ON PROD (HARDCODED)
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  rewrites: async () => {
    return [
      {
        source: "/api/:path*",
        destination:
          process.env.NODE_ENV === "development"
            ? "http://127.0.0.1:8080/:path*"
            : "/api/",
      },
    ];
  },
};

export default nextConfig;
