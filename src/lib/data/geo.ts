import { vendors } from "./catalog";

export type LatLng = [number, number];

/** Approximate centre of each zone (WGS84). */
export const ZONE_CENTER: Record<string, LatLng> = {
  "costa-adeje": [28.0836, -16.7275],
  "los-cristianos": [28.0508, -16.7166],
  "playa-de-las-americas": [28.0606, -16.7311],
  "los-gigantes": [28.2445, -16.8409],
  "el-medano": [28.0459, -16.5379],
  teide: [28.2724, -16.6425],
  "puerto-de-la-cruz": [28.4142, -16.5492],
  "la-orotava": [28.3906, -16.5229],
  garachico: [28.3733, -16.7642],
  "santa-cruz-de-tenerife": [28.4682, -16.2546],
  "la-laguna": [28.4874, -16.3159],
  anaga: [28.5326, -16.2008],
};

/** Exact coordinates where we know the address. Real partner: Avenida Europa 25, San Eugenio Alto, Adeje. */
export const KNOWN_POS: Record<string, LatLng> = {
  "teide-moto-experience": [28.0903, -16.7349],
};

/**
 * Vendor coordinates. Demo vendors get a small, stable offset around their zone centre
 * (so pins do not overlap); in phase 2 these come from vendors.lat/lng in Supabase.
 */
export const VENDOR_POS: Record<string, LatLng> = Object.fromEntries(
  vendors.map((v, i) => {
    if (KNOWN_POS[v.slug]) return [v.slug, KNOWN_POS[v.slug]];
    const c = ZONE_CENTER[v.zone] ?? ZONE_CENTER["costa-adeje"];
    const a = (i * 137.5 * Math.PI) / 180;
    return [v.slug, [c[0] + Math.sin(a) * 0.006, c[1] + Math.cos(a) * 0.006] as LatLng];
  }),
);

export const TENERIFE_CENTER: LatLng = [28.29, -16.6];
