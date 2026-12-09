# Blog articles: es, en-GB, de

24 articles (8 per language) following `docs/seo/blog-plan.md` sections 2–4. Frontmatter matches `BlogPost` fields (`cover` is a `/blog/<group>/<name>.webp` file in `public/` and wins over the older `coverKey`, an `IMG` key from `src/lib/data/catalog.ts`; in-article photos are single-line `<figure>` blocks, credits in `docs/seo/image-credits.md`). Word count = body text (tags stripped), FAQ included. publishedAt: 2026-12-09.

Groups: shared letters from the plan's cross-language map (`g-a-food`, `g-b-sights`, `g-c-excursions`, `g-d-moto`, `g-e-water`, `g-g-north`, `g-h-south`, `g-i-hiking`, `g-f-nightlife`); single-market topics use `g-<lang>-<slug-first-word>`, with the second word added where the first word collided (`mejores-…`, `best-…`).

## es

| File | lang | slug | group | primary keyword | words |
|---|---|---|---|---|---|
| `es/actividades-acuaticas-tenerife-moto-de-agua-buceo-kayak.md` | es | actividades-acuaticas-tenerife-moto-de-agua-buceo-kayak | g-e-water | jet ski tenerife | 1339 |
| `es/alquilar-moto-en-tenerife.md` | es | alquilar-moto-en-tenerife | g-d-moto | alquiler moto tenerife | 1452 |
| `es/comida-tipica-de-tenerife.md` | es | comida-tipica-de-tenerife | g-a-food | comida tipica tenerife | 1534 |
| `es/donde-comer-en-la-laguna.md` | es | donde-comer-en-la-laguna | g-es-donde | restaurantes la laguna | 1508 |
| `es/mejores-brunch-tenerife.md` | es | mejores-brunch-tenerife | g-es-mejores-brunch | brunch tenerife | 1299 |
| `es/mejores-guachinches-tenerife-por-zonas.md` | es | mejores-guachinches-tenerife-por-zonas | g-es-mejores-guachinches | guachinches tenerife | 1575 |
| `es/que-ver-norte-tenerife-orotava-puerto-garachico.md` | es | que-ver-norte-tenerife-orotava-puerto-garachico | g-g-north | que ver en la orotava | 1510 |
| `es/restaurantes-santa-cruz-de-tenerife.md` | es | restaurantes-santa-cruz-de-tenerife | g-es-restaurantes | restaurantes santa cruz de tenerife | 1362 |

## en

| File | lang | slug | group | primary keyword | words |
|---|---|---|---|---|---|
| `en/adventure-activities-tenerife.md` | en | adventure-activities-tenerife | g-e-water | jet ski tenerife | 1315 |
| `en/best-beach-clubs-tenerife.md` | en | best-beach-clubs-tenerife | g-en-best-beach | beach clubs tenerife | 1274 |
| `en/best-restaurants-costa-adeje.md` | en | best-restaurants-costa-adeje | g-en-best-restaurants | restaurants in costa adeje | 1539 |
| `en/best-tenerife-excursions-prices.md` | en | best-tenerife-excursions-prices | g-c-excursions | tenerife excursions | 1373 |
| `en/los-cristianos-restaurants-bars-things-to-do.md` | en | los-cristianos-restaurants-bars-things-to-do | g-h-south | los cristianos restaurants | 1285 |
| `en/tenerife-food-guide-what-to-eat.md` | en | tenerife-food-guide-what-to-eat | g-a-food | mojo sauce | 1333 |
| `en/things-to-do-in-puerto-de-la-cruz.md` | en | things-to-do-in-puerto-de-la-cruz | g-g-north | things to do in puerto de la cruz | 1274 |
| `en/veronicas-tenerife-nightlife-guide.md` | en | veronicas-tenerife-nightlife-guide | g-f-nightlife | veronicas tenerife | 1275 |

## de

| File | lang | slug | group | primary keyword | words |
|---|---|---|---|---|---|
| `de/kanarische-kueche-teneriffa-essen.md` | de | kanarische-kueche-teneriffa-essen | g-a-food | teneriffa essen | 1325 |
| `de/motorrad-mieten-teneriffa.md` | de | motorrad-mieten-teneriffa | g-d-moto | motorrad mieten teneriffa | 1298 |
| `de/puerto-de-la-cruz-tipps.md` | de | puerto-de-la-cruz-tipps | g-g-north | teneriffa puerto de la cruz | 1297 |
| `de/teneriffa-aktivitaeten-ausfluege.md` | de | teneriffa-aktivitaeten-ausfluege | g-c-excursions | teneriffa aktivitäten | 1294 |
| `de/teneriffa-mit-kindern.md` | de | teneriffa-mit-kindern | g-de-teneriffa | teneriffa mit kindern | 1322 |
| `de/teneriffa-schnorcheln-tauchen-surfen.md` | de | teneriffa-schnorcheln-tauchen-surfen | g-e-water | teneriffa tauchen | 1329 |
| `de/teneriffa-sehenswuerdigkeiten-geheimtipps.md` | de | teneriffa-sehenswuerdigkeiten-geheimtipps | g-b-sights | teneriffa sehenswürdigkeiten | 1373 |
| `de/wandern-teneriffa-schoenste-routen.md` | de | wandern-teneriffa-schoenste-routen | g-i-hiking | teneriffa wandern | 1328 |
## Notes

- No topics dropped. Paths are already localised (es: /tenerife, /categoria-producto, /blog; en: /en/tenerife, /en/category, /en/blog; de: /de/teneriffa, /de/kategorie, /de/blog). Links to new posts point to slugs in this folder, so publish them together or check for dead links.
- German has no existing blog posts, so DE articles only cross-link each other.
- The DE-6 blog slug `teneriffa-mit-kindern` is the same as the DE landing `/de/teneriffa-mit-kindern`. The paths are different (/de/blog/...), but consider canonical/linking between them.
- `relatedOffers` and `offer-card` blocks use only the 6 real Teide Moto Experience slugs. No demo vendors are named. Restaurant and nightlife round-ups describe areas, not named venues.
- ES-2: the plan's H2 'Herradores y La Noria' was corrected (La Noria is in Santa Cruz, not La Laguna).
