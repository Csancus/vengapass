import type { MetadataRoute } from "next";
import { SITE } from "@/lib/queries";

export default function robots(): MetadataRoute.Robots {
  // Only the real production domain is crawlable; Vercel previews are blocked.
  if (process.env.SITE_INDEXABLE !== "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/panel", "/mi-cuenta", "/carrito", "/finalizar-pedido", "/pedido-confirmado", "/acceder", "/favoritos", "/lp/", "/auth/", "/baja", "/en/account", "/en/cart", "/en/checkout", "/en/order-confirmed", "/en/login", "/en/favorites"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
