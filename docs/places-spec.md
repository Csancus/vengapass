# Places & Top 10: topical authority section (spec)

Goal: topical authority on Tenerife. One hub page per **region** (6) and per **municipality** (31),
each with a "things to do here" sub-page, plus **Top 10** pages on different themes, an island
hub, all in 6 languages (es source, en, fr, de, it, ru), with free compressed photos and alt text.

## URLs (Spanish at the root; other languages use their translated segment, see SEGMENTS in src/lib/i18n/config.ts)

| Page | es | en | de |
|---|---|---|---|
| Island hub | `/tenerife` | `/en/tenerife` | `/de/teneriffa` |
| Place hub (region / municipality / existing zone) | `/tenerife/<place>` | `/en/tenerife/<place>` | `/de/teneriffa/<place>` |
| Things to do in a place | `/tenerife/<place>/que-hacer` | `/en/tenerife/<place>/things-to-do` | `/de/teneriffa/<place>/unternehmungen` |
| Top 10 index | `/tenerife/top-10` | `/en/tenerife/top-10` | `/de/teneriffa/top-10` |
| Top 10 page | `/tenerife/top-10/<slug-es>` | `/en/tenerife/top-10/<slug-en>` | `/de/teneriffa/top-10/<slug-de>` |

- "Things to do" segment: es `que-hacer`, en `things-to-do`, fr `que-faire`, de `unternehmungen`, it `cosa-fare`, ru `chem-zanyatsya`.
- fr / it / ru follow the same pattern with their `tenerife` segment.
- **Place slugs are shared by all languages** (proper names, like the existing zone slugs). Top 10 slugs are translated per language.
- The existing route `/tenerife/[zona]/[categoria]` stays. `que-hacer` (and its translations) and `top-10` are static segments, so they win over the dynamic ones. A category may never be named like them.

## Hierarchy (breadcrumbs: Inicio › Tenerife › Región › Municipio › Zona)

Regions (slug → name es):
- `norte`: Norte de Tenerife.
- `sur`: Sur de Tenerife.
- `oeste`: Oeste e Isla Baja.
- `area-metropolitana`: Santa Cruz, La Laguna y el nordeste.
- `anaga`: Macizo de Anaga. This is an existing zone slug: the zone page becomes the region hub too.
- `teide`: Parque Nacional del Teide. This is an existing zone slug as well.

Municipalities (31) with their region:
- **area-metropolitana:** santa-cruz-de-tenerife*, la-laguna*, tegueste, el-rosario.
- **norte:** tacoronte, el-sauzal, la-matanza-de-acentejo, la-victoria-de-acentejo, santa-ursula, la-orotava*, puerto-de-la-cruz*, los-realejos, san-juan-de-la-rambla, la-guancha, icod-de-los-vinos.
- **oeste:** garachico*, el-tanque, los-silos, buenavista-del-norte, santiago-del-teide, guia-de-isora.
- **sur:** adeje, arona, san-miguel-de-abona, vilaflor-de-chasna, granadilla-de-abona, arico, fasnia, guimar, arafo, candelaria.

\* These slugs are also existing zones, so the place hub and the zone page are the same page. `la-laguna` is the municipality San Cristóbal de La Laguna.

Existing zones that are areas inside a municipality get `parent`:
- costa-adeje → adeje
- los-cristianos → arona
- playa-de-las-americas → arona (the strip is shared with Adeje; parent arona)
- los-gigantes → santiago-del-teide
- el-medano → granadilla-de-abona

Anaga and Teide are regions; Anaga spans Santa Cruz, La Laguna and Tegueste, and Teide spans La Orotava and others. Mention this in the text and link the municipalities.

## Data files (content/ at repo root)

```
content/places/places.json            language-neutral list (framework reads it)
content/places/<lang>/<slug>.json     texts per language
content/top10/topics.json             language-neutral list of topics
content/top10/<lang>/<key>.json       texts per language
content/images/images.json            all photos: file, size, credit, alt per language
public/places/<slug>/<name>.webp      compressed photos (places)
public/top10/<key>/<name>.webp        compressed photos (top 10 items)
```

`places.json`: `[{ "slug": "adeje", "type": "municipality", "region": "sur", "parent": "sur", "zone": false, "lat": 28.12, "lng": -16.73 }]`
- `type` is `region`, `municipality` or `zone`.
- `zone: true` when the slug is also an existing zone in src/lib/data/catalog.ts.
- `parent` is the region for municipalities, the municipality for zone-areas, and null for regions.

`content/places/<lang>/<slug>.json`:
```json
{
  "name": "Adeje",
  "hub": {
    "metaTitle": "≤60", "metaDescription": "70–155",
    "h1": "Adeje (Tenerife): guía del municipio",
    "h2": "Qué es Adeje y por qué visitarlo",
    "intro": "markdown, 60–120 words, keyword in the first sentence",
    "sections": [{ "h2": "…", "md": "markdown" }],
    "facts": [{ "label": "Región", "value": "Sur" }],
    "faq": [{ "q": "…", "a": "…" }]
  },
  "todo": {
    "metaTitle": "…", "metaDescription": "…",
    "h1": "Qué hacer en Adeje: 12 planes",
    "h2": "Qué hacer en Adeje según el tipo de viaje",
    "intro": "markdown",
    "items": [{ "title": "Barranco del Infierno", "md": "60–150 words", "image": "<image key or null>" }],
    "faq": [{ "q": "…", "a": "…" }]
  }
}
```

Rules:
- **Hub:** 500–900 words for municipalities, 900–1400 for regions. Sections cover where it is and how to get there, the main towns and areas, beaches or nature, food and local products, culture and festivals, best time to go, and where to stay (areas, not hotels).
- **Things to do:** 8–15 items.
- **Headings:** one H1. The first H2 contains the keyword together with the H1: place name, plus "qué hacer en X" on the todo page.
- **Internal links** in the markdown use the Spanish paths (the framework localises them): `/tenerife/<place>`, `/tenerife/<place>/que-hacer`, `/tenerife/top-10/<es-slug>`, category pages `/categoria-producto/<slug>`, zone × category `/tenerife/<zona>/<categoria>`, and existing landings.
  - 4–10 per page, keyword anchors, no generic anchors.
  - Always link parent and children, plus 2–3 neighbouring municipalities.

`topics.json`: `[{ "key": "playas", "slugs": { "es": "mejores-playas-de-tenerife", "en": "best-beaches-in-tenerife", … } }]`

`content/top10/<lang>/<key>.json`: `{ "metaTitle", "metaDescription", "h1", "h2", "intro", "items": [{ "rank": 1, "title", "place": "<place slug>", "md", "image" }], "outro", "faq" }`
- Exactly 10 items, each 80–160 words, and each linked to its place hub.

`content/images/images.json`:
`{ "<key>": { "file": "/places/adeje/barranco-del-infierno.webp", "w": 1200, "h": 800, "author": "…", "license": "CC BY-SA 4.0", "licenseUrl": "…", "source": "https://commons.wikimedia.org/…", "alt": { "es": "…", "en": "…", "fr": "…", "de": "…", "it": "…", "ru": "…" } }, … }`
- Image keys: `<place>-cover`, `<place>-<thing>`, `top10-<key>-<n>`.
- Credit line rendered for CC BY / CC BY-SA images.

## Accuracy (applies to all text)
- Only real, well-known facts: geography, landmarks, beaches, trails, dishes, festivals and towns.
- No invented businesses, opening hours, phone numbers or exact prices (typical ranges with "around" are fine).
- No private restaurants or bars ranked by name. Famous institutions and public places may be named: Loro Parque, Siam Park, Basílica de Candelaria, Pirámides de Güímar, Drago Milenario, Auditorio de Tenerife.
- Don't mix islands. Population and similar numbers only if well established, and rounded ("unos 47.000 habitantes").
- Link VengaPass offers only where they really fit (the real offers are the moto tours/rentals). Never claim a business is a partner.

## Implementation notes (framework, as built)

- **Island:** `content/places/<lang>/tenerife.json` (same shape as a place file; `places.json` may list it as `"type": "island"`) is the island hub `/tenerife`. Its `todo.items` are rendered **as a section of the island hub** ("Qué hacer en Tenerife: N ideas") with a link to the landing `/que-hacer-en-tenerife`, which owns that keyword. There is no island things-to-do page: `/tenerife/que-hacer` and its translations answer **301** to that landing (localised). The island's `todo.metaTitle/metaDescription/h1/h2` are not used.
- **Top 10 index** (`/tenerife/top-10`): titles and intro come from the framework (no content file).
- **Languages:** a page is indexable (hreflang, sitemap, `index`) only in the languages whose own file exists. Other languages answer 200 with the fallback text (lang → en → es), `noindex, follow`, the same policy as the catalogue, landings and zone guides. The island hub is indexable where `tenerife.json` or at least one region file exists; the top-10 index where at least one top-10 file exists.
- **Existing zones** (`zone: true`): the zone page stays (offers, zone guide, map) and, in a language with the place file, takes the hub's `h1`, `metaTitle` and `metaDescription`, adds the hub's `h2` + `intro`, the facts, the child places and a link to the things-to-do page, and merges the hub FAQ. "Qué hacer en X" is then only the things-to-do page's keyword. The hub `sections` of zone places are not rendered (the zone guide covers them).
- **Links in the markdown:** Spanish canonical paths, localised by the framework. A link to a page that is not indexable in the page language becomes plain text; an unknown target is logged at build time and fails `tests/e2e/places.mjs`. **Blog links:** `/blog/<es-slug>` (or `/<lang>/blog/<slug>`) go to the post of the same translation group in the page language; with no post in that language (or not published yet) the anchor is plain text. A slug that matches neither a blog post nor an article in `docs/seo/articles/` fails the test.
- **Images:** `getImage` skips keys whose file is not in `public/` yet. A credit line is shown for every licence starting with `CC BY` (CC BY, CC BY-SA, any version).
- **Headings:** the places test accepts the first H2 when it shares a significant word with the H1, contains the place `name`, or starts with the H1's first four words.
