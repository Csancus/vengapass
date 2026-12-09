import type { MetadataRoute } from "next";
import { PREFIXED_LANGS, SEGMENTS, type SegmentEs } from "@/lib/i18n/config";
import { SITE } from "@/lib/queries";

// Private or transactional pages, as Spanish first segments; each prefixed language adds its localized URL.
const PRIVATE: SegmentEs[] = ["mi-cuenta", "carrito", "finalizar-pedido", "pedido-confirmado", "acceder", "favoritos", "finalizar-registro", "registro-enviado"];

export default function robots(): MetadataRoute.Robots {
  // Only the real production domain is crawlable; Vercel previews are blocked.
  if (process.env.SITE_INDEXABLE !== "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin", "/panel", "/lp/", "/auth/", "/baja",
        ...PRIVATE.map((s) => `/${s}`),
        ...PREFIXED_LANGS.flatMap((l) => PRIVATE.map((s) => `/${l}/${SEGMENTS[l][s]}`)),
      ],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
