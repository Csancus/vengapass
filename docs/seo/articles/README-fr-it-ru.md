# Blog articles: fr, it, ru

Source plan: `docs/seo/blog-plan.md` (sections 5, 6, 7 and the cross-language map in section 8). One file per article: `docs/seo/articles/<lang>/<slug>.md`. YAML frontmatter matches the `BlogPost` fields; `cover` (`/blog/<group>/<name>.webp`, a file in `public/`) is the cover image and wins over the older `coverKey` (a key of `IMG` in `src/lib/data/catalog.ts`). In-article photos are single-line `<figure><img …><figcaption>…</figcaption></figure>` blocks; sources and licences are in `docs/seo/image-credits.md`. Body word counts below are `wc -w` on the body (frontmatter excluded). Every article has `publishedAt: 2026-12-09`.

| lang | slug | group | primary keyword | words |
|---|---|---|---|---|
| fr | que-faire-a-tenerife | g-b-sights | que faire a tenerife | 1505 |
| fr | randonnee-tenerife-plus-beaux-sentiers | g-i-hiking | randonnée tenerife | 1438 |
| fr | activites-excursions-tenerife | g-c-excursions | activité tenerife | 1367 |
| fr | tenerife-en-fevrier-carnaval | g-carnival | tenerife en février | 1459 |
| fr | que-manger-a-tenerife-specialites | g-a-food | papas arrugadas | 1412 |
| fr | plongee-snorkeling-jet-ski-tenerife | g-e-water | plongée tenerife | 1396 |
| fr | puerto-de-la-cruz-que-faire | g-g-north | puerto de la cruz tenerife | 1394 |
| fr | que-faire-tenerife-sud | g-h-south | que faire tenerife sud | 1268 |
| it | cosa-vedere-a-tenerife-itinerario | g-b-sights | cosa vedere a tenerife | 1537 |
| it | capodanno-natale-tenerife | g-capodanno | capodanno tenerife | 1329 |
| it | discoteche-vita-notturna-tenerife | g-f-nightlife | discoteche tenerife | 1273 |
| it | cosa-mangiare-a-tenerife-piatti-tipici | g-a-food | papas arrugadas | 1291 |
| it | escursioni-tenerife-prezzi | g-c-excursions | escursioni tenerife | 1309 |
| it | los-cristianos-playa-de-las-americas-cosa-fare | g-h-south | los cristianos tenerife | 1292 |
| it | carnevale-tenerife-2027 | g-carnival | carnevale tenerife | 1282 |
| it | noleggio-moto-scooter-tenerife | g-d-moto | noleggio moto tenerife | 1320 |
| ru | chto-posmotret-na-tenerife | g-b-sights | что посмотреть на тенерифе | 1050 |
| ru | ekskursii-na-tenerife-na-russkom | g-c-excursions | экскурсии на тенерифе | 1050 |
| ru | kanarskaya-kukhnya-chto-poprobovat | g-a-food | канарская кухня | 1051 |
| ru | anaga-i-ushchele-maska | g-i-hiking | ущелье маска | 1053 |
| ru | yug-tenerife-kosta-adekhe-los-kristianos | g-h-south | коста адехе что посмотреть | 1031 |
| ru | sever-tenerife-puerto-de-la-krus-orotava-garachiko | g-g-north | санта крус де тенерифе что посмотреть | 1039 |
| ru | more-na-tenerife-progulki-yakhty-dayving | g-e-water | тенерифе серфинг | 1052 |
| ru | arenda-mototsikla-tenerife | g-d-moto | аренда мотоцикла тенерифе | 1055 |

## Notes for the integrator

- **Groups:** the letters follow the plan's map: A food, B sights, C excursions, D moto, E water, F nightlife, G north, H south, I hiking. FR-4 and IT-7 share `g-carnival`, because the map puts them in the same "Karnevál 2027" row. IT-2 has its own group, `g-capodanno`.
- **relatedOffers:** these hold only the real motorbike tours and Voge rentals. The food, nightlife, carnival and Capodanno articles have `[]`, and so do the fr and ru water-sports articles.
- **Links:** they use localised paths: `/fr/categorie/…`, `/it/categoria/…`, `/ru/kategoriya/…`, `/<lang>/tenerife/<zone>`, `/<lang>/produit|prodotto|produkt/<offer>`, the localised landing slugs from `slugs.ts`, and sibling articles at `/<lang>/blog/<slug>`. The business line points to `/fr/professionnels`, `/it/per-le-aziende` or `/ru/dlya-biznesa`.
- **Links to existing posts:** these posts exist only in es and en so far, so the links use their Spanish paths (`/blog/<es-slug>`). Repoint them once the fr, it or ru translations exist.
- **Slug clash:** the blog post `/fr/blog/que-faire-a-tenerife` has the same slug as the landing page `/fr/que-faire-a-tenerife`. The article links to the landing page, but the two may compete in search.
- **Primary keyword wording:** where the bare search string is ungrammatical, the title and intro use the natural form (for example "Capodanno a Tenerife", "Коста-Адехе: что посмотреть"). The exact string is kept in `primaryKeyword`.
- **Dates:** the only 2027 date stated is Mardi gras / Ash Wednesday (9 and 10 February 2027). Readers are pointed to the official programme from the Santa Cruz town hall.
