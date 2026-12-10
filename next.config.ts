import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
    // App Router had React Strict Mode on by default; keep it on for the Pages Router
    reactStrictMode: true,
    turbopack: {
        root: path.resolve(__dirname),
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "dummyjson.com",
            },
            {
                protocol: "https",
                hostname: "cdn.dummyjson.com",
                pathname: "/product-images/**",
            },
        ],
    },
};

export default nextConfig;