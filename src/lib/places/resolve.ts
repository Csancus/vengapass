import "server-only";
import { categories, offers, vendors, zones } from "../data/catalog";
import { landings } from "../data/landings";
import { districtGuideLangs, getDistrict } from "../data/zone-guides";
import type { Lang } from "../i18n/config";
import { hasCatalogText } from "../i18n/localize";
import { onSale } from "../queries";
import {
  categoryIndexable,
  islandIndexable,
  landingIndexable,
  placeIndexable,
  todoIndexable,
  top10IndexIndexable,
  topicIndexable,
  zoneCatIndexable,
} from "../links";
import { getPlace, topicByEsSlug } from "./data";

/** Static first segments that are always public and indexable. */
const STATIC = new Set(["tienda", "mapa", "como-funciona", "para-negocios", "registro-de-vendedor", "negocios", "contacto", "blog"]);

export type LinkStatus = "ok" | "noindex" | "unknown";

/**
 * Status of a canonical Spanish path used in the content markdown: "ok" (an indexable page in this
 * language), "noindex" (exists but not indexable here: rendered as plain text) or "unknown" (no such page).
 */
export function linkStatus(esHref: string, lang: Lang): LinkStatus {
  const path = esHref.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const s = path.split("/").filter(Boolean);
  const yes = (c: boolean): LinkStatus => (c ? "ok" : "noindex");
  if (!s.length) return "ok";
  const [a, b, c, ...rest] = s;
  if (rest.length) return "unknown";
  if (STATIC.has(a) && !b) return "ok";
  if (a === "categoria-producto" && b && !c) return categories.some((x) => x.slug === b) ? yes(categoryIndexable(b, lang)) : "unknown";
  if (a === "producto" && b && !c) {
    const o = offers.find((x) => x.slug === b && onSale(x));
    return o ? yes(hasCatalogText("offers", o.id, lang)) : "unknown";
  }
  if (a === "vendors" && b && !c) {
    const v = vendors.find((x) => x.slug === b && x.status === "activo");
    return v ? yes(hasCatalogText("vendors", v.slug, lang)) : "unknown";
  }
  if (a === "tenerife") {
    if (!b) return yes(islandIndexable(lang));
    if (b === "top-10") {
      if (!c) return yes(top10IndexIndexable(lang));
      const t = topicByEsSlug(c);
      return t ? yes(topicIndexable(t.key, lang)) : "unknown";
    }
    const known = zones.some((z) => z.slug === b) || !!getPlace(b);
    if (!known) return "unknown";
    if (!c) return yes(placeIndexable(b, lang));
    if (c === "que-hacer") return getPlace(b) ? yes(todoIndexable(b, lang)) : "unknown";
    if (categories.some((x) => x.slug === c)) return zones.some((z) => z.slug === b) ? yes(zoneCatIndexable(b, c, lang)) : "unknown";
    const d = getDistrict(b, c);
    return d ? yes(districtGuideLangs(d).includes(lang)) : "unknown";
  }
  if (!b && landings.some((l) => l.slug === a)) return yes(landingIndexable(a, lang));
  return "unknown";
}
