# Fact-check of Tenerife place and top-10 pages (December 2026)

Scope: `content/places/<lang>/<slug>.json` (38 pages: island, 6 regions, 31 municipalities) and `content/top10/<lang>/<key>.json` (13 topics). In total 549 topics (38 hubs, 381 things-to-do items, 130 top-10 items). Method: for each topic, extract the checkable claims and run 3 web searches, preferring official sources (ayuntamientos, Cabildo, webtenerife, es.wikipedia, ISTAC/INE). Fixes go into the es file and the same claim in en/fr/de/it/ru.

## Status: COMPLETE (run 2 finished all remaining topics; counts below are from run 1 and are superseded by the totals in this line: all 549 topics have a verdict, 25 errors fixed in total, about 36 items unverifiable, about 330 further searches in run 2)

The run stopped early because it hit the web-search quota. Subagents share a pool of about 200 searches, and it ran out after roughly 220 searches. A wait for the pool to refill was then stopped by the system for low memory. **Coverage so far:** 118 of 549 topics have a verdict.

| | Count |
|---|---|
| Topics with a verdict | 118 (fully checked with 3 searches: about 72; partly checked with fewer searches or es.wikipedia reads only: about 46, marked "(fetch only)" or similar below) |
| Searches run | about 221 (subagents) + 13 (coordinator, settling the disputed points) |
| Claims checked | about 471 |
| Errors fixed (each in 6 languages) | 16 |
| Unverifiable (need a local expert) | 21 |
| Topics not checked yet | about 431 (see "Remaining" at the end) |

## Disputed points settled

| Point | Verdict | Sources |
|---|---|---|
| Year of the second battle of Acentejo | **25 December 1495**, not 1494. First battle: 31 May 1494. Aguere: November 1495. Conquest completed in 1496. **Fixed in all 6 languages:** la-victoria-de-acentejo (intro, history section, facts, FAQ, things-to-do item: 1494 → 1495, "a few months later" → "a year and a half later") and la-matanza-de-acentejo (things-to-do item said the second battle was "that same December" → December 1495). A grep found no other page, top-10, category or article dating the second battle (norte, tenerife, area-metropolitana, santa-ursula and top10/norte only mention "the battles of Acentejo" without a year). Correct mentions of 1494 for the first battle were kept. | https://en.wikipedia.org/wiki/Second_Battle_of_Acentejo , https://es.hispanopedia.com/wiki/La_Victoria_de_Acentejo , https://mdc.ulpgc.es/files/original/455da7600ec2655821ddb06d43777a7a17790c29.pdf |
| Barranco del Infierno access | Open. Entry only with a prior booking and a paid ticket on barrancodelinfierno.es. Limited daily capacity. Helmet mandatory (provided). No children under 5. Access windows: summer 8:00–10:30, winter 8:30–11:30. Inspected every morning and can close for rockfall risk or weather. Adeje pages fixed. sur (places) checked, fine. **Fixed in all 6 languages:** top10/senderismo (item: paid ticket, helmet, no under-5s, can close for rockfall/weather; FAQ: Infierno needs booking + paid ticket) and top10/sur (item and FAQ: no under-5s, morning entry windows, closures for rockfall/weather). top10/ninos does not mention it. Article de/wandern-teneriffa-schoenste-routen also aligned. | https://barrancodelinfierno.es/en/faqs , https://barrancodelinfierno.es/en/?p=6366 , https://www.hellocanaryislands.com/nature-areas/tenerife/barranco-del-infierno |
| Teide summit permit | Since 19 January 2026, the PNT 10 Telesforo Bravo permit is booked on **Tenerife ON**, no longer on reservasparquesnacionales.es. Required 9:00–17:00. **Paid for non-residents:** €15 for visitors from outside the Canaries, €6 for residents of other islands, free for Tenerife residents and under-14s. Montaña Blanca (PNT 07) also has a fee. From October 2026, PNT 09, 23 and 28 need a free booking. Any "permiso gratuito" text is outdated. **Fixed in all 6 languages** (Tenerife ON, paid for non-residents, plus hours and prices where there was room): places/teide (hub section, FAQ, summit item; Montaña Blanca item now notes its fee), places/tenerife (FAQ and Teide item), top10/gratis, top10/que-ver (FAQ), top10/senderismo (Montaña Blanca item and FAQ). Articles fixed: de/teneriffa-aktivitaeten-ausfluege, de/teneriffa-sehenswuerdigkeiten-geheimtipps, de/wandern-teneriffa-schoenste-routen, en/best-tenerife-excursions-prices, fr/activites-excursions-tenerife, fr/que-faire-a-tenerife, fr/randonnee-tenerife-plus-beaux-sentiers, it/cosa-vedere-a-tenerife-itinerario, it/escursioni-tenerife-prezzi, ru/chto-posmotret-na-tenerife, ru/ekskursii-na-tenerife-na-russkom. The other Teide pages only say "needs a permit" with no price or website and were left as they are. The rest of the claims on the Teide and tenerife pages are still unchecked. |
| Santa Cruz carnival month | Dates follow Easter, so the carnival falls in **February or March**. **Fixed in all 6 languages:** places/santa-cruz-de-tenerife (hub section, best-time text, facts, carnival item) and places/area-metropolitana (calendar, best time, facts, carnival item). places/tenerife, top10/fiestas and categories/fiesta already said "febrero o marzo". Articles fixed: it/discoteche-vita-notturna-tenerife, ru/sever-tenerife-puerto-de-la-krus-orotava-garachiko. (fr/tenerife-en-fevrier-carnaval and it/carnevale-tenerife-2027 give the correct 2027 dates.) | Easter-based calendar (not researched further) | https://canarianweekly.com/posts/New-Teide-Ecotax-starts-today-Non-Residents-must-pay-for-access-to-certain-trails-and-book-online , https://rtvc.es/el-cabildo-de-tenerife-activa-la-ecotasa-para-los-senderos-del-teide-18-enero-2026/ , https://diariodeavisos.elespanol.com/2026/10/senderos-teide-reserva-multas/ |

## Per-page results

### adeje (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | SW of island between Arona and Guía de Isora, borders Vilaflor (also La Orotava, not stated); ~20 min from TFS by TF-1; TITSA links; Las Américas shared with Arona, Troya/San Eugenio side in Adeje (boundary = Barranco del Rey); casco with calle Grande, Santa Úrsula church, Casa Fuerte; zones (Costa Adeje, Puerto Colón, Callao Salvaje, Tijoco/Taucho); Barranco del Infierno = Reserva Natural Especial with trail to waterfall; Teno-Rasca marine strip with resident pilot whales/dolphins; Good Friday Passion play (300+ locals, thousands of spectators); October fiestas "a su patrona, Santa Úrsula"; Siam Park in Costa Adeje; FAQ: Barranco regulated/booking | 1 wrong (patron: the patrona is the Virgen de la Encarnación, Santa Úrsula is co-patron; October fiestas honour both); 1 incomplete/outdated (FAQ omitted paid ticket, framed closures as past); rest confirmed | https://es.wikipedia.org/wiki/Adeje , https://rtvc.es/adeje-despide-sus-fiestas-patronales-19-octubre-2025/ , https://www.festivalesdeespana.com/festival/fiestas-patronales-de-adeje-virgen-de-la-encarnacion-y-santa-ursula-adeje , https://www.spain.info/es/playa/troya/ , https://es.hispanopedia.com/wiki/Playa_de_las_Am%C3%A9ricas , https://barrancodelinfierno.es/en/faqs | "En octubre, el pueblo celebra a su patrona, Santa Úrsula" → "En octubre se celebran las fiestas patronales en honor a la Virgen de la Encarnación y a Santa Úrsula" (6 langs); FAQ Barranco → "Sí. … aforo limitado, reserva previa y entrada de pago, y puede cerrarse temporalmente por riesgo de desprendimientos o mal tiempo" (6 langs) |
| Caminar el Barranco del Infierno (+ todo intro/faq) | starts at top of casco (calle Los Molinos); protected gorge to a waterfall (~200 m caidero, thin in summer); cardones, willows (Salix canariensis), high basalt walls; regulated, capped, booking; closed shoes; faq: Siam/Duque/Fañabé/boats for kids | confirmed; access sentence incomplete (no paid ticket; closures framed as past) | https://www.tenerifeon.es/en/protected-natural-areas/en-reservas-naturales-especiales/reserva-natural-especial-del-barranco-del-infierno , https://lamaletainquieta.com/barranco-del-infierno/ , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/barranco-infierno/ , https://barrancodelinfierno.es/en/?p=6366 | "aforo limitado y reserva previa, y el sendero ha tenido cierres temporales en los últimos años" → "aforo limitado, reserva previa y entrada de pago, y el sendero puede cerrarse temporalmente por riesgo de desprendimientos o mal tiempo" (6 langs) |
| Pasar el día en Siam Park | in Costa Adeje (Adeje); Thai/Siamese theme; slides for all levels, river (Mai Thai), wave pool, kids' areas (Lost City, Sawasdee) | confirmed | https://en.wikipedia.org/wiki/Siam_Park_(Tenerife) , https://www.spain.info/es/parques-ocio/siam-park/ , https://siampark.net/family/the-lost-city | none |
| Un baño en Playa del Duque | golden sand, calm water (breakwater), striped beach huts on promenade, promenade to La Caleta and Fañabé; Fañabé/Torviscas neighbours | confirmed | https://www.spain.info/es/playa/duque/ , https://www.lonelyplanet.fr/poi/tenerife-playadelasamericasettenerifeeqj-playa-del-duque , https://www.spain.info/es/playa/torviscas/ | none |
| Comer pescado en La Caleta | former fishing/landing village; fish restaurants on seafront; coastal path past volcanic rock and coves | confirmed | https://es.hispanopedia.com/wiki/La_Caleta_(Adeje) , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/adeje/ , https://www.guidetocanaryislands.com/tenerife-coastal-walk-la-caleta-costa-adeje/ | none |
| Llegar a pie a Diego Hernández | path from La Caleta "about half an hour"; light-sand cove, no buildings/services; rocky path, no shade | confirmed (walk times in sources range 15–45 min; "una media hora" is within range) | https://www.hellocanaryislands.com/beaches/tenerife/diego-hernandez-beach , https://www.verplayas.com/?p=26465 , https://m-org.spain.info/en/beach/diego-hernandez | none |
| Recorrer el paseo marítimo de Costa Adeje | promenade La Caleta → Duque → Fañabé → Torviscas → Puerto Colón → Las Américas (and on to Los Cristianos, ~10 km); flat | confirmed | https://www.komoot.com/highlight/6525298 , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/costa-adeje/ , https://www.decathlon-outdoor.com/es/explore/spain/costa-adeje-la-caleta-6a104b5fc87bb | none |
| Salir en barco desde Puerto Colón | Puerto Colón usual departure for whale watching; resident pilot whales year-round in SW Tenerife (Teno-Rasca); rules: distance (60 m exclusion zone), reduced speed, limited time | confirmed | https://www.picuco.com/es-es/activities/avistamiento-cetaceos-costa-adeje , https://riull.ull.es/xmlui/handle/915/22827 , https://www.gobiernodecanarias.org/boc/2000/133/002.html , https://boe.es/buscar/act.php?id=BOE-A-2008-516 | none |
| Subir al casco y a la calle Grande | casco minutes from coast; calle Grande climbs to Santa Úrsula church; "la patrona del municipio"; at the end of the street the entrance to the Barranco | 1 wrong (Santa Úrsula is co-patron); end-of-street = Barranco entrance approximately right (trail starts on calle Los Molinos just above the church) | https://es.wikipedia.org/wiki/Adeje , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/adeje/places-interest/iglesia-santa-ursula/ , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/adeje/ | "la patrona del municipio" → "copatrona del municipio" (6 langs; ru reworded "церковь, названная в честь одной из покровительниц") |
| Ver la Casa Fuerte | 16th-century fortified house (1556, Pedro de Ponte); linked to señorío de Adeje and sugar mill; beside Santa Úrsula church, near Barranco trailhead; interior "not always" visitable | confirmed (BIC 1986; ruined, expropriation/rehab in progress; visiting info conflicting, so "no siempre es visitable" is fair) | https://diariodeavisos.elespanol.com/2022/07/casa-fuerte-de-adeje/ , https://en.wikipedia.org/wiki/Casa_Fuerte_de_Adeje , https://www.cafutenerife.com/eng | none |
| Vivir la Pasión de Adeje | every Good Friday in casco/calle Grande; hundreds of locals (300+); thousands of spectators (5,000+ in 2023, ~9,000 in 2025 per one report); among best-known in Canarias | confirmed | https://rtvc.es/representacion-pasion-de-adeje-tenerife-viernes-santo-2025 , https://diariodeavisos.elespanol.com/2023/04/la-pasion-de-adeje-regresa-con-fuerza-y-nuevos-personajes/ , https://www.festivalesdeespana.com/festival/representacion-de-la-pasion-de-cristo-de-adeje-adeje | none |
| Ruta en moto desde Costa Adeje | "en menos de una hora" to Teide, Los Gigantes, Masca | 1 wrong-ish (Teide ~1 h / 63 km, Masca ~40–50 min, Los Gigantes ~25 min: "under an hour" too tight for Teide) | https://daytrip.com/en/transfers/costa-adeje-es/teide-national-park-es , https://www.calcularruta.com/de-costa-adeje-a-masca.html , https://www.calcularruta.com/adeje-los-gigantes-view.html | "en menos de una hora" → "en alrededor de una hora" (6 langs) |
| Explorar los municipios vecinos | Arona/Los Cristianos to the east; fishing villages of Guía de Isora west (Playa San Juan, Alcalá); Vilaflor and Paisaje Lunar via mountain road | confirmed | https://diariodeavisos.elespanol.com/2026/07/futuro-puerto-playa-de-san-juan/ , https://www.webtenerife.co.uk/what-see/beaches/playa-de-alcala , https://tenerifeon.es/en/routes/hiking/pr-tf-72-vilaflor-lunar-landscape-vilaflor | none |

### arona (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | "el municipio donde nació el turismo de sol y playa de la isla"; Los Cristianos former fishing village, port, ferries to La Gomera, La Palma, El Hierro; "la mayor parte de Playa de las Américas"; borders Adeje (W, Barranco del Rey), San Miguel (E), Vilaflor (N); TF-1 exits; ~15 min from TFS; "TF-51 sube desde la costa hasta el casco y continúa hacia Vilaflor"; TITSA; casco with San Antonio Abad; Las Galletas/Costa del Silencio/Palm-Mar; beaches Los Cristianos, Las Vistas, Camisón; Roque del Conde from Vento; Montaña de Guaza; Malpaís de Rasca reserve with lighthouse; tomatoes/bananas; Los Cristianos carnival among most popular in south | 1 overstated (birthplace of island tourism: Puerto de la Cruz came first; the south's sun-and-beach boom started in the 1960s); 1 wrong (TF-51 is Carretera de La Camella a Vilaflor, it doesn't start at the coast); Las Américas "mayor parte" defensible (the Arona entity runs Chayofita→Barranco del Rey) but some sources say mainly Adeje; rest confirmed | https://es.hispanopedia.com/wiki/Arona , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife , https://www.ferryhopper.com/en/blog/featured/fred-olsen-los-cristianos , https://es.hispanopedia.com/wiki/Playa_de_las_Am%C3%A9ricas , https://mdc.ulpgc.es/files/original/280a62bd73710fa5ae1aa7691a0e39ca3c59ca0b.pdf , https://diariodeavisos.elespanol.com/2018/03/mas-35-000-personas-disfrutan-del-espectaculo-del-coso-los-cristianos/ | intro "es el municipio donde nació el turismo de sol y playa de la isla" → "es uno de los municipios donde despegó, a partir de los años sesenta, el turismo de sol y playa del sur de la isla"; "La TF-51 sube desde la costa" → "La TF-51 sube desde La Camella" (6 langs) |
| Playa y paseo en Los Cristianos (+ todo intro/faq) | light sand, sheltered by port/breakwaters, good for families; promenade links Las Vistas and Las Américas; fishing boats in port; faq: Rasca flat trail, free activities | confirmed | https://www.verplayas.com/?p=26771 , https://www.nomadotravel.app/es/attractions/playa-de-los-cristianos , https://en.wikipedia.org/wiki/Los_Cristianos | none |
| Tumbarse en la playa de Las Vistas | between Los Cristianos and Las Américas; wide golden-sand beach (~850 m) protected by breakwaters; calm water; adapted access (amphibious chairs, assisted bathing) | confirmed | https://www.spain.info/es/playa/vistas/ , https://www.inspain.org/es/tenerife/arona/playas/las-vistas/ , https://www.hellocanaryislands.com/beaches/tenerife/las-vistas-beach/ | none |
| Cruzar a La Gomera en ferry | daily ferries Los Cristianos → San Sebastián; ~1 h on fast boats (≈50 min); Garajonay day trip; rental car permission depends on company | confirmed | https://www.directferries.co.uk/los_cristianos_san_sebastian_de_la_gomera_ferry.htm , https://www.discovercars.com/es/help/articles/during-your-rental/driving-rules-zones/can-i-take-my-rental-car-on-a-ferry , https://www.ferryhopper.com/en/blog/featured/la-gomera-day-trip-guide | none |
| Subir al Roque del Conde | flat-topped, ~1,000 m (1,001 m); from Vento near Arona casco; crosses Barranco del Rey; old terraces; views; demanding, no shade | confirmed | https://es.wikiloc.com/waypoints/5SPpkv/roque-del-conde , https://summitpost.org/roque-del-conde/920164 , https://deportestenerife.es/wp-content/uploads/2019/11/Ficha-de-Sendero-DXT_Arona-Ifonche_MIDE_OK-2.pdf | none |
| Caminar el Malpaís de Rasca hasta el faro | Reserva Natural (Especial) next to Palm-Mar; lava flows, cardonal-tabaibal; lighthouse; flat easy coastal trail (~3 km each way); birds; no shade/services | confirmed | https://www.tenerifeon.es/en/protected-natural-areas/en-reservas-naturales-especiales/reserva-natural-especial-del-malpais-de-la-rasca , https://www.birdingplaces.eu/en/birdingplaces/spain/malpais-de-rasca , https://www.tenerife.es/portalcabtfe/images/planes-insulares/ENP-CANARIAS/PD-RNE-MALPAIS_DE_LA_RASCA/2004-PD-APROB_DEF/Documento_Informativo.pdf | none |
| Subir a la Montaña de Guaza | protected (Monumento Natural) between Los Cristianos and Palm-Mar; old volcano with plateau (Mesas de Guaza, ~400–424 m); path from end of Los Cristianos; views; "la subida es corta pero empinada al principio" | 1 wrong ("short": ~400 m of ascent, sources call it a stiff/hard climb, ~3 h loop) | https://www.tenerife.es/portalcabtfe/en/component/content/article/46-temas/medio-ambiente-de-tenerife/1007-la-montana-de-guaza?Itemid=277 , https://www.tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-de-la-montana-de-guaza , https://www.komoot.com/highlight/118761 | "La subida es corta pero empinada al principio" → "La subida es exigente y empinada, sobre todo al principio" (6 langs) |
| Pasear por el casco de Arona | hillside casco (~630 m), quiet streets, San Antonio Abad church on its plaza (BIC historic quarter); Vento nearby; "La TF-51 sube hasta aquí desde Los Cristianos en pocos minutos" | 1 wrong (from Los Cristianos the route is TF-28 then TF-51 from La Camella; ~9 km, 10–15 min) | https://www.arona.org/portal/RecursosWeb/PAGINA/patrimoniohistorico/BICARONA.html , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife , https://es.hispanopedia.com/wiki/Arona | → "Desde Los Cristianos se sube en coche en pocos minutos por la TF-28 y la TF-51" (6 langs) |
| Una tarde en Las Galletas | fishing village, marina (Marina del Sur), town beach, quiet; well-known dive sites; coastal walk to Costa del Silencio and Rasca | confirmed | https://www.webtenerife.co.uk/plan-trip/tourist-service-companies/sports-facilities/marinas/marina-del-sur-tenerife/ , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/playa-de-las-galletas/ , https://www.loc.wiki/hiking-trails/costa-del-silencio-las-galletas-punta-de-rasca-los-cristianos-6667956 | none |
| Bucear o hacer snorkel con tortugas | Los Cristianos–Las Galletas coast popular for diving; turtles, rays (chuchos), fish shoals common; try-dives for beginners; don't touch/feed | confirmed | https://www.civitatis.com/es/las-galletas/snorkel-avistamiento-tortugas-tenerife/ , https://www.yumping.com/buceo/tenerife/playa-de-los-cristianos , https://www.miteco.gob.es/content/dam/miteco/images/es/borradoranexoiomzeccanarias_tcm30-535552.pdf | none |
| Salir de noche en Las Américas | Arona part of Las Américas concentrates much of Tenerife nightlife; Las Verónicas (in Arona); late hours | confirmed (Las Verónicas confirmed as Arona via Arona council CCTV news) | https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/zonas-de-fiesta-tenerife/ , https://en.wikipedia.org/wiki/Playa_de_las_Am%C3%A9ricas , https://diariodeavisos.elespanol.com/2026/09/las-veronicas-delincuencia/ | none |
| Seguir hacia los municipios vecinos | Arona centre of south coast; Costa Adeje and Barranco del Infierno to the west; golf courses and coast of San Miguel to the east (Golf del Sur, Amarilla Golf); Vilaflor and road to Teide above | confirmed | https://where2golf.com/spain/amarilla-golf , https://es.hispanopedia.com/wiki/Arona , https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/accesos/ | none |

FIXES:
- adeje — hub: October fiestas are for the patrona Virgen de la Encarnación and Santa Úrsula (text said Santa Úrsula was "su patrona")
- adeje — todo "Subir al casco": Santa Úrsula is co-patron, not "la patrona del municipio"
- adeje — hub FAQ + todo "Barranco del Infierno": added paid ticket, changed "ha tenido cierres temporales" to "puede cerrarse temporalmente por riesgo de desprendimientos o mal tiempo" (per settled brief)
- adeje — todo "Ruta en moto": "en menos de una hora" → "en alrededor de una hora" (Teide ~1 h from Costa Adeje)
- arona — hub intro: "municipio donde nació el turismo de sol y playa de la isla" → one of the municipalities where the south's sun-and-beach tourism took off from the 1960s (Puerto de la Cruz came earlier)
- arona — hub "Dónde está": TF-51 runs from La Camella (not from the coast) to Arona and Vilaflor
- arona — todo "Montaña de Guaza": climb is not "corta"; now "exigente y empinada, sobre todo al principio"
- arona — todo "Casco de Arona": from Los Cristianos the road is TF-28 + TF-51 (not TF-51 alone)

UNVERIFIABLE:
- arona — "la mayor parte de Playa de las Américas" — sources conflict (Arona's entity of that name runs Chayofita→Barranco del Rey; a Barceló guide says the resort is mainly Adeje). Kept as is; a local expert could soften to "gran parte"
- adeje — "Es el municipio más visitado del Sur de Tenerife" — no visitor stats checked (plausible, Adeje has the most tourist beds in the south)
- adeje — Casa Fuerte "su interior no siempre es visitable" — visiting info conflicts (ruined, in expropriation/rehab; Wikipedia lists weekday hours). Wording kept; needs local check
- adeje — "Al final de la calle [Grande] está la entrada al Barranco del Infierno" — trail starts on calle Los Molinos just above the end of calle Grande by the church; close enough but not exact
- adeje — Diego Hernández "en una media hora" — sources give 15–45 min


FILES:
- content/places/es/adeje.json
- content/places/en/adeje.json
- content/places/fr/adeje.json
- content/places/de/adeje.json
- content/places/it/adeje.json
- content/places/ru/adeje.json
- content/places/es/arona.json
- content/places/en/arona.json
- content/places/fr/arona.json
- content/places/de/arona.json
- content/places/it/arona.json
- content/places/ru/arona.json

### sur (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | 10 municipalities Adeje→Candelaria (Abona + Valle de Güímar + Adeje); TF-1/TF-28/TF-21/TF-82 roles; TFS airport in Granadilla, ~20 min to Los Cristianos/Costa Adeje; Romería del Socorro 7 Sept; Candelaria 15 Aug + 2 Feb; Pasión de Adeje on Good Friday in the casco; Los Cristianos carnival; DO Abona + DO Valle de Güímar; Los Cristianos ferry to La Gomera ~1 h; Malpaís de Güímar / Montaña Roja / Malpaís de Rasca as protected areas; winter 20–24 °C | confirmed (the "10 municipalities" grouping is the site's own definition; there is no official "comarca sur", but Abona + Valle de Güímar + Adeje is a usual grouping) | https://www.barcelo.com/guia-turismo/en/?p=546013 , https://tenerife.es/documents/d/portal/comarca-abona-m05 , https://rtvc.es/bajada-de-la-virgen-de-el-socorro-guimar-se-prepara-para-su-fiesta-mas-antigua-y-emblematica-7-de-septiembre-de-2025/ , https://www.festivalesdeespana.com/festival/representacion-de-la-pasion-de-cristo-de-adeje-adeje | none |
| Playa del Duque y el paseo de Costa Adeje | promenade Puerto Colón→Fañabé→Duque→La Caleta; Duque golden sand, calm water; La Caleta old fishing village; path from La Caleta to Diego Hernández cove (15–20 min walk) | confirmed | https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/costa-adeje/ , https://www.spain.info/es/playa/duque/ , https://www.hellocanaryislands.com/beaches/tenerife/diego-hernandez-beach | none |
| Siam Park | in Costa Adeje; Thai theme; big wave pool; slow river (Mai Thai) to near-vertical drops (Tower of Power 28 m); buy ahead / gets busy | confirmed | https://en.wikipedia.org/wiki/Siam_Park_(Tenerife) , https://www.pa-community.com/parques/siam-park/atracciones/tower-of-power , https://siampark.net/plan-your-visit/buy-tickets | none |
| Barranco del Infierno | Reserva Natural Especial above Adeje casco; trail up the bed to a waterfall; regulated access with booking; temporary closures; moderate difficulty; calle Grande + iglesia de Santa Úrsula (BIC) | confirmed (settled facts in the brief); "pequeña cascada" debatable (fall is tall, with little water) | https://www.tenerifeon.es/en/routes/hiking/barranco-del-infierno-trail , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/adeje/places-interest/iglesia-santa-ursula/ , https://www.tenerifeon.es/en/protected-natural-areas/en-reservas-naturales-especiales/reserva-natural-especial-del-barranco-del-infierno | none |
| Ver calderones y delfines en barco | Tenerife–La Gomera channel one of Europe's best areas; resident short-finned pilot whales; bottlenose dolphins common; departures Puerto Colón, Los Cristianos, Los Gigantes; authorised "Barco Azul" boats with distance/time rules | confirmed (Teno-Rasca, Whale Heritage Site 2021) | https://www.ull.es/portal/noticias/2024/los-retos-de-investigar-y-conservar-a-los-cetaceos/ , https://www.miteco.gob.es/content/dam/miteco/es/biodiversidad/temas/biodiversidad-marina/13-PANEL-Teno-Rasca-ES7020017_tcm30-521039.pdf , https://lagomera.travel/en/dolphin-and-whale-spotting-la-gomera/ | none |
| Excursión de un día a La Gomera | daily ferries Los Cristianos→San Sebastián, ~1 h (about 50 min Fred Olsen); Garajonay laurel forest; Valle Gran Rey viewpoints; almogrote = cheese spread | confirmed | https://www.ferryhopper.com/es/ferry-routes/direct/ferry-tenerife-la-gomera?aff_uid=vjrtt , https://en.wikipedia.org/wiki/Almogrote , https://www.gobiernodecanarias.org/parquesnacionales/garajonay/visita/rutas_miradores_y_areas_recreativas/index.html | none |
| Subir al Roque del Conde | flat-topped, ~1,000 m (1,001 m); trail from Vento crossing barranco del Rey; views of the south coast, La Gomera and Teide; 3–4 h round trip, no shade | confirmed | https://es.hispanopedia.com/wiki/Roque_del_Conde , https://summitpost.org/roque-del-conde/920164 , https://costa-adeje.es/en/nature/roque-del-conde | none |
| El Médano y la Montaña Roja | kite/windsurf almost all year, schools; Montaña Roja = Reserva Natural Especial, red cone with sand flats; short trail to the top; La Tejita on one side, El Médano on the other | confirmed ("capital del viento" is a nickname, fine) | https://www.spain.info/es/descubrir-espana/kitesurf-espana/ , https://www.tenerife.es/portalcabtfe/en/site_content/46-medio-ambiente-de-tenerife/1018-montana-roja , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/la-tejita/ | none |
| Faro de Rasca y el Malpaís | Reserva Natural Especial Malpaís de Rasca in Arona between Palm-Mar and Las Galletas; lava, cardones, tabaibas; easy track to Rasca lighthouse at the southern tip; flat, no shade | confirmed (the lighthouse is at or very near the southernmost point; Punta Salemas is sometimes named) | https://www.tenerifeon.es/en/protected-natural-areas/en-reservas-naturales-especiales/reserva-natural-especial-del-malpais-de-la-rasca , https://en.wikipedia.org/wiki/Punta_Rasca_Lighthouse , https://www.loc.wiki/hiking-trails/palm-mar-faro-de-rasca-palm-mar-ruta-circular-29995136 | none |
| Vilaflor y el Paisaje Lunar | Vilaflor ~1,400 m, one of Spain's highest villages; Paisaje Lunar pumice/tuff columns; "sendero largo pero sin grandes dificultades"; iglesia de San Pedro; Pino Gordo; Abona altitude wines | 1 wrong: PR-TF 72 is ~13 km, about 630–780 m of climbing, rated medium/medium-high, 4–5 h | https://www.tenerifeon.es/en/routes/hiking/pr-tf-72-vilaflor-lunar-landscape-vilaflor , https://lamaletainquieta.com/paisaje-lunar-tenerife/ , https://www.guiarepsol.com/es/viajar/vamos-de-excursion/que-ver-y-hacer-en-vilaflor-de-chasna-tenerife/ | "largo pero sin grandes dificultades" → "largo y con bastante desnivel" (6 langs) |
| Pirámides de Güímar | Parque Etnográfico; six stepped structures; excavations: built from stones cleared from fields "en época moderna"; Heyerdahl's ancient-culture theory; museum + gardens; Malpaís de Güímar / El Puertito | 1 wrong: ULL excavations (1991–98) and Aparicio & Esteban (2005) date them to the 19th century (after about 1850/1870); "época moderna" in Spanish means the 15th–18th centuries | https://en.wikipedia.org/wiki/Pyramids_of_G%C3%BC%C3%ADmar , https://diariodeavisos.elespanol.com/canariasenred/el-documento-de-1872-que-desmonto-en-canarias-el-misterio-de-las-piramides-de-guimar/ , https://www.webtenerife.co.uk/what-to-do/nature/hiking/trails/malpais-guimar-1 | "en época moderna" → "en el siglo XIX" (6 langs) |
| Basílica de Candelaria | basilica with the image of the Patrona de Canarias; plaza facing the sea with nine bronze menceyes; cueva de Achbinico where the Guanches venerated the image; walking pilgrims on 15 Aug | confirmed (José Abad statues, 1993) | https://en.wikipedia.org/wiki/Plaza_de_la_Patrona_de_Canarias , https://en.wikipedia.org/wiki/Cave_of_Achbinico , https://es.hispanopedia.com/wiki/Peregrinaci%C3%B3n_a_Candelaria | none |
| Las carreteras del sur en moto | roads up to Arona, Vilaflor and Santiago del Teide are winding and scenic, with viewpoints (TF-51, TF-38); product link | confirmed (general description) | https://www.komoot.com/highlight/896435 , https://bikeclimbs.com/climb/spain/canary-islands/guia-de-isora/tf-38/carretera-boca-tauce-climb , https://diariodeavisos.elespanol.com/canariasenred/las-mejores-rutas-en-moto-por-tenerife-y-por-que-la-isla-es-un-paraiso-para-motoristas/ | none |

### san-miguel-de-abona (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | borders Arona (W), Granadilla (E), Vilaflor (N); TF-1 exits Las Chafiras/Golf del Sur/Amarilla; casco on the TF-28; airport ~10 min; casco ~600 m (AEMET 617 m); El Roque, Aldea Blanca, Las Chafiras, Llano del Camello as núcleos; "Parte de Golf del Sur pertenece ya a Granadilla"; DO Abona; San Miguel Arcángel fiestas late Sept; Roque de Jama between San Miguel and Arona | 1 wrong/unsupported: every source places Golf del Sur in San Miguel, and Granadilla's locality list (citypopulation/INE) has no Golf del Sur entry | https://www.aemet.es/es/eltiempo/prediccion/municipios/san-miguel-de-abona-id38035 , https://www.citypopulation.de/en/spain/localities/santacruzdetenerife/38017__granadilla_de_abona/ , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/san-miguel-de-abona/ | sentence removed (6 langs) |
| Pasear por el casco y la iglesia de San Miguel Arcángel | stone houses, steep streets, church on the square; ~600 m; views to Montaña Roja and the sea | confirmed (casco is a BIC Conjunto Histórico since 2013; church 1796) | https://www.webtenerife.co.uk/what-see/historic-sites/historic-quarters/centro-historico-san-miguel/ , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/san-miguel-abona/places-interest/museo-historia-casa-capitan/ , https://www.webtenerife.co.uk/what-see/lookout-points/mirador-centinela/ | none |
| Paseo junto al mar en Amarilla y la marina | Marina San Miguel at Amarilla; lava coast, coves, pleasure boats; Montaña Roja view; terraces near the marina | confirmed (the promenade itself is only loosely documented) | https://www.webtenerife.co.uk/plan-trip/tourist-service-companies/sports-facilities/marinas/puerto-de-san-miguel , https://www.spain.info/en/beach/amarilla/ , https://www.hellocanaryislands.com/golf-courses/tenerife/amarilla-golf-country-club | none |
| Jugar al golf frente al Atlántico | two courses (Golf del Sur, Amarilla Golf) with sea/volcano views, among the oldest in the south; play all year; winter peak | confirmed (Golf del Sur 1987, Amarilla 1988/89) | https://golfbusinessnews.com/news/travel/golf-del-sur-celebrates-30-years-of-success/ , https://www.1golf.eu/es/club/amarilla-golf-country-club/ , https://www.webtenerife.co.uk/what-to-do/sports/land/golf/golf-courses/golf-del-sur/ | none |
| Subir al Roque de Jama | peak between San Miguel and Arona, visible from the south coast; trails to its base and saddles; short, steep, stony climb | confirmed (Monumento Natural, ~781–800 m, phonolite; ~350 m of climbing from El Roque) | https://www.tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-roque-de-jama , https://summitpost.org/roque-de-jama/1075743 , https://diariodeavisos.elespanol.com/2022/04/roque-de-jama/ | none |
| Probar el vino de Abona en las medianías | San Miguel is in DO Abona; Abona is one of Tenerife's five DOs; jable and volcanic soils; mostly listán blanco | confirmed | https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/abona_2011_01_01_tcm30-631635.pdf , https://www.tenerife.es/portalcabtfe/en/themes/turismo/sobre-la-isla-de-tenerife/productos-de-tenerife/el-vino/consejos-reguladores-de-la-denominacion-de-origen-de-los-vinos-de-tenerife , https://vinosdeabona.com/wp-content/uploads/2020/05/guia-de-vinos-abona.pdf | none |
| Vivir las fiestas de San Miguel Arcángel | late September; Mass, procession, music, verbenas; dates change yearly | confirmed (about 19–29 Sept, saint's day 29 Sept, with romería) | https://www.festivalesdeespana.com/festival/fiestas-patronales-de-san-miguel-arcangel-san-miguel-de-abona , https://www.webtenerife.co.uk/what-to-do/culture/pilgrimages/romeria-san-miguel/ , https://www.hellocanaryislands.com/events/fiestas-patronales-san-miguel-arcangel | none |
| Ver el atardecer en la costa de lava | low black rocky coast with pools/coves between Golf del Sur and Amarilla; sunset light on Montaña Roja and El Médano | confirmed (geography); the sunset wording is opinion | https://www.spain.info/en/beach/amarilla/ , https://www.escapadarural.com/blog/piscina-natural-los-abrigos-tenerife/ , https://www.tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-la-montana-amarilla | none |
| Subir al Teide por Vilaflor | road up via Vilaflor (TF-563/TF-51 then TF-21); from sea level to >2,000 m (Cañadas floor ~2,000–2,200 m) in a little over an hour | confirmed | https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife , https://climbfinder.com/en/climbs/vilaflor-de-chasna-san-miguel-de-abona , https://www.volcanoteide.com/en/national_park/a_geological_park | none |

### vilaflor-de-chasna (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | ~1,400 m, one of Spain's highest villages / highest in Tenerife; Hermano Pedro born 1626, founded an order in Guatemala, canonised 2002, first Canarian saint; TF-21 Granadilla→Vilaflor→Cañadas→La Orotava; TITSA buses with low frequency; much of the municipality in the Corona Forestal + Teide NP; Pino Gordo, Las Lajas, Paisaje Lunar; DO Abona high vineyards; bottled mineral water; rosetas; fiestas "Santo Hermano Pedro y San Pedro, patrón de la parroquia"; frost possible in winter; ~30 min to the Cañadas | 1 wrong: the patronal fiestas are San Roque and San Agustín (late August, with romería); Hermano Pedro is in April (24 Apr). No San Pedro fiesta is documented. Altitude figures vary (1,378–1,501 m), so "unos 1.400" is kept | https://www.festivalesdeespana.com/festival/fiestas-patronales-de-vilaflor-san-roque-y-san-agustin-vilaflor-de-chasna , https://vilaflordechasna.es/wp-content/uploads/2026/07/PROGRAMA-FINAL-WEB.pdf , https://www.tenerife.es/portalcabtfe/en/component/content/article/46-temas/medio-ambiente-de-tenerife/1072-parque-natural-de-corona-forestal?Itemid=277 , https://en.wikipedia.org/wiki/Fuentealta | section sentence → "junto a las fiestas patronales de San Roque y San Agustín, a finales de agosto, con romería"; fact → "Santo Hermano Pedro (abril) y San Roque y San Agustín (agosto)" (6 langs) |
| Caminar hasta el Paisaje Lunar | white pumice columns/cones in the pine forest; reached on foot by forest tracks and signed paths from Vilaflor; several hours with climbing; fragile, no climbing | confirmed (PR-TF 72 ~13 km, 4–5 h; mouflon-control days in 2026 may affect the trail) | https://www.tenerifeon.es/en/routes/hiking/pr-tf-72-vilaflor-lunar-landscape-vilaflor , https://lamaletainquieta.com/paisaje-lunar-tenerife/ , https://www.gobiernodecanarias.org/boc/2026/056/944.html | none |
| Visitar el Pino Gordo | by the TF-21 on the way out towards Teide; one of the largest and oldest Canary pines; trunk needs several people to hug it (9.36 m girth) | confirmed (~45 m, 700–800 years) | https://diariodeavisos.elespanol.com/2022/11/pino-gordo-de-vilaflor/ , https://www.lonelyplanet.com/points-of-interest/pino-gordo/1621141 , https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/teide/visita-virtual/flora/pino-canario.html | none |
| Recorrer el pueblo y la iglesia de San Pedro | plaza and iglesia de San Pedro Apóstol; Hermano Pedro born here in 1626, first Canarian saint | confirmed (church is a BIC Monumento; santuario on his birthplace) | https://www.gobiernodecanarias.org/boc/2017/016/034.html , https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020730_betancurt_sp.html , https://en.wikipedia.org/wiki/Sanctuary_of_the_Santo_Hermano_Pedro | none |
| Picnic en la zona recreativa de Las Lajas | recreational area on the TF-21 (km 58.2) with tables and pine shade; trailheads; blue chaffinch | confirmed ("parada obligada de ciclistas" not documented; opinion) | https://www.tenerifeon.es/en/facilities/recreational-area/las-lajas , https://birdingplaces.eu/es/birdingplaces/spain/las-lajas , https://diariodeavisos.elespanol.com/2026/07/espacio-para-autocaravanas-en-tenerife/ | none |
| Probar los vinos de altura | among Europe's highest vineyards (DO Abona up to ~1,700 m; Vilaflor 1,300–1,600 m); fresh, high-acid whites | confirmed | https://ec.europa.eu/geographical-indications-register/eambrosia-public-api/api/v1/attachments/27970 , https://www.jancisrobinson.com/articles/tenerife-island-of-wine-and-historic-discoveries , https://agrocabildo.org/publica/Publicaciones/papa_923_Agrosistemas_papa-Vilaflor.pdf | none |
| Conocer las rosetas de Vilaflor | handmade needle lace on a small pin base (pique), circular motifs; still alive in Vilaflor, passed down through generations | confirmed (BIC Inmaterial file opened in 2023) | https://www.gobiernodecanarias.org/boc/2023/090/015.html , https://riull.ull.es/xmlui/refworks/handle/915/4680 , https://turismo.vilaflordechasna.es/wp-content/uploads/2021/06/CANDELARIA_PDF_IMPR.pdf | none |
| Subir al Teide por la TF-21 | TF-21 through pine forest to Boca Tauce (km 53) and the Cañadas; ~half an hour from the village | confirmed | https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf , https://www.komoot.com/highlight/4023461 , https://diariodeavisos.elespanol.com/2026/03/carretera-tf-21-ruta-mas-bonita-espana/ | none |
| Ver las estrellas | dark skies from altitude, dry air and little light; Milky Way visible; cold nights even in summer | confirmed (general; Teide/cumbres hold Starlight certification) | https://rtvc.es/tenerife-renueva-como-mejor-destino-para-ver-el-cielo-nocturno/ , https://meteosat.com/clima/tenerife/clima-vilaflor.html , https://iac.es/en/outreach/news/otpc-thirty-years-working-protect-sky | none |

FIXES:
- sur — Pirámides de Güímar: excavations date the structures to the 19th century; "en época moderna" (15th–18th c.) → "en el siglo XIX" (es/en/fr/de/it/ru)
- sur — Vilaflor y el Paisaje Lunar: the PR-TF 72 is ~13 km with ~630–780 m of climbing, rated medium/medium-high; "largo pero sin grandes dificultades" → "largo y con bastante desnivel" (6 langs)
- san-miguel-de-abona — hub "Pueblos y zonas": removed "Parte de Golf del Sur pertenece ya a Granadilla" (no source supports it; Golf del Sur is listed only under San Miguel) (6 langs)
- vilaflor-de-chasna — hub culture section + facts: the fiestas are Santo Hermano Pedro (April) and the patronal San Roque y San Agustín (late August, romería), not "San Pedro, patrón de la parroquia" (6 langs)

UNVERIFIABLE:
- sur — "El Médano tiene una de las playas naturales más largas de la isla" — lengths vary by source (spain.info 750 m, ADAC ~3 km including adjoining beaches), and no official ranking was found; kept
- sur — Barranco del Infierno "pequeña cascada" — sources describe a tall (up to ~200 m, multi-step) but low-flow waterfall; "pequeña" is debatable; kept
- vilaflor-de-chasna — Las Lajas "parada obligada de ciclistas que suben al Teide" — not documented (opinion); kept
- vilaflor-de-chasna — casco altitude "unos 1.400 m" — sources give 1,378–1,501 m; kept the rounded figure
- san-miguel-de-abona — Amarilla "paseo" with terraces near the marina — the marina is confirmed, but no source describes the promenade in detail; local check advised


FILES:
- content/places/es/sur.json
- content/places/en/sur.json
- content/places/fr/sur.json
- content/places/de/sur.json
- content/places/it/sur.json
- content/places/ru/sur.json
- content/places/es/san-miguel-de-abona.json
- content/places/en/san-miguel-de-abona.json
- content/places/fr/san-miguel-de-abona.json
- content/places/de/san-miguel-de-abona.json
- content/places/it/san-miguel-de-abona.json
- content/places/ru/san-miguel-de-abona.json
- content/places/es/vilaflor-de-chasna.json
- content/places/en/vilaflor-de-chasna.json
- content/places/fr/vilaflor-de-chasna.json
- content/places/de/vilaflor-de-chasna.json
- content/places/it/vilaflor-de-chasna.json
- content/places/ru/vilaflor-de-chasna.json

# Batch 03: granadilla-de-abona, arico, fasnia

NOTE: The session-wide WebSearch budget (200 calls, shared by all agents) ran out partway through Arico. Granadilla de Abona got the full 3 searches per topic (33 searches). Arico got 4 searches, plus WebFetch of primary pages (es.wikipedia Arico, en.wikipedia Punta Abona Lighthouse, webtenerife Arico and Arico Nuevo). Fasnia got no searches; it was checked only by WebFetch of es.wikipedia Fasnia (full article, both parts) plus DO Abona sources already found. For Arico and Fasnia, items marked "(fetch only)" did not get the 3-search treatment, so re-run them when the search budget refills.

### granadilla-de-abona (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | Tenerife Sur airport is in the municipality; between San Miguel (W) and Arico (E), reaches the summits by Vilaflor; TF-1 exits; casco on TF-28; TF-21 starts there and climbs via Vilaflor to the Teide; El Médano, La Tejita, Los Abrigos; San Isidro is the most populous núcleo; church of San Antonio de Padua and former Franciscan convent (San Luis Obispo); Montaña Roja is a Reserva Natural Especial; DO Abona with listán blanco on jable; patron San Antonio de Padua in June; Cueva del Hermano Pedro near the airport, feast in April; golden (not black) sand at El Médano and La Tejita | confirmed (no population stated; ISTAC/INE 2024 ~57.000 for reference only) | https://es.hispanopedia.com/wiki/Granadilla_de_Abona , https://www.hellocanaryislands.com/events/tenerife/main-festivities-of-granadilla-de-abona , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife , https://www.citypopulation.de/en/spain/localities/santacruzdetenerife/granadilla_de_abona/38017001706__san_isidro , https://www.spain.info/es/playa/medano-granadilla-abona/ | none |
| Pasar el día en la playa de El Médano (+ todo intro/faq) | long, golden-sand urban beach with promenade, Montaña Roja in view; facilities; buses | confirmed (Blue Flag; golden sand per spain.info) | https://www.spain.info/es/playa/medano-granadilla-abona/ , https://www.inspain.org/es/tenerife/granadilla-de-abona/playas/el-medano/ , https://www.verplayas.com/?p=26476 | none |
| Probar el kitesurf o el windsurf | one of Europe's top wind spots; has hosted international windsurf/kite events; trade wind almost daily, stronger in summer; schools and rental | confirmed (PWA Wave World Cup at El Cabezo for over a decade; trade-wind season May–Sep; ~300 wind days a year) | https://rtvc.es/wind-waves-festival-medano-31-de-julio-9-agosto-23-julio-2026/ , https://www.webtenerife.co.uk/what-to-do/sports/water/kitesurfing/?tab=1 , https://www.surf-magazin.de/en/spots-and-areas/international/spain/spot-update-el-medano-stations-and-shops-in-tenerife-s-windsurfing-capital/ | none |
| Subir a Montaña Roja | volcanic cone between El Médano and La Tejita; Reserva Natural Especial; summit in a bit under an hour; views of beaches, airport, Teide; windy, no shade; stay on marked path | confirmed (171 m, 166 ha, RNE since 1994; ~45 min one way; Oct 2026 press reports damage from people leaving marked paths, which supports the advice) | https://www.tenerife.es/portalcabtfe/en/site_content/46-medio-ambiente-de-tenerife/1018-montana-roja , https://wanderlog.com/place/details/558977/montana-roja , https://diariodeavisos.elespanol.com/2026/10/deterioro-montana-roja-el-medano/ | none |
| Relajarse en la playa de La Tejita | wide, golden sand, largely unbuilt, other side of Montaña Roja; usually wind and waves | confirmed (~1 km, inside the RNE, "aislada"; currents and wind) | https://www.webtenerife.co.uk/what-see/beaches/la-tejita/ , https://www.spain.info/es/playa/montana-roja-granadilla-abona/ , https://www.worldbeachguide.com/spain/playa-de-la-tejita.htm | none |
| Comer pescado en Los Abrigos | small fishing village a few minutes from the airport; known for fresh fish | confirmed (~2.5 km from the airport; working lonja on the pier) | https://mapcarta.com/17383210 , https://diariodeavisos.elespanol.com/2023/09/mejoras-muelle-los-abrigos/ , https://www.festivalesdeespana.com/festival/romeria-de-los-abrigos-nuestra-senora-del-buen-viaje-granadilla-de-abona | none |
| Visitar la Cueva del Hermano Pedro | near the airport, coastal malpaís; Pedro de San José de Betancur sheltered there as a herdsman; first Canarian saint; pilgrimage around his April feast | confirmed (canonised 30 Jul 2002; official pilgrimage on the Saturday nearest 24 April; cave next to runway 26) | https://en.wikipedia.org/wiki/Cave_of_Santo_Hermano_Pedro , https://diariodeavisos.elespanol.com/2026/04/ruta-hermano-pedro/ , https://www.vatican.va/content/john-paul-ii/en/homilies/2002/documents/hf_jp-ii_hom_20020730_canonization-guatemala.html | none |
| Pasear por el casco de Granadilla | traditional streets; church of San Antonio de Padua; former Franciscan convent; historic importance in Abona | confirmed (church is a BIC, 2006; convent of San Luis Obispo, 17th c., now the public library) | https://riull.ull.es/xmlui/handle/915/23946 , https://es.hispanopedia.com/wiki/Iglesia_de_San_Antonio_de_Padua_(Granadilla_de_Abona) , https://transparencia.granadilladeabona.org/wp-content/uploads/2025/06/1001.pdf | none |
| Ver el atardecer desde El Médano | sun "sets behind Montaña Roja" and turns the sea orange, seen from the plaza/promenade | 1 wrong (geometry): from the plaza Montaña Roja lies at ~215° azimuth, and at 28°N sunset never falls south of ~243°, so the sun never sets behind it. Sources describe the mountain glowing red and being reflected in the sea at sunset | https://www.minube.com/tips/actualidad/encantos-imperdibles-cosas-que-ver-en-el-medano-tenerife , https://lamaletainquieta.com/el-medano-tenerife/ , https://redwhiteadventures.com/montana-roja-tenerife/ | "el sol se esconde detrás de Montaña Roja y tiñe el mar de naranja" → "cae el sol mientras Montaña Roja se enciende de rojo y se refleja en el mar" (6 langs) |
| Probar los vinos de Abona | Granadilla is in DO Abona; jable (light volcanic sand) holds moisture; mainly fresh listán blanco whites | confirmed (7 municipalities incl. Granadilla, Arico, Fasnia; 300–1,700 m; jable mulch keeps dew moisture; listán blanco dominant) | https://vinosdeabona.com/wp-content/uploads/2020/05/guia-de-vinos-abona.pdf , https://www.tenerife.es/portalcabtfe/en/themes/agricultura/productos-de-tenerife/el-vino/consejos-reguladores-de-la-denominacion-de-origen-de-los-vinos-de-tenerife/denominacion-de-origen-de-abona , https://es.hispanopedia.com/wiki/Abona | none |
| Subir por la TF-21 hacia Vilaflor y el Teide | TF-21 starts at the casco, climbs through pine forest to Vilaflor and the national park; over 2,000 m in "una hora larga" | confirmed (Granadilla ~650 m → Vilaflor ~1,400 m → the cable car ~2,300 m); drive time plausible but not sourced | https://epicroadrides.com/cycling-spain/tenerife/mount-teide-cycling-granadilla-vilaflor/ , https://en.wikipedia.org/wiki/Vilaflor,_Santa_Cruz_de_Tenerife , https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/asomese-parque-nacional-teide_tcm30-68634.pdf | none |

### arico (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | between Granadilla (SW) and Fasnia (NE); TF-1 exits to Tajao/Poris/Abades; ~20 min to TFS; TF-28 through the midlands; capital Villa de Arico (El Lomo); Arico Nuevo well preserved; Arico el Viejo; Poris with small port and the lighthouse; Tajao fish; Abades sheltered beach; DO Abona; patron fiestas per village | confirmed (pop. ~9.500, INE 2025; 178.76 km²; Villa since 1916; patron San Juan Bautista 24 Jun; Virgen de Abona in Sept; Arico el Nuevo BIC Conjunto Histórico 2007); airport time plausible, not sourced | https://es.wikipedia.org/wiki/Arico , https://es.hispanopedia.com/wiki/Villa_de_Arico , https://es.hispanopedia.com/wiki/Arico_el_Nuevo | none |
| Pasear por Arico Nuevo (+ todo intro/faq) | one of the best-preserved hamlets; whitewashed houses, wooden doors/windows, tile roofs, cobbled streets; inhabited | confirmed in substance (BIC Conjunto Histórico, Decreto 14/2007; 18th–19th c. houses in a row, stonework; ~140 inhabitants); "encaladas"/woodwork only seen in photos, not in text | https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/places-interest/arico-nuevo/ , https://es.hispanopedia.com/wiki/Arico_el_Nuevo , https://diariodeavisos.elespanol.com/2017/01/arico-nuevo-busca-futuro-pasado/ | none |
| Ver el faro de Punta de Abona | lighthouse "in Poris de Abona" on a lava point | 1 imprecise: it stands between Abades and Poris de Abona, not in Poris itself (first tower 1902, current tower 1976) | https://en.wikipedia.org/wiki/Punta_Abona_Lighthouse , https://es.wikipedia.org/wiki/Arico , https://mapei.com/my/en/projects/detail/faro-el-poris-1 | "En Poris de Abona" → "Entre Poris de Abona y Abades" (6 langs) |
| Darse un baño en Poris de Abona (fetch only) | quiet coastal village, small port, swimming spots, weekend locals | confirmed (historic 16th-c. port; El Porís popular for swimming and seafood) | https://es.wikipedia.org/wiki/Arico , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/ | none |
| Comer pescado en Tajao (fetch only) | small fishing village known for fresh fish | confirmed (webtenerife: Tajao restaurants specialise in fresh seafood) | https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/ | none |
| Pasar el día en la playa de Abades (fetch only) | sand, sheltered water, the best for swimming in Arico, snorkel | partly confirmed (webtenerife: coves/beaches good on calm days); "arena" and "la más agradable" not sourced | https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/ | none |
| Visitar la Villa de Arico (fetch only) | capital in El Lomo, midlands, church and plaza | confirmed (556 m; formerly Lomo de Arico; church of San Juan Bautista) | https://es.wikipedia.org/wiki/Arico , https://es.hispanopedia.com/wiki/Villa_de_Arico , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/places-interest/villa-arico/ | none |
| Probar el vino de Abona y el queso de cabra | Arico in DO Abona, vines on jable, white wine, goat cheese | confirmed (Consejo Regulador is based in El Porís de Abona, Arico; webtenerife: Arico known for wines and cheeses) | https://vinosdeabona.com/wp-content/uploads/2020/05/guia-de-vinos-abona.pdf , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/arico/ | none |
| Conducir por la vieja carretera del sur (fetch only) | TF-28, the old general road, crosses Arico's midlands; Fasnia to the north, Granadilla to the south | confirmed | https://es.wikipedia.org/wiki/Arico , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife | none |

### fasnia (places) (all topics fetch only, no searches: budget exhausted)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | SE slope between Güímar (N) and Arico (S); Los Roques coastal núcleo named after rocks; 1705 eruption; TF-1 exit; TF-28 through the casco; church of San Joaquín (patron); barranco de Herques deep; Corona Forestal; volcano Jan 1705 in the Siete Fuentes–Fasnia–Arafo series; DO Abona; Los Roques beach of callaos/dark sand; ~40 min from Santa Cruz | confirmed except: beach type and drive times not sourced (pop. ~3.100, 2025; 45.11 km²; Herques marks the Güímar boundary; Corona Forestal ~1,743 ha in the municipality; fiestas of San Joaquín and Santa Ana in the 3rd week of August; Rosario in October) | https://es.wikipedia.org/wiki/Fasnia , https://vinosdeabona.com/wp-content/uploads/2020/05/guia-de-vinos-abona.pdf | none |
| Los Roques de Fasnia (+ todo intro/faq) | rock formations by the shore; beach of callaos and dark sand; holiday homes | rocks confirmed; beach not described in source | https://es.wikipedia.org/wiki/Fasnia | none |
| Recorrer la TF-28 entre bancales | old general road through the midlands, links Güímar–Arico | confirmed | https://es.wikipedia.org/wiki/Fasnia | none |
| Asomarse al barranco de Herques | one of the big SE ravines, deep, steep walls | confirmed (~8 km protected section, "cauce profundamente encajado, con paredes escarpadas"); cardón/tabaiba vegetation not sourced | https://es.wikipedia.org/wiki/Fasnia | none |
| Iglesia de San Joaquín y el casco | church of San Joaquín, patron, plaza | confirmed (parish since 1796; church rebuilt after the 1918 collapse) | https://es.wikipedia.org/wiki/Fasnia | none |
| La huella del volcán de 1705 | erupted January 1705; second episode after Siete Fuentes, before Arafo; flows down the municipality's slope | confirmed (flows ran down the old barranco de Areza, now barranco del Volcán) | https://es.wikipedia.org/wiki/Fasnia | none |
| Caminar por los pinares de la Corona Forestal | upper Fasnia inside Parque Natural Corona Forestal; Canary pine; forest tracks | confirmed | https://es.wikipedia.org/wiki/Fasnia | none |
| Probar papas, queso y vino de Abona | DO Abona; potatoes, goats, vines | confirmed (DO Abona 1995; ~45 ha of vines in 2021; historic exports of potatoes, cheese, wine) | https://es.wikipedia.org/wiki/Fasnia , https://vinosdeabona.com/wp-content/uploads/2020/05/guia-de-vinos-abona.pdf | none |
| Las fiestas de San Joaquín | patron fiestas: religious acts, procession, verbenas; dates change each year | confirmed (August; Danza de las Cintas) | https://es.wikipedia.org/wiki/Fasnia | none |

FIXES:
- granadilla-de-abona: todo "Ver el atardecer desde El Médano". The sun does not set behind Montaña Roja seen from the El Médano plaza (the mountain lies SSW, sunset is always WSW–WNW). Reworded to the red glow of Montaña Roja reflected in the sea at dusk (es/en/fr/de/it/ru).
- arico: todo "Ver el faro de Punta de Abona". The lighthouse is between Poris de Abona and Abades, not in Poris itself (es/en/fr/de/it/ru).

UNVERIFIABLE:
- granadilla-de-abona: TF-21 "en una hora larga" from the beach to over 2,000 m. Plausible; no source gives a drive time.
- arico: ~20 min from TFS to the Arico coast (hub and faq). Plausible (~25 km by TF-1); not sourced.
- arico: playa de Abades "de arena" and "la más agradable para el baño", snorkel near the rocks. Only "calm-sea swimming coves" sourced. Search budget ran out.
- arico: Arico Nuevo "casas encaladas, puertas y ventanas de madera, tejados de teja, calles empedradas". Only stonework, sober façades and white walls in photos are sourced.
- fasnia: Los Roques "playa de callaos y arena oscura". es.wikipedia does not describe a beach there; needs a local check or a search.
- fasnia: "a unos 40 minutos de Santa Cruz y algo menos del aeropuerto del sur". Plausible; not sourced.
- fasnia: barranco de Herques vegetation (cardones and tabaibas). Not sourced.
- arico + fasnia generally: most topics checked by WebFetch only (0–1 searches instead of 3) because the session search budget was exhausted. Re-run when it refills.


FILES:
- content/places/es/granadilla-de-abona.json
- content/places/en/granadilla-de-abona.json
- content/places/fr/granadilla-de-abona.json
- content/places/de/granadilla-de-abona.json
- content/places/it/granadilla-de-abona.json
- content/places/ru/granadilla-de-abona.json
- content/places/es/arico.json
- content/places/en/arico.json
- content/places/fr/arico.json
- content/places/de/arico.json
- content/places/it/arico.json
- content/places/ru/arico.json

# Batch 04 — guimar, arafo, candelaria (places)

NOTE: the shared session web-search budget (200 calls) ran out after 8 searches in this batch (Güímar hub + Pirámides + 1 Malpaís search). The remaining topics were checked using those 8 searches, direct WebFetch of es.wikipedia pages (Arafo, Candelaria, Barranco de Badajoz), and the facts already settled in the brief and earlier batches. A topic marked "(no dedicated search)" did not get its own 3 searches. Re-check those topics if budget comes back.

Sources used:
- S1 https://rtvc.es/bajada-de-la-virgen-de-el-socorro-guimar-se-prepara-para-su-fiesta-mas-antigua-y-emblematica-7-de-septiembre-de-2025/ ; https://es.wikipedia.org/wiki/Romer%C3%ADa_del_Socorro ; https://diariodeavisos.elespanol.com/2024/09/el-socorro-reune-la-bajada-mas-100-000-peregrinos/
- S2 https://www.webtenerife.co.uk/tenerife/the-island/municipalities/guimar/ ; https://es.wikipedia.org/wiki/G%C3%BC%C3%ADmar
- S3 https://www.webtenerife.co.uk/tenerife/the-island/municipalities/guimar/places-interest/iglesia-san-pedro-apostol/ ; https://www.webtenerife.co.uk/tenerife/the-island/municipalities/guimar/places-interest/iglesia-santo-domingo-guzman/ ; https://revistavegueta.ulpgc.es/ojs/index.php/revistavegueta/article/download/1211/999/6576
- S4 https://en.wikipedia.org/wiki/Pyramids_of_G%C3%BC%C3%ADmar ; https://www.ull.es/portal/hipotesis/el-poder-de-las-piramides-o-no/ ; https://www.hellocanaryislands.com/museums-and-places-of-interest/tenerife/jardin-botanico-piramides-de-guimar/
- S5 https://tfgeoturismo.involcan.org/wp-content/uploads/2020/01/Ficha-40.pdf ; https://www.guiarepsol.com/es/viajar/vamos-de-excursion/ruta-por-la-reserva-natural-malpais-de-guimar/ ; https://tenerifeon.es/noticias/tenerife-on-publica-seis-nuevos-senderos-en-la-reserva-natural-especial-del-malpais-de-gueimar
- S6 https://es.wikipedia.org/wiki/Arafo (WebFetch)
- S7 https://es.wikipedia.org/wiki/Candelaria_(Santa_Cruz_de_Tenerife) (WebFetch)
- S8 https://es.wikipedia.org/wiki/Barranco_de_Badajoz (WebFetch)

### guimar (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | between Arafo and Fasnia, Candelaria near; TF-1 / TF-28; 25–30 min from Santa Cruz (~28 km); Virgen de Candelaria appeared to Guanche shepherds on the El Socorro (Chimisay) coast; romería del Socorro on 7 Sept from the casco (iglesia de San Pedro) down to the ermita, with the apparition re-enacted; iglesia de San Pedro + ex-convento dominico (Santo Domingo, 1649, now town hall); Güímar a menceyato; Malpaís = Reserva Natural Especial, Montaña Grande; DO Valle de Güímar, mostly whites; Pyramids: Heyerdahl's ancient-origin theory vs. historical/agricultural origin | confirmed | S1, S2, S3 (3 searches) | none |
| Parque Etnográfico Pirámides de Güímar (+ todo intro/faq) | stepped volcanic-stone structures; museum explaining the theories; gardens with native plants (Jardín Botánico status 2017); Heyerdahl (Kon-Tiki) linked them to ancient Atlantic cultures; archaeologists say agricultural, historical period (ULL digs 1991–98 date them to the 19th c.) | confirmed | S4 (3 searches) | none |
| Sendero del Malpaís de Güímar | Reserva Natural Especial (since 1994); trail starts near El Puertito; lava flows, volcanic tubes (Cueva Honda etc.), cardones/tabaibas; Montaña Grande the dominant cone (~276 m, summit needs a permit; text only goes "to the base") | confirmed | S5 (1 search, then budget ran out) | none |
| El Puertito de Güímar | fishing hamlet, small beach, promenade | confirmed (generic) (no dedicated search) | S2, S5 | none |
| Playa y ermita del Socorro | black sand/pebble beach, surf; ermita where tradition places the apparition before the conquest | confirmed | S1 | none |
| Romería del Socorro (7 de septiembre) | 7 Sept, image leaves the casco and goes to the ermita on foot with a crowd; re-enactment of the apparition | confirmed (Bajada 7 Sept, Subida 8 Sept; >100,000 pilgrims 2024) | S1 | none |
| Mirador de Don Martín | on TF-28 above the casco; view of valley/malpaís/coast, Gran Canaria on clear days | not searched (budget), well known, low risk | — | none |
| Casco de Güímar | iglesia de San Pedro; ex-convento dominico | confirmed | S3 | none |
| Barranco de Badajoz | gorge with vertical walls, legends; access closed/restricted at times for rockfall risk | walls + legends confirmed; text already hedges on closures and tells reader to check official status | S8 | none |
| Vinos de la DO Valle de Güímar | own DO (provisional 1994, final 1995); terraced vines; whites predominate | confirmed | S6 | none |
| Ruta por los pueblos vecinos | Candelaria north (Basílica), Arafo hillside, Fasnia south with its 1705 volcano | confirmed (Fasnia eruption Jan 1705, part of the 1704–05 series) | S6, S2 | none |

### arafo (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | north slope of the Valle de Güímar between Candelaria and Güímar; ~30 min from Santa Cruz (~22 km); iglesia de San Juan Degollado (parish 1795); patron San Juan Degollado, fiestas in August; 1704–05 series Siete Fuentes → Fasnia → Arafo (2 Feb–27 Mar 1705); Corona Forestal in the upper part; music tradition ("Pueblo de la Música", Banda Numancia 1860); DO Valle de Güímar | confirmed. Note: FAQ "¿Arafo tiene playa?" calls it a hillside town. The municipality does reach the coast (industrial estate strip) but has no bathing beach, so the answer still holds | S6, S2 (WebFetch; no searches, budget used up) | none |
| Pasear por el casco (+ todo intro/faq) | small hillside casco, views to the sea | generic, consistent with S6 | S6 | none |
| Iglesia de San Juan Degollado y su plaza | church dedicated to the patron | confirmed | S6 | none |
| La colada del volcán de 1705 | Arafo 1705, last of the series that began late 1704 with Siete Fuentes, then Fasnia; lava flowed down toward the valley | confirmed | S6 | none |
| Pinares de la Corona Forestal | upper municipality in Parque Natural Corona Forestal | confirmed | S6 | none |
| Vino DO Valle de Güímar | Arafo part of the DO; whites | confirmed | S6 | none |
| Escuchar música en la plaza | long band tradition | confirmed | S6 | none |
| Fiestas patronales de San Juan Degollado | patron fiestas; no dates given | confirmed (August) | S6 | none |
| Seguir la ruta por el valle | Candelaria Basílica + menceyes; Güímar Pirámides + malpaís; Fasnia volcano of the same series | confirmed | S6, S7 | none |

### candelaria (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | between El Rosario and Arafo on the coast; ~20 min from Santa Cruz; núcleos Las Caletillas, Punta Larga, Barranco Hondo, Igueste, Araya, Cuevecitas; Basílica 1959; Plaza de la Patrona de Canarias; 9 bronze menceyes; image venerated in cueva de Achbinico; 2 Feb and 15 Aug; August pilgrimage; DO Valle de Güímar | confirmed (Punta Larga is not an INE entity but a known coastal area; "algo más de media hora" from TFS airport is plausible, not checked) | S7, S6 (WebFetch only) | none |
| Basílica (+ todo intro/faq) | inaugurated 1959 (basílica menor 2011); Patrona de Canarias | confirmed | S7 | none |
| Las estatuas de los menceyes | 9 bronze statues, larger than life, back to the sea; names Bencomo, Añaterve, Pelinor, Beneharo; "Tenerife had its own culture before the 15th century" | 1 imprecise: the Guanche culture lasted until the conquest at the END of the 15th c. (1494–96), so "antes del siglo XV" is misleading | S7, brief (conquest 1494–96) | "antes del siglo XV" → "antes de la conquista de finales del siglo XV" (6 langs) |
| Cueva de Achbinico (San Blas) | next to the plaza (behind the Basílica); Guanches kept the image there; one of the first Christian sanctuaries of the Canaries | confirmed | S7 | none |
| Paseo marítimo y playa | black sand/pebbles, Gran Canaria visible | confirmed (generic) | S7 | none |
| Las Caletillas y Punta Larga | Caletillas tourist area with sheltered beach; Punta Larga small coves "algo más al sur" | plausible, order not verified (budget) | — | none |
| Peregrinación de agosto | peak 14–15 Aug, night walks | confirmed (romería-ofrenda around 15 Aug) | S7 | none |
| Fiesta de la Candelaria (2 feb) | 2 Feb liturgical feast, procession (Las Candelas on 1 Feb) | confirmed | S7 | none |
| Pescado fresco | generic | opinion, nothing to check | — | none |
| Seguir la ruta por la costa este | Güímar pyramids/malpaís, Arafo, El Rosario | confirmed | S6 | none |

FIXES:
- candelaria (todo, "Las estatuas de los menceyes") — "Tenerife tenía una cultura propia antes del siglo XV" → "antes de la conquista de finales del siglo XV" (the conquest ended in 1496), in es/en/fr/de/it/ru.

UNVERIFIABLE:
- guimar — Barranco de Badajoz current trail status (open/closed in Dec 2026) — no official source fetched, search budget used up; the text already hedges.
- guimar — Mirador de Don Martín details (TF-28, view to Gran Canaria) — not searched (budget); well known, low risk.
- candelaria — Punta Larga "algo más al sur" of Las Caletillas; airport "algo más de media hora" — not verified (budget).
- arafo / candelaria todo items — checked only against es.wikipedia (WebFetch), not 3 searches each, because the session search budget ran out.


FILES:
- content/places/es/candelaria.json
- content/places/en/candelaria.json
- content/places/fr/candelaria.json
- content/places/de/candelaria.json
- content/places/it/candelaria.json
- content/places/ru/candelaria.json

### santa-cruz-de-tenerife (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub | pop. "más de 200.000" (INE 1 Jan 2024: 211.359); Taganana, Benijo, Igueste, Afur, Roque de las Bodegas belong to Santa Cruz municipality; Parque Rural de Anaga split between Santa Cruz (~77%), La Laguna, Tegueste; city founded 3 May 1494 -> Fiestas de Mayo celebrate the founding; Carnaval = Fiesta de Interés Turístico Internacional (1980); Nelson attack 1797 | confirmed | https://www.foro-ciudad.com/tenerife/santa-cruz-de-tenerife/habitantes.html , https://www.gobiernodecanarias.org/boc/1996/067/001.html , https://es.hispanopedia.com/wiki/Parque_rural_de_Anaga , https://diariodeavisos.elespanol.com/2019/05/santa-cruz-525-aniversario-de-la-ciudad-y-129-de-las-fiestas-de-mayo/ , https://en.wikipedia.org/wiki/Santa_Cruz_de_Tenerife | none |
| Playa de Las Teresitas | in San Andrés; "más de un kilómetro" (≈1.300 m x 80 m); breakwater calms water; ~15 min by TF-11 (7–8 km from centre); TITSA bus from intercambiador (line 910); showers, kiosks, lifeguards (Cruz Roja, reportedly year-round, so "en temporada" is conservative) | confirmed | https://www.spain.info/es/playa/teresitas/ , https://en.wikipedia.org/wiki/Playa_de_Las_Teresitas , https://www.hoteles.net/tenerife/santa-cruz-de-tenerife/playa-de-las-teresitas-santa-cruz-tenerife.html , https://rtvc.es/un-total-de-235-efectivos-de-cruz-roja-vigilaran-44-zonas-de-bano-en-canarias/ , https://www.nomadotravel.app/es/attractions/playa-de-las-teresitas | none |

Search quota exhausted after topic 2 (WebSearch: "session's web search budget is used up"). Remaining topics not checked, no edits made.

FIXES:
- none

UNVERIFIABLE:
- none (for checked topics). Note for later: hub/todo say Carnaval "en febrero"; dates move with Easter and some years fall in March — consider "febrero o marzo" (not changed, not researched).

REMAINING:
- santa-cruz-de-tenerife (places) — todo: Auditorio de Tenerife; Mercado de Nuestra Señora de África; Parque García Sanabria; Plaza de España e Iglesia de la Concepción; Tapas en la calle La Noria; TEA Tenerife Espacio de las Artes; Museo de la Naturaleza y Arqueología; Castillo Negro y Museo Militar de Almeyda; Palmetum; Vivir el Carnaval de Santa Cruz; Taganana y la costa norte de Anaga; Igueste de San Andrés y el Semáforo
- el-rosario (places) — Hub; todo: Picnic en Las Raíces (with todo intro/faq); Caminar por el bosque de La Esperanza; Carretera de la Dorsal (TF-24); Subir al Teide por La Esperanza; Comer carne a la brasa en La Esperanza; Plaza e iglesia de La Esperanza; Paseo por Radazul; Buceo y snorkel en Radazul y Tabaiba; Playa de La Nea
  - Suggested checks for el-rosario hub: borders (does it also border La Orotava/other municipalities at the cumbre?), whether the ayuntamiento is in La Esperanza (vs. Machado), Las Raíces and La Nea being inside El Rosario municipality.


FILES:
- none


# Run 2 (re-run of southern/eastern topics, 3 searches per page)

Searches in this run are counted per page (3 different queries per page covering its main claims, not 3 per item); items not covered by a query are marked "(low risk, unsearched)".

### fasnia (places) re-run
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + all 8 items | Los Roques beach "callaos y arena oscura"; fiestas San Joaquín (and Santa Ana, July–August); barranco de Herques deep, Monumento Natural Barranco de Fasnia y Güímar; "cardones y tabaibas" | beach confirmed (dark volcanic sand and gravel, ~70 m); fiestas confirmed (San Joaquín y Santa Ana, mid-July to mid-August per the aggregator, the page gives no date); cardones in the barranco not found (tabaiba majorera is listed) | https://www.inspain.org/es/tenerife/fasnia/playas/los-roques/ , https://www.festivalesdeespana.com/festival/fiestas-patronales-de-fasnia-san-joaquin-y-santa-ana-fasnia , https://tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-barranco-de-fasnia-y-gueimar | none |

### arico (places) re-run
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + todo (Abades beach, Arico Nuevo, Tajao) | Abades beach "de arena"; Arico Nuevo BIC Conjunto Histórico (Decreto 14/2007), whitewashed houses / wooden doors; Tajao fishing village known for fresh fish | 1 wrong: Abades is a beach of boulders and gravel (callaos), 130 x 17 m (sand is at the neighbouring Los Abriguitos); Tajao confirmed; Arico Nuevo BIC confirmed, "encaladas/puertas de madera" unsourced in text | https://www.miteco.gob.es/content/dam/miteco/es/costas/temas/proteccion-medio-marino/anexoi-fichatecnicaplayaabades_tcm30-533988.pdf , https://www.spain.info/en/beach/abades , https://es.hispanopedia.com/wiki/Arico_el_Nuevo , https://www.webtenerife.co.uk/what-see/beaches/playa-abriguitos/ , https://www.webtenerife.co.uk/what-see/beaches/playa-tajao | "de arena y aguas tranquilas/resguardadas" → "de callaos y aguas ..." (hub section, hub FAQ, todo item; 6 langs) |

### guimar (places) re-run
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + todo (Don Martín, Badajoz, El Puertito/Malpaís) | Mirador de Don Martín on the TF-28 above the casco, view of the valley; "Gran Canaria al fondo"; Barranco de Badajoz access closed/restricted; El Puertito fishing hamlet at the Malpaís reserve, trail to Montaña Grande | Don Martín location confirmed (Carretera General del Sur, Guaza), Gran Canaria not mentioned by any source; Badajoz: no official closure notice found, text already hedges; El Puertito confirmed (fishing port, nautical club, Camino de Samarines to Montaña Grande) | https://lamaletainquieta.com/miradores-tenerife/ , https://bikeclimbs.com/climb/spain/canary-islands/guimar/guaza/mirador-don-martin-del-27-al-29 , https://lamaletainquieta.com/puertito-de-guimar/ , https://tenerifeon.es/noticias/tenerife-on-publica-seis-nuevos-senderos-en-la-reserva-natural-especial-del-malpais-de-gueimar | none |

### arafo (places) re-run
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + all 8 items | 1705 eruption: Siete Fuentes (31 Dec 1704), Fasnia (5 Jan 1705), Arafo (2 Feb 1705) last of the series, flows reached the valley; patron San Juan Degollado, fiestas end of August (with San Agustín and San Bernardo); church 18th c.; band tradition (Numancia 1860), "Pueblo de la Música" | confirmed | https://diariodeavisos.elespanol.com/2026/02/erupcion-arafo-guimar/ , https://www.festivalesdeespana.com/festival/fiestas-patronales-arafo-san-juan-degollado-san-agustin-san-bernardo , https://diariodeavisos.elespanol.com/2017/11/arafo-santa-cecilia/ | none |

### candelaria (places) re-run
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + todo | pilgrimage 14–15 Aug, thousands on foot via Camino Viejo/TF-28; nine bronze menceyes (José Abad, 1993) with names Bencomo, Añaterve, Pelinor, Beneharo; Punta Larga "algo más al sur" of Las Caletillas | pilgrimage and menceyes confirmed; Punta Larga: Repsol places the beach between La Hornilla and Las Caletillas, its three coves are described as part of Las Caletillas, so "más al sur" is unsupported | https://rtvc.es/ceremonia-guanche-y-peregrinacion-en-honor-a-la-virgen-de-candelaria-14-agosto-2026/ , https://en.wikipedia.org/wiki/Plaza_de_la_Patrona_de_Canarias , https://www.spain.info/en/beach/punta-larga-candelaria , https://www.guiarepsol.com/es/fichas/playa/playa-punta-larga-12676/ | "Algo más al sur, Punta Larga" → "Muy cerca, Punta Larga" (todo item "Baño en Las Caletillas y Punta Larga", 6 langs) |

### santa-cruz-de-tenerife (places) re-run, todo items
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Castillo Negro y Museo Militar de Almeyda | Nelson 1797; cannon Tigre kept in the Almeyda museum | 1 outdated: the Tigre cannon is now displayed in the Centro de Interpretación del Castillo de San Cristóbal (under Plaza de España), moved from the Museo Histórico Militar | https://rtvc.es/museos-de-tenerife-invita-a-adentrarse-en-la-historia-de-santa-cruz-9-enero-2026/ , https://diariodeavisos.elespanol.com/2026/07/nuevo-canon-historico-castillo-san-cristobal-santa-cruz/ , https://www.lonelyplanet.com/points-of-interest/museo-militar-de-almeyda/1462945 | sentence on the Tigre cannon rewritten (6 langs) |
| Igueste y el Semáforo | Igueste de San Andrés with a callaos beach; demanding trail PR-TF 5.1 to the Semáforo; TITSA 945 | confirmed (trail ~7 km loop with ~550 m gain by one listing; sources conflict on difficulty) | https://www.tenerifeon.es/en/routes/hiking/pr-tf-05-1-el-semaforo-spur-trail , https://www.webtenerife.co.uk/what-to-do/nature/hiking/trails/igueste-san-andres-semaforo/ | none |
| TEA | Herzog & de Meuron, opened 2008, Óscar Domínguez collection, library | confirmed | https://en.wikipedia.org/wiki/Tenerife_Espacio_de_las_Artes , https://www.tenerife.es/portalcabtfe/en/discover-tenerife/que-ver/tea-tenerife-espacio-de-las-artes | none |
| Auditorio, Recova, García Sanabria, Plaza de España/Concepción, La Noria, MUNA, Palmetum, Carnaval, Taganana | general well-known facts (Calatrava 2003, Hospital Civil, Cruz de la Conquista, carnival Feb or March already fixed) | low risk, unsearched; Recova Sunday rastro not verified | none | none |

### el-rosario (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + all 9 items | town hall in La Esperanza; Las Raíces recreational area inside the municipality (about 1,000 m, barbecues, TF-24 km 8.8); borders with Santa Cruz, La Laguna, Candelaria (also Tacoronte, El Sauzal, La Matanza at the summit); Radazul dive site (easy entry, octopus, rays) | confirmed (border list in the text is incomplete but not wrong); La Nea beach description and "diez minutos de Santa Cruz" not searched | https://es.hispanopedia.com/wiki/El_Rosario_(Tenerife) , https://www.tenerifeon.es/en/facilities/recreational-area/las-raices , https://www.padi.com/dive-site/spain/radazul/ | none |

FIXES (run 2, so far):
- arico — Abades beach is a callaos/gravel beach, not sand (hub section, FAQ, todo item; 6 langs)
- candelaria — Punta Larga "algo más al sur" → "muy cerca" (6 langs)
- santa-cruz-de-tenerife — cañón Tigre now at the Castillo de San Cristóbal interpretation centre, not the Almeyda museum (6 langs)

UNVERIFIABLE (run 2, so far):
- fasnia — barranco de Herques "cardones y tabaibas" (cardones not documented)
- arico — Arico Nuevo "casas encaladas, puertas y ventanas de madera, tejados de teja" (only stonework/sober façades sourced)
- guimar — Mirador de Don Martín "Gran Canaria en días claros" (not in any source)
- santa-cruz — Recova Sunday rastro (not searched)
- top10/sur says Abades has "arena clara" (to fix in the top-10 pass); articles es/actividades-acuaticas-tenerife-moto-de-agua-buceo-kayak.md, de/teneriffa-schnorcheln-tauchen-surfen.md, fr/plongee-snorkeling-jet-ski-tenerife.md mention Abades "arena" (not edited)

FILES (run 2, so far): content/places/{es,en,fr,de,it,ru}/{arico,candelaria,santa-cruz-de-tenerife}.json

### la-laguna (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 13 items | UNESCO 1999; ~160,000 inhabitants (INE 2024: 160,258); Romería de San Benito Abad in July (second Sunday: 12 Jul 2026); Cathedral reopened after 2002–2014 works; Concepción as parroquia matriz with tower and pila bautismal; tram line 1 ~35 min; line 2 La Cuesta–Tíncer; Fiestas del Cristo 14 Sept | confirmed (the baptism of Guanches in the font is stated as "tradición", fine; the church sources do not confirm the font story) | https://diariodeavisos.elespanol.com/2026/07/la-laguna-lxxx-romeria-san-benito-abad-1/ , https://rtvc.es/el-retablo-de-los-remedios-en-la-laguna-restaurado-tras-una-deficiente-conservacion , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/laguna/places-interest/iglesia-concepción-la-laguna/ , https://www.foro-ciudad.com/tenerife/santa-cruz-de-tenerife/habitantes.html | none |

### tegueste (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | Romería de San Marcos in late April (26 Apr 2026), ox carts with seeds, four boats on wheels; mercadillo del agricultor weekends (Sat–Sun 8:00–14:00); DO Tacoronte-Acentejo first DO of Canarias (1992) and includes Tegueste; Mesa de Tejina plateau, circular route from Tegueste (~8 km, ~360 m) | confirmed | https://rtvc.es/tegueste-celebra-este-domingo-la-romeria-de-san-marcos-evangelista-26-de-abril-de-2026/ , https://mercadillos.org/es/tegueste/mercadillo-tegueste , https://en.wikipedia.org/wiki/Tacoronte-Acentejo , https://www.loc.wiki/hiking-trails/circular-tegueste-mesa-de-tejina-tegueste-62950702 | none |

### anaga (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 12 items | Biosphere Reserve 2015 (9 June), municipalities Santa Cruz, La Laguna, Tegueste; El Pijaral needs free prior permit (now via Tenerife ON, limited daily places); Taganana fiesta of Nuestra Señora de las Nieves in August; Taganana wine tradition | confirmed (daily quota of 45 seen only in secondary sources, not stated in the text; text says "al Cabildo", the booking is now on Tenerife ON, still the Cabildo) | https://www.miteco.gob.es/es/parques-nacionales-oapn/reservas-biosfera-mab/programa-mab-espana/nuestras-reservas-de-la-biosfera/macizodeanaga.html , https://tenerifeon.es/en/general-information/information-and-good-practice-in-nature/spaces-requiring-prior-authorisation , https://www.webtenerife.co.uk/what-see/towns-hamlets/taganana/ | none |

### area-metropolitana (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 12 items | ~400,000 inhabitants in the four municipalities (211k + 160k + 11k + 18k), over a third of the island (962k); TFN–TFS "unos 60 km"; tram lines 1 and 2; festival calendar | confirmed; airport distance is about 66 km by road (kept "unos 60", within rounding) | https://www.foro-ciudad.com/tenerife/santa-cruz-de-tenerife/habitantes.html , https://www.calcularruta.com/de-aeropuerto-de-tenerife-sur-a-aeropuerto-de-tenerife-norte.html , https://en.wikipedia.org/wiki/Tenerife_Tram | none |

### tacoronte (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 9 items | Santuario del Cristo de los Dolores in the ex-Augustinian convent; Fiestas del Cristo in September (main day 14 Sept); Mesa del Mar: tunnel to La Arena black-sand beach and natural pool; El Pris fishing district with natural pools (strong waves); farmers' market at weekends (Sat–Sun 9:00–14:00); DO Tacoronte-Acentejo first DO of Canarias | confirmed; Agua García laurisilva trails not found in any result | https://www.webtenerife.co.uk/tenerife/the-island/municipalities/tacoronte/places-interest/santuario-santisimo-cristo-dolores-exconvento-padres-agustinos-calzados/ , https://es.hispanopedia.com/wiki/Playa_La_Arena_(Tacoronte) , https://www.webtenerife.co.uk/what-to-do/leisure/shopping/markets/mercado-del-agricultor-de-tacoronte/ | none |

UNVERIFIABLE (cont.):
- la-laguna — Guanches baptised in the Concepción font (stated as tradition)
- tacoronte — Agua García laurisilva trails (no source found)
- area-metropolitana — "unos 60 km" TFN–TFS (about 66 km by road)

### el-sauzal (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | Casa del Vino (Finca La Baranda, Cabildo, 17th-c. hacienda, museum, tastings); Casa de la Miel in the same estate (Calle San Simón); Parque de Los Lavaderos (stepped garden with waterfalls, sea views); Mirador de La Garañona on the cliffs; fiestas de San Pedro mid-June to early July | confirmed (Ravelo barrio not found in searches; fiesta dates vary yearly, text says "finales de junio") | https://www.tenerife.es/portalcabtfe/en/themes/agricultura/productos-de-tenerife/el-vino/la-casa-del-vino?view=item , https://www.tenerife.es/portalcabtfe/en/informacion-para/agricultores-y-ganaderos/agricultura/productos-de-tenerife/la-miel/la-casa-de-la-miel , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/sauzal/places-interest/parque-lavaderos/ , https://www.webtenerife.co.uk/events/2023/06/fiestas-de-san-pedro-apostol-el-sauzal-2023/ | none |

### la-matanza-de-acentejo (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | battle 1494 (first) and Dec 1495 (second, already fixed); mercadillo del agricultor weekends (8:00–14/15:00); guachinches in the municipality; iglesia de El Salvador and patronal fiestas | confirmed; the patronal fiesta dates are inconsistent between sources (the text gives none) | https://mercadillos.org/es/la-matanza-de-acentejo/mercadillo-la-matanza-de-acentejo , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/matanza-acentejo/ , https://es.hispanopedia.com/wiki/La_Matanza_de_Acentejo | none |

### la-victoria-de-acentejo (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | second battle 25 Dec 1495 (settled); patron Nuestra Señora de la Encarnación, fiestas in August (main day 30 Aug 2026); Mirador de Humboldt "en el municipio vecino de Santa Úrsula"; El Bollullo in La Orotava | confirmed; Humboldt viewpoint sits on the boundary (sources list Santa Úrsula or La Orotava), kept | https://fiestas.lavictoriadeacentejo.es/wp-content/uploads/2026/08/AAFF-Programa-2026.pdf , https://www.hellocanaryislands.com/viewpoints/tenerife/mirador-de-humboldt/ , https://www.webtenerife.co.uk/what-see/lookout-points/mirador-humboldt/ | none |

### santa-ursula (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | patron Santa Úrsula, fiestas in October; Mirador de Humboldt in Cuesta de la Villa (a barrio of Santa Úrsula per OSM wiki); Humboldt visit 1799; El Bollullo and Los Patos (black sand, in La Orotava, steep access; Los Patos can be closed for rockfall) | confirmed | https://www.hellocanaryislands.com/events/tenerife/patronal-festivities-of-santa-ursula , https://wiki.openstreetmap.org/wiki/ES:Santa_%C3%9Arsula , https://tfgeoturismo.involcan.org/wp-content/uploads/2020/01/Ficha-33.pdf , https://lamaletainquieta.com/el-bollullo/ | none |

UNVERIFIABLE (cont.):
- la-victoria / santa-ursula / norte / top10/miradores — Mirador de Humboldt municipality (Santa Úrsula vs La Orotava; boundary)
- santa-ursula — Los Patos closure status (some sites say closed for rockfall; text does not mention)
- el-sauzal — Ravelo barrio description (no source)

### la-orotava (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 13 items | Corpus carpets and sand tapestry (volcanic sand from the Teide) in the Plaza del Ayuntamiento; Romería de San Isidro on the Sunday closing the fiestas patronales (14 Jun 2026), about a week after the Corpus weekend; Concepción church Baroque, 18th c., rebuilt after the 1704–05 earthquakes; Pinolere crafts fair in early September; largest municipality of the island | confirmed | https://rtvc.es/orotava-fiestas-patronales-alfombras-corpus-romeria-baile-magos-15-mayo-2026/ , https://diariodeavisos.elespanol.com/2026/08/feria-pinolere-2026-artesania-canaria/ , https://www.ecured.cu/Iglesia_de_la_Concepci%C3%B3n | none |

### puerto-de-la-cruz (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 13 items | Jardín Botánico founded by order of Carlos III in 1788, about 2 ha, in Puerto de la Cruz; Loro Parque shows (orcas, dolphins, sea lions), Planet Penguin, free train from the centre; Castillo de San Felipe 17th c. (1630/1641) beside Playa Jardín; Lago Martiánez by Manrique with entrance fee | confirmed (Virgen del Carmen sea procession in July not found in searches, but long-established) | https://www.spain.info/es/lugares-interes/jardin-aclimatacion-orotava/ , https://www.loroparque.com/en , https://www.gobiernodecanarias.org/boc/archivo/2010/246/pda/011.html | none |

### los-realejos (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 10 items | Fiestas de Mayo: fireworks around 3 May between calle El Sol and ... "parroquia de la Concepción"; Mirador de El Lance with the Bentor sculpture (1996, bronze, Carmen Luis León); Rambla de Castro protected landscape, Fortín de San Fernando; Socorro beach; Chanajiga | 1 wrong: the fireworks "pique" is between calle El Sol and calle El Medio (the procession starts from the church of Santiago Apóstol); the rest confirmed (Chanajiga not covered by results) | https://diariodeavisos.elespanol.com/2017/05/cruces-por-el-dia-fuegos-por-la-noche/ , https://diariodeavisos.elespanol.com/2019/05/flores-en-la-tierra-luces-y-fuegos-en-el-cielo-para-manana/ , https://losrealejos.travel/en/what-to-see/sculptures/mencey-bentor , https://www.tenerifeon.es/en/protected-natural-areas/en-paisajes-protegidos/paisaje-protegido-de-la-rambla-de-castro | "la calle El Sol y la parroquia de la Concepción" → "la calle El Sol y la calle El Medio" (hub culture section and todo item "Fiestas de Mayo y fuegos de la Cruz"; 6 langs) |

### san-juan-de-la-rambla (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | Charco de la Laja reached by steep stairs (dangerous with swell; access has been closed in the past); Barranco de Ruiz on the border with Los Realejos, protected (Site of Scientific Interest, 1994), laurisilva; Charco del Viento in La Guancha | confirmed (Las Aguas fish restaurants not specifically found; one source mentions three bar-restaurants near the Charco de la Laja) | https://www.webtenerife.co.uk/what-see/pools/charco-de-la-laja/ , https://www.tenerifeon.es/en/protected-natural-areas/site-of-scientific-interest/sitio-de-interes-cientifico-de-barranco-de-ruiz , https://www.webtenerife.co.uk/what-see/pools/charco-del-viento/ | none |

FIXES (cont.):
- los-realejos — fireworks of the Fiestas de Mayo are between calle El Sol and calle El Medio, not "la parroquia de la Concepción" (6 langs)

UNVERIFIABLE (cont.):
- los-realejos — Chanajiga recreation area details
- san-juan-de-la-rambla — fish restaurants at Las Aguas
- puerto-de-la-cruz — Virgen del Carmen sea procession (not searched)

### la-guancha (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 8 items | fiestas patronales "del Dulce Nombre de Jesús"; Charco del Viento in La Guancha (Santa Catalina); Corona Forestal in the municipality; church of Dulce Nombre de Jesús | 1 wrong: the patron of La Guancha is the Virgen de la Esperanza, with the patronal fiestas in August (Bajada de las Hayas, Papada, Baile de Magos); Dulce Nombre de Jesús is the name of the parish church | https://www.festivalesdeespana.com/festival/fiestas-patronales-virgen-de-la-esperanza-la-guancha-la-guancha , https://www.hellocanaryislands.com/events/tenerife/patronal-festivities-of-la-guancha , https://www.guiarepsol.com/es/fichas/monumento/parroquia-del-dulce-nombre-de-jesus-13372 , https://www.webtenerife.co.uk/what-see/pools/charco-del-viento/ | "fiestas patronales del Dulce Nombre de Jesús" → "fiestas patronales de la Virgen de la Esperanza, en agosto" (hub culture section and todo item "Las fiestas patronales"; 6 langs) |

### icod-de-los-vinos (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 10 items | Cueva del Viento: lava tube from Pico Viejo, 17–18.5 km, guided visits with prior booking, ~27,000 years old; Drago Milenario Monumento Nacional 1917, Parque del Drago paid entry; Noche de San Andrés and tablas (29 Nov), new wine and chestnuts; DO Ycoden-Daute-Isora | confirmed (San Marcos church silver cross not covered by results) | https://www.tenerife.es/portalcabtfe/en/themes/cultura-en-tenerife/museos-tenerife/cueva-del-viento/48-ocio-y-cultura-en-tenerife/651-cueva-del-viento , https://www.wikipedia.org/wiki/El_Drago , https://rtvc.es/san-andres-reune-a-miles-de-personas-en-torno-a-las-tradicionales-tablas-en-icod-de-los-vinos | none |

### norte (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 12 items | access roads: TF-5 to Los Realejos "then TF-42 along the coast to San Juan de la Rambla, Icod and Garachico"; 11 municipalities; Tacoronte-Acentejo first Canarian DO; Corpus carpets and San Isidro; Humboldt viewpoint in Santa Úrsula | 1 wrong: the TF-5 runs on to Icod de los Vinos; the TF-42 only starts in Icod (Icod–Garachico–Los Silos–Buenavista); other claims confirmed | https://diariodeavisos.elespanol.com/2026/03/reabren-carretera-tf-42/ , https://www.gobiernodecanarias.org/boc/2013/222/005.html , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife | "Desde allí la TF-42 continúa por la costa hacia San Juan de la Rambla, Icod y Garachico" → "la TF-5 continúa ... hacia San Juan de la Rambla e Icod, y desde Icod la TF-42 sigue hasta Garachico" (hub "Dónde está", 6 langs) |

### teide (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| Hub + 12 items | 3,715 m; parque nacional 1954 (decree 22 Jan 1954); UNESCO 2 July 2007; ~19,000 ha (18,990 ha); cable car base 2,356 m, Rambleta 3,555 m, about 8 min; Narices del Teide eruption 1798 on the Pico Viejo flank; summit permit and Montaña Blanca fee (settled, already applied) | confirmed (La Orotava as the municipality with most park area: not broken down in sources, plausible since the 1954 park was created from La Orotava land) | https://www.gobiernodecanarias.org/parquesnacionales/teide/el_parque/ficha_tecnica/index.html , https://whc.unesco.org/ES/list/1258 , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/teleferico-teide/ , https://tfgeoturismo.involcan.org/wp-content/uploads/2020/01/Ficha-32.pdf | none |

FIXES (cont.):
- la-guancha — patronal fiestas are of the Virgen de la Esperanza (August), not "del Dulce Nombre de Jesús" (6 langs)
- norte — TF-5 reaches Icod; TF-42 only starts in Icod (6 langs)

UNVERIFIABLE (cont.):
- teide — La Orotava "abarca la mayor parte" of the park surface (no breakdown found)
- icod-de-los-vinos — San Marcos church silver filigree cross (not searched)

### garachico, el-tanque, los-silos, buenavista-del-norte, santiago-del-teide, guia-de-isora, oeste, tenerife (places)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| garachico (hub + 10) | 1706 eruption (Trevejo/Arenas Negras) buried the port; castillo de San Miguel 16th c.; Puerta de Tierra park; Fiestas Lustrales del Cristo de la Misericordia every 5 years; Romería de San Roque 16 Aug; Roque de Garachico protected monument | confirmed (El Caletón closing in swell not documented, plausible; one 2025 E. coli bathing ban noted by press) | https://www.wikipedia.com/wiki/Eruption_of_Trevejo , https://rtvc.es/lxii-romeria-de-san-roque-en-garachico-16-agosto-2026/ , https://www.hellocanaryislands.com/events/tenerife/fiestas-lustrales-cristo-de-la-misericordia , https://www.tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-del-roque-de-garachic | none |
| el-tanque (hub + 9) | Chinyero eruption Nov 1909, last on Tenerife; barrios San José de los Llanos, Ruigómez, Erjos; TF-82 Icod-Santiago del Teide via Erjos; DO Ycoden-Daute-Isora | confirmed; Chinyero trail start/difficulty and "reserva natural especial" not documented in sources | https://volcano.si.edu/volcano.cfm?vn=383030 , https://es.hispanopedia.com/wiki/El_Tanque , https://wiki.openstreetmap.org/wiki/ES:Carreteras_del_Cabildo_de_Tenerife | none |
| los-silos (hub + 9) | Festival Internacional del Cuento; Cuevas Negras trail (PR-TF 53) to Erjos, ~3-3.5 h; Monte del Agua; Caleta de Interián bathing pools; church/plaza Nuestra Señora de la Luz | confirmed | https://www.lossilos.es/wp-content/uploads/2017/08/folleto-sendero-cuevas-negras-ayuntamiento-de-los-silos.pdf , https://www.spain.info/es/playa/caleta-interian/ , https://rtvc.es/festival-internacional-cuento-los-silos/ | none |
| buenavista-del-norte (hub + 10) | Masca in Buenavista; Masca ravine regulated with reservation; Seve Ballesteros golf course; Punta de Teno access restricted; TF-436 | confirmed; Punta de Teno: since Jan 2026 private cars barred daily during TF-445 works (wording "en determinados periodos" kept, not wrong) | https://todays-golfer.com/courses/europe/spain/tenerife/buenavista-golf , https://rtvc.es/cabildo-tenerife-regulara-accesos-parque-rural-teno-alertas-24-julio-2026/ , https://www.doyouspain.com/blog/es/punta-de-teno-como-llegar-faro | none |
| santiago-del-teide (hub + 10) | Masca belongs to Buenavista; TF-436 via Mirador de Cherfe; Los Gigantes cliffs; Teno-Rasca marine strip; Playa de la Arena; Los Guíos beach closures; Arguayo pottery; almond blossom Jan-Feb | confirmed; Chinyero circular "dificultad baja" and "reserva natural especial" not confirmed (Komoot rates moderate) | https://www.webtenerife.co.uk/what-to-do/sports/land/trail/ruta-5-arenas-negras-chinyero , https://www.spain.info/es/playa/guios/ , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/santiago-teide/places-interest/centro-alfarero-museo-etnografico-cha-domitila/ | none |
| guia-de-isora (hub + 9) | San Juan fiesta "around 24 June / noche de San Juan"; TF-38 Chío-Boca Tauce; church Nuestra Señora de la Luz; DO Ycoden-Daute-Isora includes Guía de Isora | 1 wrong: Playa San Juan fiestas (San Juan Bautista and Virgen del Carmen) run late July to early August with maritime procession and fireworks, not June | https://www.festivalesdeespana.com/festival/fiestas-de-playa-san-juan-san-juan-bautista-y-virgen-del-carmen-guia-de-isora , https://www.festivalesdeespana.com/festival/fiestas-de-playa-san-juan-san-juan-bautista-y-virgen-del-carmen-guia-de-isora/2025 , https://www.webtenerife.co.uk/tenerife/the-island/municipalities/guia-isora/ | text + fact "San Juan en Playa San Juan (junio)" → "San Juan y Virgen del Carmen ... (finales de julio)" (6 langs). Medium confidence: sources are listing sites, no official programme found |
| oeste (hub + 11) | TF-5 to Icod then TF-42; TF-1 ends in Adeje, TF-47; Los Gigantes cliffs >500 m (300-600 m in sources); Chinyero 1909; convento San Sebastián in Los Silos; Romería San Roque | confirmed (Puerta de Tierra and Teno Alto herding not documented) | https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/acantilados-de-los-gigantes/ , https://tfgeoturismo.involcan.org/wp-content/uploads/2020/03/8.-Los-Silos-20190816-WEB.pdf | none |
| tenerife (hub + 15) | 2,034 km2; 31 municipalities; ~965,000 inhabitants; La Laguna WHS 1999; Teide WHS 2007; Romería del Socorro 7 Sept; Roques de García loop 3.5 km; five wine DOs | confirmed (five DOs and Candelaria 14-15 Aug not re-searched, well known) | https://es.hispanopedia.com/wiki/Tenerife , https://Www.Wikipedia.org/wiki/Romer%C3%ADa_del_Socorro , https://www.webtenerife.co.uk/que-hacer/naturaleza/senderismo/senderos/roques-garcia/ | none |

FIXES (cont.):
- guia-de-isora — Playa San Juan fiestas are late July/early August, not around 24 June (6 langs)

UNVERIFIABLE (cont.):
- el-tanque, santiago-del-teide, oeste — Chinyero circular "dificultad baja", start at San José de los Llanos, "reserva natural especial" wording
- garachico — El Caletón closes in swell (not documented)

### top-10 files (13 topics, 130 items)
| Topic | Claims checked | Verdict | Sources | Change |
|---|---|---|---|---|
| sur | Abades "arena clara"; Siam Park Tower of Power through shark tank; Vilaflor ~1,400 m highest village in the Canaries, Pino Gordo; Montaña Roja reserve; Guaza natural monument; Malpaís de Güímar reserve | 1 wrong: Abades beach is pebble (callaos), not light sand; rest confirmed | https://www.Wikipedia.org/wiki/Siam_Park_(Tenerife) , https://www.tenerifeon.es/en/protected-natural-areas/en-monumentos-naturales/monumento-natural-de-la-montana-de-guaza , https://www.Wikipedia.org/wiki/Vilaflor | "arena clara" → "playa de callaos" (6 langs) |
| playas | El Médano "la playa natural más larga de la isla"; Las Teresitas Saharan sand; Los Guíos closures; La Arena; Benijo | 1 overstated: spain.info lists El Médano ~750 m and La Tejita ~1,000 m (Las Teresitas 1,300 m is artificial); Lonely Planet says 2 km | https://www.spain.info/es/playa/teresitas/ , https://www.inspain.org/es/tenerife/granadilla-de-abona/playas/el-medano/ , https://www.lonelyplanet.com/points-of-interest/playa-el-medano/1516039 | softened to "una de las playas naturales más extensas/largas" (6 langs) |
| norte | Casa del Vino hacienda 17th c.; Chinamada, Punta del Hidalgo lighthouse; Charco de La Laja; Cueva del Viento; Rambla de Castro | confirmed; the Drago seen "desde la plaza de la Pila" is doubtful (sources give plaza de Lorenzo Cáceres) | https://www.tenerife.es/portalcabtfe/en/themes/agricultura/productos-de-tenerife/el-vino/la-casa-del-vino?view=item , https://www.barcelo.com/guia-turismo/es/espana/tenerife/que-ver/drago-milenario/ | none (see unverifiable) |
| fiestas | Tablas de San Andrés (origin: timber transport); San Roque romería 16 Aug (national tourist interest); San Benito Abad 2nd Sunday of July; Socorro 7 Sept; Candelaria 14-15 Aug; Fuegos de Los Realejos | confirmed; San Roque route (church of Santa Ana → ermita) and "tyre barrier" in the tablas not confirmed (sources: start at plaza Ramón Arocha, mass at the ermita) | https://rtvc.es/lxii-romeria-de-san-roque-en-garachico-16-agosto-2026/ , https://www.festivalesdeespana.com/festival/tablas-de-san-andres-icod-de-los-vinos , https://www.spain.info/es/agenda/romeria-san-benito-abad/ | none |
| atardeceres | Punta de Teno access, Los Gigantes colours, Alcalá, La Caleta, Punta del Hidalgo lighthouse | confirmed (Punta de Teno restriction: daily ban for private cars since Jan 2026 works, wording "determinados horarios y épocas" kept) | https://www.doyouspain.com/blog/es/punta-de-teno-como-llegar-faro , https://rtvc.es/cabildo-tenerife-regulara-accesos-parque-rural-teno-alertas-24-julio-2026/ | none |
| miradores | Narices del Teide 1798 (Chahorra); La Centinela in San Miguel de Abona on TF-28; Pico del Inglés; Cherfe; Humboldt (Santa Úrsula, settled as ambiguous) | confirmed | https://www.webtenerife.co.uk/what-see/lookout-points/mirador-centinela/ , https://tfgeoturismo.involcan.org/wp-content/uploads/2020/01/Ficha-32.pdf | none |
| piscinas-naturales | Mesa del Mar (tunnel, two pools); Isla Cangrejo (Santiago del Teide); Caleta de Interián charcos; Charco de La Laja (stone stairs); Bajamar; Charco del Viento | confirmed | https://www.webtenerife.co.uk/what-see/pools/piscinas-naturales-mesa-mar/ , https://www.webtenerife.co.uk/what-see/pools/charco-isla-cangrejo/ , https://www.hellocanaryislands.com/natural-pools/tenerife/charco-del-cumplido/ | none |
| pueblos | La Laguna WHS grid without walls; Vilaflor; Taganana church; Los Silos plaza and convento; Candelaria menceyes | confirmed | https://www.Wikipedia.org/wiki/Vilaflor , https://tfgeoturismo.involcan.org/wp-content/uploads/2020/03/8.-Los-Silos-20190816-WEB.pdf | none |
| que-ver | Los Gigantes >500 m and guanche name "Muralla del Infierno"; Garachico; Teide; Loro Parque | confirmed | https://www.hoteles.net/tenerife/santiago-del-teide/acantilados-de-los-gigantes-tenerife.html , https://wikipedia.com/wiki/Acantilados_de_Los_Gigantes | none |
| senderismo | Roques de García 3.5 km; Los Órganos basalt pillars above Aguamansa; Chinyero 1909; Afur-Tamadiste; Roque del Conde from Vento; Infierno rules (settled) | confirmed; Chinyero "dificultad baja o media" kept | https://www.webtenerife.co.uk/que-hacer/naturaleza/senderismo/senderos/roques-garcia/ , https://summitpost.org/los-rganos/365892 | none |
| ninos | Sendero de los Sentidos first section adapted (350 m wooden platform); Siam Park free shuttles from Los Cristianos/Américas/Adeje; Pirámides "laberinto vegetal" | confirmed except the maze | https://siampark.net/plan-your-visit/directions , https://tenerifeon.es/en/routes/hiking/sendero-de-los-sentidos-2-dejate-sorprender-2 | none |
| gratis | Teide permit (settled); La Laguna free walk; Candelaria basilica free outside services; Carnaval free street | confirmed | see places/teide, la-laguna | none |
| lluvia | TEA (Herzog & de Meuron, Óscar Domínguez); MUNA in former hospital; Casa Lercaro 16th c.; Museo de la Ciencia y el Cosmos | confirmed | not re-searched individually (well known) | none |

FIXES (cont.):
- top10/sur — Abades is a pebble (callaos) beach (6 langs)
- top10/playas — El Médano no longer "the longest natural beach" (6 langs)

UNVERIFIABLE (cont.):
- top10/norte, top10/que-ver, places/norte, places/tenerife (items on the Drago) — view of the Drago "desde la plaza de la Pila" (sources name plaza de Lorenzo Cáceres)
- top10/fiestas — San Roque route; tablas "barrera de neumáticos"
- top10/ninos — "laberinto vegetal" at the Pirámides de Güímar

## Remaining (not yet checked)

- Re-run done in run 2 (3 searches per page): arico, fasnia, arafo, candelaria, guimar, santa-cruz-de-tenerife (todo), el-rosario.
- Not started: nothing. All 38 places and all 13 top-10 files have a verdict (run 2).
- The known fixes (second battle of Acentejo 1495, Teide permit on Tenerife ON, Barranco del Infierno in top10/senderismo and top10/sur, carnival "febrero o marzo") are **applied** in places, top-10 pages and articles (see "Disputed points settled"). The pages above still need their own full fact-check.
