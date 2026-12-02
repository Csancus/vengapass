import type { MetadataRoute } from "next";
import { SITE } from "@/lib/queries";

export default function robots(): MetadataRoute.Robots {
  // Only the real production domain is crawlable; Vercel previews are blocked.
  if (process.env.SITE_INDEXABLE !== "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/panel", "/mi-cuenta", "/carrito", "/finalizar-pedido", "/pedido-confirmado", "/acceder", "/lp/"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
