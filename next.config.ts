import type { NextConfig } from "next";
import { ACCOUNT_SEGMENTS, LANGS, PREFIXED_LANGS, SEGMENTS } from "./src/lib/i18n/config";

// Paths that live outside the public [lang] tree.
const NOT_PUBLIC = `${LANGS.join("|")}|admin|panel|lp|baja|auth|api|_next|favicon\\.ico|logo\\.png|robots\\.txt|sitemap\\.xml|opengraph-image|icon|apple-icon`;

// Per prefixed language: [spanish, localized] first segments that differ.
const segmentPairs = PREFIXED_LANGS.flatMap((lang) =>
  Object.entries(SEGMENTS[lang])
    .filter(([es, loc]) => es !== loc)
    .map(([es, loc]) => ({ lang, es, loc })),
);
// A localized segment must never shadow a Spanish one in the same language (the redirect would loop).
for (const { lang, loc } of segmentPairs)
  if (Object.hasOwn(SEGMENTS[lang], loc)) throw new Error(`i18n: /${lang}/${loc} is also a Spanish segment`);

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
      // Prefixed languages use localized segments; the Spanish segment under /<lang> is not public.
      ...segmentPairs.map(({ lang, es, loc }) => ({ source: `/${lang}/${es}/:path*`, destination: `/${lang}/${loc}/:path*`, permanent: true })),
      ...segmentPairs.map(({ lang, es, loc }) => ({ source: `/${lang}/${es}`, destination: `/${lang}/${loc}`, permanent: true })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/es" },
        { source: `/:path((?!(?:${NOT_PUBLIC})(?:/|$)).*)`, destination: "/es/:path" },
        ...PREFIXED_LANGS.flatMap((lang) =>
          Object.entries(ACCOUNT_SEGMENTS[lang]).map(([es, loc]) => ({ source: `/${lang}/${SEGMENTS[lang]["mi-cuenta"]}/${loc}`, destination: `/${lang}/mi-cuenta/${es}` })),
        ),
        ...segmentPairs.map(({ lang, es, loc }) => ({ source: `/${lang}/${loc}/:path*`, destination: `/${lang}/${es}/:path*` })),
        ...segmentPairs.map(({ lang, es, loc }) => ({ source: `/${lang}/${loc}`, destination: `/${lang}/${es}` })),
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
