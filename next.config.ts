import type { NextConfig } from "next";
import { ACCOUNT_SEGMENTS, LANGS, PREFIXED_LANGS, SEGMENTS, TODO_SEGMENT } from "./src/lib/i18n/config";
import { LANDING_SLUGS } from "./src/lib/i18n/slugs";

// Paths that live outside the public [lang] tree.
const NOT_PUBLIC = `${LANGS.join("|")}|admin|panel|lp|baja|auth|api|_next|favicon\\.ico|logo\\.png|logo\\.svg|logo-white\\.png|logo-white\\.svg|robots\\.txt|sitemap\\.xml|opengraph-image|icon|apple-icon`;

// Per prefixed language: [spanish, localized] first segments that differ.
const segmentPairs = PREFIXED_LANGS.flatMap((lang) =>
  Object.entries(SEGMENTS[lang])
    .filter(([es, loc]) => es !== loc)
    .map(([es, loc]) => ({ lang, es, loc })),
);
// A localized segment must never shadow a Spanish one in the same language (the redirect would loop).
for (const { lang, loc } of segmentPairs)
  if (Object.hasOwn(SEGMENTS[lang], loc)) throw new Error(`i18n: /${lang}/${loc} is also a Spanish segment`);

// Places: the "things to do" segment of /tenerife/<place>/que-hacer per prefixed language (public source →
// internal destination with the Spanish segments).
const todoPaths = PREFIXED_LANGS.map((lang) => ({ loc: `/${lang}/${SEGMENTS[lang].tenerife}/:place/${TODO_SEGMENT[lang]}`, es: `/${lang}/tenerife/:place/que-hacer` }));
const tenerifeSegs = (lang: (typeof PREFIXED_LANGS)[number]) => [...new Set(["tenerife", SEGMENTS[lang].tenerife])];
const todoRedirects = [
  // The island has no things-to-do page of its own: the landing /que-hacer-en-tenerife owns that keyword (301).
  { source: "/tenerife/que-hacer", destination: "/que-hacer-en-tenerife", statusCode: 301 as const },
  ...PREFIXED_LANGS.flatMap((lang) =>
    tenerifeSegs(lang).flatMap((seg) => [...new Set(["que-hacer", TODO_SEGMENT[lang]])].map((todo) => ({
      source: `/${lang}/${seg}/${todo}`, destination: `/${lang}/${LANDING_SLUGS[lang]["que-hacer-en-tenerife"]}`, statusCode: 301 as const,
    }))),
  ),
  // Spanish "que-hacer" under a prefixed language → the localized segment (both tenerife spellings).
  ...PREFIXED_LANGS.flatMap((lang) =>
    tenerifeSegs(lang).map((seg) => ({ source: `/${lang}/${seg}/:place/que-hacer`, destination: `/${lang}/${SEGMENTS[lang].tenerife}/:place/${TODO_SEGMENT[lang]}`, permanent: true })),
  ),
];

// Localized landing slugs retired in the 2026-12 cannibalization fix (they repeated the head term or the slug of the
// blog guide / top-10 list that owns the informational query). Old public slug → Spanish landing key; the redirect
// goes to the current slug in slugs.ts and is only emitted once slugs.ts no longer uses the old one (no self-loop).
const RETIRED_LANDING_SLUGS: Record<(typeof PREFIXED_LANGS)[number], Record<string, string>> = {
  en: {
    "things-to-do-in-tenerife": "que-hacer-en-tenerife",
    "tenerife-with-kids": "planes-con-ninos-tenerife",
    "tenerife-nightlife": "que-hacer-en-tenerife-de-noche",
    "brunch-tenerife": "brunch-tenerife",
  },
  fr: {
    "que-faire-a-tenerife": "que-hacer-en-tenerife",
    "tenerife-en-famille": "planes-con-ninos-tenerife",
    "tenerife-quand-il-pleut": "que-hacer-en-tenerife-cuando-llueve",
    "brunch-tenerife": "brunch-tenerife",
  },
  de: {
    "teneriffa-mit-kindern": "planes-con-ninos-tenerife",
    "teneriffa-bei-regen": "que-hacer-en-tenerife-cuando-llueve",
    "teneriffa-nachtleben": "que-hacer-en-tenerife-de-noche",
    "brunch-teneriffa": "brunch-tenerife",
    "spa-teneriffa": "spa-tenerife",
  },
  it: {
    "cosa-fare-a-tenerife": "que-hacer-en-tenerife",
    "tenerife-con-bambini": "planes-con-ninos-tenerife",
    "tenerife-quando-piove": "que-hacer-en-tenerife-cuando-llueve",
    "brunch-tenerife": "brunch-tenerife",
  },
  ru: {
    "tenerife-s-detmi": "planes-con-ninos-tenerife",
    "tenerife-v-dozhd": "que-hacer-en-tenerife-cuando-llueve",
    "nochnaya-zhizn-tenerife": "que-hacer-en-tenerife-de-noche",
    "branch-na-tenerife": "brunch-tenerife",
  },
};
const retiredLandingRedirects = PREFIXED_LANGS.flatMap((lang) =>
  Object.entries(RETIRED_LANDING_SLUGS[lang])
    .filter(([old, es]) => LANDING_SLUGS[lang][es] && LANDING_SLUGS[lang][es] !== old)
    .map(([old, es]) => ({ source: `/${lang}/${old}`, destination: `/${lang}/${LANDING_SLUGS[lang][es]}`, permanent: true })),
);

// Security headers. Next inlines its bootstrap script, so a nonce-free CSP needs 'unsafe-inline' (a nonce would make
// every page dynamic); the policy still blocks foreign script hosts, framing, plugins and <base> hijacking.
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://checkout.stripe.com",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob: mediastream:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://*.doubleclick.net https://www.facebook.com https://connect.facebook.net",
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com",
  "worker-src 'self' blob:",
].join("; ");
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // camera: the QR scanner in Panel › Canjear.
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "vengapass.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
      // Offer photos uploaded from Panel › Nueva oferta (Supabase Storage, public bucket "media"), live and test project.
      { protocol: "https", hostname: "jutxadykboxztvwyitux.supabase.co", pathname: "/storage/v1/object/public/media/**" },
      { protocol: "https", hostname: "yxsizvjjjmiphmezcmnf.supabase.co", pathname: "/storage/v1/object/public/media/**" },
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
      // The short guachinche explainer was merged into the guachinches guide (blog v2, 2026-12-11).
      { source: "/blog/guachinches-tenerife-que-son", destination: "/blog/mejores-guachinches-tenerife-por-zonas", permanent: true },
      { source: "/en/blog/guachinches-tenerife-what-are-they", destination: "/en/blog/guachinches-tenerife-best-areas", permanent: true },
      // Spanish is served without prefix; /es/* is only the internal path.
      { source: "/es", destination: "/", permanent: true },
      // …except the generated share image, which only exists at /es/opengraph-image.
      { source: "/es/:path((?!opengraph-image).*)", destination: "/:path", permanent: true },
      ...todoRedirects,
      ...retiredLandingRedirects,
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
        // Before the generic segment rewrites: these need the full Spanish internal path in one step.
        ...todoPaths.map(({ loc, es }) => ({ source: loc, destination: es })),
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
