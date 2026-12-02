// Spanish landing slug → English slug. Must match src/lib/data/en/content.ts (checked in localize.ts).
// Blog posts are not here: each language version has its own slug in the blog engine.
// Kept separate and tiny so client components (header language switch) can import it.

export const LANDING_SLUGS: Record<string, string> = {
  "ofertas-tenerife": "tenerife-deals",
  "que-hacer-en-tenerife": "things-to-do-in-tenerife",
  "planes-en-pareja-tenerife": "couples-activities-tenerife",
  "planes-con-ninos-tenerife": "tenerife-with-kids",
  "que-hacer-en-tenerife-cuando-llueve": "rainy-day-tenerife",
  "que-hacer-en-tenerife-de-noche": "tenerife-nightlife",
  "donde-comer-en-tenerife": "where-to-eat-in-tenerife",
  "spa-tenerife": "spa-deals-tenerife",
  "ofertas-residentes-canarias": "canary-residents-deals",
  "regalos-tenerife": "gifts-tenerife",
  "tarjeta-regalo-tenerife": "gift-card-tenerife",
  "regalo-navidad-tenerife": "christmas-gifts-tenerife",
  "captar-turistas-para-tu-negocio-tenerife": "attract-tourists-to-your-business-tenerife",
  "marketing-restaurantes-tenerife": "restaurant-marketing-tenerife",
  "promocionar-actividades-turisticas-tenerife": "promote-tourist-activities-tenerife",
  "alternativa-groupon-tenerife": "groupon-alternative-tenerife",
};
