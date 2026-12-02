# SEO-kutatás: kereslet Tenerifére (ES + EN)

Dátum: 2026-12-02.

## Forrás és költség

- **DataForSEO: nem futott, költség 0 USD.** A `joszaki-hu-seo-sites-abroad-research/dfs/` mappában megvan a `dfs.py`, de a `dfs.cred` fájl hiányzik, más helyen sem találtam hitelesítőt. A lekérdezések kész: `.scratch/d.py` (nincs commitolva), és két kulcsszólista (ES 100, UK/EN 85 kifejezés). Becsült költség: 2 × 0,075 USD volumen + kb. 0,03 USD SERP. **Ha megvan a cred, egy futtatás, és ide jönnek a számok.**
- Helyette: **Google Autocomplete** (ingyenes, valós gépelt lekérdezések, ES és UK beállítással, 30 alapkifejezés) és **SERP-szemle** (kézi keresés a fő kifejezésekre).
- Ezért **a volumenek itt nincsenek mérve**, csak sorrend és minta. Ne kezeld számként.

## Amit az autocomplete mutat

| Téma | ES (Spanyolország) | EN (Egyesült Királyság) |
|---|---|---|
| Sziget általában | „que hacer en tenerife” + *con niños*, *en 3/4/5/7 días*, *sur*, *norte*, *en noviembre/diciembre* | „things to do in tenerife” + *south*, *with kids*, *for adults*, *in november/december/january*, *costa adeje*, *playa de las americas* |
| Települések | „que hacer en los cristianos / puerto de la cruz / santa cruz / la laguna / el medano” + *hoy*, *con niños*, *si llueve*, *este fin de semana*, *gratis* | „things to do in costa adeje / los cristianos / playa de las americas / puerto de la cruz” + *for couples*, *for families*, *at night*, *when it rains*, *at christmas* |
| Éttermek | „restaurantes costa adeje / los cristianos” + *mejor valorados*, *baratos*, *canarios*, *italianos*, *playa* | „costa adeje restaurants” + *with a view*, *on the beach*, *best*, *christmas day*, „best restaurants costa adeje fanabe” |
| Kerületek | – | „la caleta tenerife restaurants / things to do”, „san eugenio tenerife restaurants / shopping centre” |
| Spa | „spa tenerife sur / costa adeje / las americas / puerto de la cruz / norte” | „spa tenerife south” |
| Élmények | „excursion teide” + *teleférico*, *estrellas*, *noche*, *desde puerto de la cruz*; „avistamiento de ballenas tenerife” + *los gigantes*, *los cristianos*, *puerto colon*, *precios* | „teide tour” + *with cable car*, *from costa adeje / los cristianos*; „whale watching tenerife” + *season*, *los gigantes*, *costa adeje*; „boat trip tenerife” + *costa adeje*, *los gigantes*, *to la gomera* |
| Gasztro-kultúra | „guachinches tenerife” + *norte*, *sur*, *puerto de la cruz*, *cerca de mi* | – |
| Ajándék | „bonos regalo tenerife” (a „regalo tenerife” többi része állatos apró) | – |
| Ajánlatok | „ofertas tenerife” = szinte csak **utazási csomag** (vuelo + hotel, todo incluido) | – |

## SERP-kép

- **„qué hacer en Costa Adeje”**: utazási blogok (viajeroscallejeros, canarias-lovers, capturetheatlas), szállodaláncok guide-jai (Barceló), GuruWalk, Expedia. Helyi ajánlatoldal nincs az első oldalon.
- **„things to do in Costa Adeje”**: Hotels.com, Expedia, TUI, Thomas Cook, Culture Trip, GuruWalk. Minden találat „lista + Puerto Colón + Siam Park + bálnales”.
- **„spa tenerife sur oferta circuito”**: Spalopia (aggregátor), szállodai spák saját oldalai (Hard Rock, Meliá), Musement. Ár csak kevés helyen.
- **Következtetés:** a nagy informatív kifejezéseken (que hacer / things to do) blogok és OTA-k vannak; egy friss domain ott hónapok alatt jut előre. A **település × téma** és **kerület** long-tail (la caleta restaurants, things to do in costa adeje for couples, spa tenerife sur) gyengébb versenyű, és jól illik az ajánlatainkhoz.

## Oldalterv (ebből épült)

| Szándék | Oldal | Állapot |
|---|---|---|
| que hacer en {település} / things to do in {town} | `/tenerife/{zona}` 12 zóna, saját útmutatószöveg ES+EN, GYIK (con niños, si llueve, de noche, cómo llegar), FAQPage + BreadcrumbList + ItemList | **kész** |
| restaurantes {település} / {town} restaurants | a zóna-meta title-ben is (Costa Adeje, Los Cristianos, Las Américas), `/tenerife/{zona}/restaurantes` (≥ 3 ajánlattól indexelt) | kész, ajánlatra vár |
| la caleta / san eugenio / fañabé / playa del duque | `/tenerife/costa-adeje/{kerulet}` 4 kerületoldal ES+EN | **kész** |
| que hacer en costa adeje (blog-formátum) | `/blog/que-hacer-en-costa-adeje-guia` + EN | **kész** |
| excursion teide / teide tour with cable car | `/blog/excursion-al-teide-guia` + EN, motoros túra-ajánlat beágyazva | **kész** |
| spa tenerife sur / spa tenerife south | `/blog/spa-sur-de-tenerife-como-elegir` + EN, link `/spa-tenerife` | **kész** |
| que hacer en tenerife en noviembre/diciembre, things to do in tenerife in winter | `/blog/que-hacer-en-tenerife-en-invierno` + EN | **kész** |
| whale watching / avistamiento | meglévő `ver-delfines-en-tenerife` cikk (átvéve a motorba) | kész |
| guachinches | meglévő cikk (átvéve) | kész |

## Következő lépések

1. `dfs.cred` megszerzése → volumen + SERP-futás (≈ 0,2 USD), a fenti táblába számok.
2. Új cikkek a long-tail mintákra: *things to do in costa adeje for couples*, *que hacer en los cristianos con niños*, *boat trip tenerife to la gomera*, *restaurantes canarios costa adeje* (csak ha van partner).
3. Kerületoldal Las Américas-ra (Las Verónicas, Troya) és Los Cristianosra, ha a volumen igazolja.
4. A zóna × kategória oldalak csak 3 ajánlattól indexelődnek: a partnerszerzést a Costa Adeje restaurantes / bienestar párosra érdemes fókuszálni.
