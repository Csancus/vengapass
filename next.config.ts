import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "vengapass.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/compra", destination: "/carrito", permanent: true },
      { source: "/dashboard-del-vendedor", destination: "/panel", permanent: true },
      { source: "/vendedor", destination: "/negocios", permanent: true },
      { source: "/finalizar-registro", destination: "/registro-de-vendedor", permanent: true },
    ];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
