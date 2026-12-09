import type { NextConfig } from "next";
import { ACCOUNT_SEGMENTS, SEGMENTS } from "./src/lib/i18n/config";

// Paths that live outside the public [lang] tree.
const NOT_PUBLIC = "en|es|admin|panel|lp|baja|auth|api|_next|favicon\\.ico|logo\\.png|robots\\.txt|sitemap\\.xml|opengraph-image|icon|apple-icon";

const segmentPairs = Object.entries(SEGMENTS).filter(([es, en]) => es !== en);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "vengapass.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
      // Offer photos uploaded from Panel › Nueva oferta (Supabase Storage, public bucket "media"), live and test project.
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/media/**" },
    ],
  },
  // Photo uploads (server action, max. 10 MB + multipart overhead); /panel goes through the proxy, which buffers the body too.
  experimental: { globalNotFound: true, serverActions: { bodySizeLimit: "11mb" }, proxyClientMaxBodySize: "11mb" },
  async redirects() {
    return [
      { source: "/compra", destination: "/carrito", permanent: true },
      { source: "/dashboard-del-vendedor", destination: "/panel", permanent: true },
      { source: "/vendedor", destination: "/negocios", permanent: true },
      { source: "/inicio", destination: "/", permanent: true },
      { source: "/zona/metropolitana", destination: "/tenerife/santa-cruz-de-tenerife", permanent: true },
      { source: "/zona/norte", destination: "/tenerife/la-orotava", permanent: true },
      { source: "/zona/sur", destination: "/tenerife/costa-adeje", permanent: true },
      // Spanish is served without prefix; /es/* is only the internal path.
      { source: "/es", destination: "/", permanent: true },
      // …except the generated share image, which only exists at /es/opengraph-image.
      { source: "/es/:path((?!opengraph-image).*)", destination: "/:path", permanent: true },
      // English URLs use English segments; the Spanish segment under /en is not public.
      ...segmentPairs.map(([es, en]) => ({ source: `/en/${es}/:path*`, destination: `/en/${en}/:path*`, permanent: true })),
      ...segmentPairs.map(([es, en]) => ({ source: `/en/${es}`, destination: `/en/${en}`, permanent: true })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/es" },
        { source: `/:path((?!(?:${NOT_PUBLIC})(?:/|$)).*)`, destination: "/es/:path" },
        ...Object.entries(ACCOUNT_SEGMENTS).map(([es, en]) => ({ source: `/en/account/${en}`, destination: `/en/mi-cuenta/${es}` })),
        ...segmentPairs.map(([es, en]) => ({ source: `/en/${en}/:path*`, destination: `/en/${es}/:path*` })),
        ...segmentPairs.map(([es, en]) => ({ source: `/en/${en}`, destination: `/en/${es}` })),
      ],
      fallback: [],
    };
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
