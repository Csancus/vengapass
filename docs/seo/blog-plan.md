# VengaPass blog – kulcsszókutatás és szerkesztési terv (6 nyelv)

Dátum: 2026-12-09. Forrás: DataForSEO (Google Ads + DataForSEO Labs + Google SERP). Nyers adatok: `docs/seo/keywords-{es,en,de,fr,it,ru}.csv` (`keyword;volume;cpc;competition;kd;intent;cluster`).

## 0. Röviden

- **Költés: 5,54 USD** (egyenleg előtte 107,79 USD, utána 102,25 USD; keret 10 USD).
- Nyelvenként 8 új téma, a meglévő 8 cikk fordítási javaslatai és egy nyelvek közötti témakép (hreflang).
- A KD (keyword difficulty, 0–100) a DataForSEO Labs becslése. Helyi utazási kifejezéseknél szinte mindig 0–10, ezért **a valós nehézséget a SERP mutatja**. Az első oldalon TripAdvisor, GetYourGuide/Viator, nagy utazási blogok és fórumok vannak. Nagy márka nem uralja, de friss domainnek 3–6 hónap kell.
- A „deals / ofertas / Angebote / offerte” kifejezések szinte mind **utazási csomagot** jelentenek (repülő + szálloda). Blogtémának nem jók. A kereskedelmi szándékot a meglévő landing oldalak kezelik (`/ofertas-tenerife`, `/ofertas-residentes-canarias`, `/regalos-tenerife`). A blog feladata, hogy informatív forgalmat hozzon, és azt ajánlatokhoz vezesse.
- A volumenek havi átlagok (Google Ads, utolsó 12 hónap). A Google Ads a közeli változatokat összevonja: a `null`/hiányzó long-tail (pl. „things to do in tenerife with kids”) egy rokon kifejezésbe olvadt, ezért a csoport fő kifejezésének volumene a teljes igényt jelzi.

## 1. Adatforrások és helyek

| Nyelv | Volumen (Google Ads) | Kulcsszó-ötletek (Labs keyword_suggestions) | KD / szándék (Labs) | SERP |
|---|---|---|---|---|
| es | Spanyolország 2724 / es | 33 mag, Spanyolország | Spanyolország | Spanyolország, es |
| en | Egyesült Királyság 2826 / en | 32 mag, UK | UK | UK, en |
| de | Németország 2276 / de | 28 mag, DE | DE | DE, de |
| fr | Franciaország 2250 / fr | 24 mag, FR | FR | FR, fr |
| it | Olaszország 2380 / it | 25 mag, IT | IT | IT, it |
| ru | **Spanyolország + Kazahsztán + Németország + Izrael + Ukrajna, nyelv: ru (összegezve)** | Kazahsztán/ru (8 mag) és Ukrajna/ru (5 mag) | Kazahsztán/ru | Spanyolország, ru |

**Az orosz adatok korlátai:**
- A Google Ads API **nem ad adatot Oroszországra** (2643: „Invalid Field: location_code”), Fehéroroszországra (2112) sem. A DataForSEO Labs-ben az orosz nyelv csak Kazahsztánban és Ukrajnában érhető el. Yandex-adat a DataForSEO-ban nincs.
- Ezért a CSV `volume` oszlopa ru-nál **öt ország cirill keresésének összege**: ES, KZ, DE, IL, UA. A legfontosabb közönség a Spanyolországban (és Tenerifén) élő vagy ott nyaraló orosz anyanyelvű. A spanyol szám (2724/ru) a legrelevánsabb.
- A Google Ads 10-es alsó küszöböt ad. Sok kifejezés minden országban „10”, ez valójában <10–20/hó. Az összesített 50 tehát ≈ „néhány tucat keresés havonta”.
- A cirill **helynevek túlbecsültek** (pl. „тейде” Spanyolországban 5400, „лос кристианос” 3600). A Google valószínűleg a latin betűs változattal vonja össze őket. Ezeket nem vettük fő kulcsszónak, a mondatszerű kifejezéseket („что посмотреть на тенерифе”) igen. A „маска” (= maszk) és a „мохо” általános szó, ezek zajosak.
- Következtetés: az **orosz blog alacsony prioritású** (havi összforgalom-potenciál néhány száz keresés). Inkább a helyben élő orosz közösségnek szól, és hosszú távon építi a márkát.

**Szűrés:** a kulcsszó tartalmazza Tenerifét, egy zónát vagy helyi fogalmat (teide, guachinche, mojo…). Kizártuk: szállodák/hotelspák neve, repülő/komp/autóbérlés, időjárás/webkamera, kaszinó-„bonos”, állás, ingatlan, recept, egyes guachinche-nevek (navigációs), versenytárs- és márkanevek (Groupon kivételével, amit jelzésnek megtartottunk). Klaszterek: `teide`, `guachinches`, `restaurantes-comida`, `que-hacer`, `excursiones`, `ballenas-delfines`, `barco`, `acuaticos`, `moto-quad`, `parapente`, `senderismo`, `spa-masaje`, `noche-fiesta`, `vino`, `ofertas-bonos`, `regalos`, `ninos-familia`, `pareja-romantico`, `lluvia`, `temporada-invierno`, `carnaval`, `parques-tematicos` (Siam/Loro csak kontextus), `general`. A zónát `:zóna` utótag jelöli (pl. `restaurantes-comida:la-laguna`).

**Költség bontás:** Labs keyword_suggestions 183 hívás ≈ 3,86 USD · Google Ads search_volume 10 hívás + 3 sikeres helyteszt ≈ 1,17 USD · KD + intent ≈ 0,43 USD · SERP 31 hívás ≈ 0,06 USD · egy időtúllépéses, újrapróbált hívás ≈ 0,02 USD. Összesen **5,54 USD** (az egyenlegkülönbség alapján).

Jelölés a táblákban: `vol` = havi volumen, `KD` = Labs-nehézség, 🔗 = több nyelven is szereplő téma (hreflang-csoport betűjele a 8. fejezetben).

---

## 2. Spanyol (es) – Spanyolország + helyi lakosok

Mintázat: a spanyol keresések **helyiek**. La Laguna és Santa Cruz éttermei, guachinche „cerca de mí”, brunch, residente-bónuszok. A szárazföldi turista a Teidét és a tipikus ételt keresi. Ez a legerősebb piac: nagy volumen, KD ≈ 0.

| # | Téma | Fő kulcsszó (vol / KD) | Szándék |
|---|---|---|---|
| 1 | Mejores guachinches por zona | guachinches tenerife (12 100 / 5) | info + helyi kereskedelmi |
| 2 | Dónde comer en La Laguna | restaurantes la laguna (8 100 / 0) | kereskedelmi |
| 3 | Comida típica de Tenerife 🔗A | papas arrugadas (12 100 / 0) + comida tipica tenerife (720 / 0) | info |
| 4 | Restaurantes en Santa Cruz | restaurantes santa cruz de tenerife (5 400 / 5) | kereskedelmi |
| 5 | Ruta por el norte: La Orotava, Puerto de la Cruz, Garachico 🔗G | que ver en la orotava (2 400 / 0) | info |
| 6 | Brunch en Tenerife | brunch tenerife (2 400 / 0) | kereskedelmi |
| 7 | Alquilar moto en Tenerife 🔗D | alquiler moto tenerife (1 300 / 5) | tranzakciós |
| 8 | Moto de agua, buceo y kayak 🔗E | jet ski tenerife (1 600 / 0) + buceo tenerife (1 600 / 3) | info + tranzakciós |

### ES-1 · Los mejores guachinches de Tenerife por zonas (norte, sur, La Laguna, La Orotava)
- **Fő:** guachinches tenerife – 12 100 / KD 5 (guachinche tenerife 12 100, guachinche 33 100, guachinche cerca de mí 33 100)
- **Másodlagos:** guachinches la orotava (3 600), guachinche la laguna (2 900), guachinches tenerife norte (2 900), guachinche puerto de la cruz (1 300), guachinche tenerife sur (1 000), guachinche abierto hoy (880), guachinches tacoronte (720), guachinche en la matanza (720)
- **Szándék:** informatív/helyi, erős vásárlási hajlam („hol eszünk ma”)
- **Slug:** `mejores-guachinches-tenerife-por-zonas`
- **H2:** Cómo elegir un guachinche (y cómo saber si es auténtico) · Guachinches en La Orotava · Guachinches en Tacoronte, El Sauzal y La Matanza · Guachinches en La Laguna · Guachinches en el sur de Tenerife · Guachinches abiertos hoy: horarios y temporada · Precios orientativos y qué pedir · Ofertas en guachinches y restaurantes canarios
- **Linkek:** `/categoria-producto/restaurantes`, zónák: la-orotava, la-laguna, puerto-de-la-cruz; a meglévő `guachinches-tenerife-que-son` cikk (oda-vissza link; a meglévő a „qué es”, az új a listás cikk). Demo ajánlat: „Guachinche para 4” (La Orotava).
- **SERP:** Facebook-csoportok (Guachinches Modernos), guachincheando.com, guachinchesmodernos.com, diariodeavisos, tenerifepropertyhub. **Formátum:** zónás lista. Nincs erős, rendezett útmutató, ezért nagy a lehetőség.

### ES-2 · Dónde comer en La Laguna: restaurantes, tapas y brunch por zonas
- **Fő:** restaurantes la laguna – 8 100 / KD 0
- **Másodlagos:** restaurantes en la laguna tenerife (1 000), donde comer en la laguna (1 600), mejores restaurantes la laguna (320), los 10 mejores restaurantes en la laguna (260), restaurantes en la laguna mejor valorados (170), tapas la laguna (110), brunch la laguna (720), guachinche la laguna (2 900)
- **Szándék:** kereskedelmi (helyi lakos + diák + turista)
- **Slug:** `donde-comer-en-la-laguna`
- **H2:** La Laguna en un vistazo: casco histórico y zonas para comer · Restaurantes canarios tradicionales · Tapas y bares de la calle Herradores y La Noria… · Brunch y cafés de especialidad · Comer barato en La Laguna · Guachinches cerca de La Laguna · Ofertas en restaurantes de La Laguna
- **Linkek:** `/tenerife/la-laguna`, `/tenerife/la-laguna/restaurantes`, `/categoria-producto/dulces` (Dulce Laguna demo), `/categoria-producto/fiesta` (La Laguna Tapas Tour)
- **SERP:** TripAdvisor (több országkód), Facebook, tenerifepass.net, OpenTable, autoreserve. **Formátum:** listák és aggregátorok, kevés saját szerkesztői tartalom. Egy jó helyi útmutató felkerülhet a 3–5. helyre.

### ES-3 · Comida típica de Tenerife: 12 platos (y dónde probarlos) 🔗A
- **Fő:** papas arrugadas – 12 100 / KD 0 (a recept-szándékot nem célozzuk); komm. fő: comida tipica tenerife – 720 / KD 0
- **Másodlagos:** mojo picon (12 100), papas arrugadas con mojo (1 900), papas arrugadas canarias (480), vino de tenerife (260), cata de vinos tenerife (260), bodegas tenerife (590), casa del vino tenerife (2 400, nav.)
- **Szándék:** informatív → éttermekhez vezet
- **Slug:** `comida-tipica-de-tenerife`
- **H2:** Papas arrugadas y mojo (rojo y verde) · Carnes: cabra, conejo en salmorejo, carne de fiesta · Pescado: vieja, cherne, lapas · Gofio, potaje y escaldón · Quesos y postres (bienmesabe, quesillo) · Vino de Tenerife y bodegas · Dónde probarlo: guachinches, restaurantes canarios y bodegas · Ofertas para comer canario
- **Linkek:** `/categoria-producto/restaurantes`, `/categoria-producto/bebidas` (Bodega Valle Norte), `/donde-comer-en-tenerife`, ES-1
- **SERP:** barcelo.com, National Geographic, Spring Hoteles, tenerife.es, eDreams, guachincheromance.com. **Formátum:** „X platos típicos” lista. Erős domainek, de egyik sem köti össze a „hol”-lal. A mi szögünk a „dónde probarlo” + ajánlat.

### ES-4 · Restaurantes en Santa Cruz de Tenerife: dónde comer bien (y barato)
- **Fő:** restaurantes santa cruz de tenerife – 5 400 / KD 5
- **Másodlagos:** donde comer en santa cruz de tenerife (1 300), mejores restaurantes santa cruz de tenerife (590), restaurantes santa cruz de tenerife baratos (390), restaurantes estrellas michelin tenerife (390), brunch santa cruz de tenerife (720), restaurantes con terraza santa cruz
- **Szándék:** kereskedelmi
- **Slug:** `restaurantes-santa-cruz-de-tenerife`
- **H2:** Zonas para comer: La Noria, centro, Mercado de África, Las Teresitas · Cocina canaria · Gastrobares y tapas · Comer barato y menús del día · Para una ocasión especial · Brunch en Santa Cruz · Ofertas en restaurantes de Santa Cruz
- **Linkek:** `/tenerife/santa-cruz-de-tenerife`, `/tenerife/santa-cruz-de-tenerife/restaurantes`, demo: Sabor Gastrobar
- **SERP:** TripAdvisor, OpenTable, economiadigital, hogarmania, restauranis, Michelin. **Formátum:** lista/aggregátor.

### ES-5 · Qué ver en el norte de Tenerife: La Orotava, Puerto de la Cruz y Garachico en un día 🔗G
- **Fő:** que ver en la orotava – 2 400 / KD 0
- **Másodlagos:** que ver en puerto de la cruz (2 400), que ver en garachico (1 900), restaurantes puerto de la cruz (3 600), donde comer en puerto de la cruz (1 300), que hacer en puerto de la cruz (480), spa puerto de la cruz (1 000)
- **Szándék:** informatív (útvonal)
- **Slug:** `que-ver-norte-tenerife-orotava-puerto-garachico`
- **H2:** Ruta de un día por el norte · La Orotava: casco, balcones y valle · Puerto de la Cruz: Lago Martiánez y casco · Garachico e Icod (El Caletón, Drago) · Dónde comer en la ruta · La ruta en moto · Ofertas en el norte
- **Linkek:** zónák: la-orotava, puerto-de-la-cruz, garachico. **Valós ajánlat:** „Tour guiado en moto a Icod de los Vinos y Garachico”. Zen Puerto (bienestar), Bodega Valle Norte.
- **SERP:** (nem futott) A zónaoldalakkal együtt érdemes; a `/tenerife/{zona}` oldalak kanonikusak maradnak, a cikk útvonal-formátum.

### ES-6 · Los mejores brunch de Tenerife (norte, sur, Santa Cruz y La Laguna)
- **Fő:** brunch tenerife – 2 400 / KD 0
- **Másodlagos:** desayunos tenerife (880), brunch santa cruz de tenerife (720), brunch la laguna (720), brunch tenerife norte (590), brunch tenerife sur (390), mejor brunch tenerife (140), brunch tenerife regalo (210)
- **Szándék:** kereskedelmi; erős ajándék-/bón-szándék („regalo”, Groupon-találat)
- **Slug:** `mejores-brunch-tenerife`
- **H2:** Brunch en Santa Cruz · Brunch en La Laguna · Brunch en el norte (Puerto, La Orotava) · Brunch en el sur (Costa Adeje, Los Cristianos, El Médano) · Brunch para regalar · Ofertas de brunch y desayuno
- **Linkek:** `/categoria-producto/dulces`, `/categoria-producto/restaurantes`, `/regalos-tenerife`, `/tarjeta-regalo-tenerife`
- **SERP:** **Groupon.es az 1. helyen** (brunch deal), TripAdvisor, welikecanarias, azulflojito, tenerife-city, egy másik kuponoldal is. **A SERP kupon-szándékot mutat**, ez tökéletesen illik egy bónpiactérhez. Ez az egyik legjobb ES téma.

### ES-7 · Alquilar moto en Tenerife: precios, carnet y las mejores rutas 🔗D
- **Fő:** alquiler moto tenerife – 1 300 / KD 5
- **Másodlagos:** alquilar moto en tenerife (1 300), alquiler de moto en tenerife (590), alquiler moto tenerife norte (210), alquiler moto tenerife sur (140), alquiler moto santa cruz de tenerife (140), moto tenerife (880), ruta en moto tenerife
- **Szándék:** tranzakciós
- **Slug:** `alquilar-moto-en-tenerife`
- **H2:** Qué carnet necesitas (A2, A, 125 cc) · Precios por día y semana · Qué moto elegir (trail, touring, scooter) · Las mejores rutas: Teide, Anaga, costa sur y Los Gigantes, Icod–Garachico · Seguridad, viento y curvas · Alquiler con guía vs. por libre
- **Linkek:** **valós ajánlatok:** Voge 900 DSX és 525 DSX bérlés, 4 vezetett motortúra; `/categoria-producto/experiencias`, meglévő `subir-al-teide-en-moto-guia`
- **SERP:** helyi bérlők (masquemotos, rent-a-todo, canaryride, moto4fun), canariasenmoto, knowtenerife. **Formátum:** szolgáltatóoldalak, kevés útmutató. Útmutató + ár-tábla + túrák = könnyű rés.

### ES-8 · Moto de agua, buceo, kayak y snorkel en Tenerife: precios y dónde 🔗E
- **Fő:** jet ski tenerife – 1 600 / KD 0; buceo tenerife – 1 600 / KD 3
- **Másodlagos:** moto de agua tenerife (1 000), kayak tenerife (880), surf tenerife (880), snorkel tenerife (720), moto de agua tenerife sur (260), alquiler moto de agua tenerife (210), bautismo de buceo tenerife (90), nadar con tortugas tenerife (70)
- **Szándék:** info + tranzakciós
- **Slug:** `actividades-acuaticas-tenerife-moto-de-agua-buceo-kayak`
- **H2:** Moto de agua: rutas y precios · Bautismo de buceo y dónde bucear · Kayak y snorkel con tortugas · Surf y kitesurf (El Médano) · Qué elegir según tu nivel · Ofertas en actividades acuáticas
- **Linkek:** `/categoria-producto/experiencias`, zónák: los-cristianos (Azul Buceo demo), costa-adeje, el-medano, los-gigantes

**ES tartalék (következő kör):** Las Verónicas / discotecas tenerife (2 400 / 1 900), Carnaval Santa Cruz 2027 (2 400 / KD 42–45, szezonális: jan. közepéig kell élesíteni), bonos consumo canarias / ofertas residentes (720–4 400, a landing oldalt erősíti), alquilar barco tenerife (590), spa/masaje tenerife (2 400 / 1 900, a meglévő spa-cikket erősíti), despedida de soltera/soltero (170 + 170), celebrar cumpleaños (210).

**ES – meglévő cikkek:** mind megvannak spanyolul. Fő kulcsszó-ellenőrzés: guachinche-cikk → „guachinche” 33 100 (a listás ES-1-gyel kiegészül); Teide-túra → „teleférico del teide” (12 100–22 200 csoport), „excursion teide” 1 000; delfin → „avistamiento de ballenas tenerife” 480; spa → „spa tenerife” 2 400, „spa en tenerife sur” 720; tél → „navidad en tenerife” 390 (gyenge, rendben van); Costa Adeje → „que hacer en costa adeje”; motoros Teide → „ruta moto teide”.

---

## 3. Angol (en) – Egyesült Királyság

Mintázat: a brit turista **délen** nyaral (Costa Adeje, Las Américas, Los Cristianos). Éttermet, bárt, beach clubot, Veronicast és kirándulást keres. A „best restaurants {zóna}” kifejezések erősek és KD 0. A SERP-ben TripAdvisor és fórumok vannak, így szerkesztői cikkel jól lehet versenyezni.

| # | Téma | Fő kulcsszó (vol / KD) | Szándék |
|---|---|---|---|
| 1 | Best restaurants in Costa Adeje | restaurants in costa adeje (3 600 / 0) | kereskedelmi |
| 2 | Veronicas & Tenerife nightlife 🔗F | veronicas tenerife (5 400 / 2) | info |
| 3 | Best Tenerife excursions (prices) 🔗C | tenerife excursions (2 900 / 11) | kereskedelmi |
| 4 | Beach clubs in Tenerife | beach clubs tenerife (2 900 / 4) | kereskedelmi |
| 5 | Los Cristianos: restaurants & bars 🔗H | los cristianos restaurants (1 000 / 0) | kereskedelmi |
| 6 | Tenerife food guide 🔗A | mojo sauce (1 900 / 0) + canarian restaurants tenerife (1 600 / 0) | info → komm. |
| 7 | Adrenaline: jet ski, quad, boat party, paragliding 🔗E | jet ski tenerife (1 000 / 0) | info + tranz. |
| 8 | Things to do in Puerto de la Cruz 🔗G | things to do in puerto de la cruz (1 000 / 0) | info |

### EN-1 · The best restaurants in Costa Adeje (by area, with prices)
- **Fő:** restaurants in costa adeje – 3 600 / KD 0
- **Másodlagos:** best restaurants costa adeje (2 400), good restaurants in costa adeje (2 400), bars costa adeje (880), beach club costa adeje (880), restaurants with a view tenerife, best restaurants la caleta, costa adeje nightlife (880)
- **Szándék:** kereskedelmi
- **Slug:** `best-restaurants-costa-adeje`
- **H2:** Where to eat in Costa Adeje: La Caleta, Playa del Duque, Fañabé, San Eugenio · Sea-view restaurants · Canarian and seafood · Romantic dinners · Family-friendly and budget eats · Christmas Day and special occasions · Restaurant deals in Costa Adeje
- **Linkek:** `/en/tenerife/costa-adeje`, a Costa Adeje kerületoldalak (la-caleta, san-eugenio, fanabe, playa-del-duque), `/en/category/restaurantes`, meglévő `things-to-do-in-costa-adeje-guide`. Demo: La Terraza del Duque.
- **SERP:** knowtenerife.com (#1), restaurant-saját oldalak, holidayextras, trip.com, Facebook, TripAdvisor; fizetett hirdetés is van. **Formátum:** zónás listicle. Ez a legjobb EN téma: magas szándék, gyenge szerkesztői verseny.

### EN-2 · Veronicas Tenerife: the strip, bars and clubs (and where to go instead) 🔗F
- **Fő:** veronicas tenerife – 5 400 / KD 2
- **Másodlagos:** tenerife nightlife (1 900), tenerife clubs (1 900), tenerife strip (1 600), veronicas strip (1 000), playa de las americas nightlife (720), playa de las americas bars (390), costa adeje nightlife (880), stag do tenerife (210), hen party tenerife (170)
- **Szándék:** informatív, kereskedelmi hajlam
- **Slug:** `veronicas-tenerife-nightlife-guide`
- **H2:** What and where is Veronicas · Best bars and clubs on the strip · Golden Mile and Starco · Cocktail and rooftop bars (quieter options) · Nightlife in Costa Adeje and Los Cristianos · Stag and hen nights · Safety tips · Nightlife deals
- **Linkek:** `/en/tenerife/playa-de-las-americas`, `/en/category/fiesta`, `/en/category/bebidas`. Demo: Club Noche Américas, Sunset Rooftop.
- **SERP:** **szinte kizárólag TripAdvisor-fórum** (8-ból 7), plusz Pinterest. Nincs szerkesztői útmutató, ez nagyon könnyű rés.

### EN-3 · The best Tenerife excursions: what's worth it and what it costs 🔗C
- **Fő:** tenerife excursions – 2 900 / KD 11
- **Másodlagos:** tenerife activities (880), teide excursions tenerife (590), day trips tenerife (320), tenerife la gomera day trips (210), stargazing tenerife (880), mount teide stargazing tour (140), boat trip tenerife (1 000), whale watching tenerife (1 600)
- **Szándék:** kereskedelmi (CPC 1,01 GBP)
- **Slug:** `best-tenerife-excursions-prices`
- **H2:** How to choose an excursion · Teide (day, sunset, stargazing) · Whale and dolphin trips · Boat trips and catamarans · La Gomera day trip · Motorbike, quad and jeep tours · Prices compared · Booking direct vs. on the street · Excursion deals
- **Linkek:** `/en/category/experiencias`, valós motortúrák, `mount-teide-visit-guide`, `whale-and-dolphin-watching-tenerife`
- **SERP:** Viator, GetYourGuide, TripAdvisor, wanderlog, escursionitenerife.com, blogok. **Formátum:** OTA-lista és „X best tours” cikk. Közepesen nehéz: az OTA-k erősek, de a blogok gyengék. Ár-összehasonlító táblával kell megkülönböztetni.

### EN-4 · The best beach clubs in Tenerife (Costa Adeje, Las Américas and beyond)
- **Fő:** beach clubs tenerife – 2 900 / KD 4
- **Másodlagos:** beach club costa adeje (880), sunset bars tenerife, rooftop bars tenerife, cocktail bars costa adeje, los gigantes beach club (110), bars costa adeje (880)
- **Szándék:** kereskedelmi (CPC 1,40)
- **Slug:** `best-beach-clubs-tenerife`
- **H2:** What to expect (day beds, minimum spend, dress code) · Costa Adeje beach clubs · Playa de las Américas · Family-friendly options · Sunset and rooftop bars · Prices and how to save · Beach club and cocktail deals
- **Linkek:** `/en/category/bebidas`, `/en/category/fiesta`, zónák: costa-adeje, playa-de-las-americas
- **SERP:** Instagram, TripAdvisor (norvég!), welikecanarias, Facebook, spain-holiday, stag-do oldal. **Gyenge SERP**, egy rendezett lista gyorsan rangsorolhat.

### EN-5 · Los Cristianos: best restaurants, bars and things to do 🔗H
- **Fő:** los cristianos restaurants – 1 000 / KD 0
- **Másodlagos:** best restaurants in los cristianos (880), los cristianos bars (720), things to do in los cristianos (720), los cristianos italian restaurants (210), things to do in playa de las americas (590), restaurants in playa de las americas (720)
- **Szándék:** kereskedelmi
- **Slug:** `los-cristianos-restaurants-bars-things-to-do`
- **H2:** Los Cristianos in a nutshell · Seafront and harbour restaurants · Canarian, Italian and international · Bars and evening drinks · Things to do (beach, boat trips, La Gomera ferry, diving) · Next door: Playa de las Américas · Deals in Los Cristianos
- **Linkek:** `/en/tenerife/los-cristianos`, Helados La Playa, Azul Buceo demo, `/en/category/restaurantes`

### EN-6 · Tenerife food guide: what to eat and where to try it 🔗A
- **Fő:** mojo sauce – 1 900 / KD 0; canarian restaurants tenerife – 1 600 / KD 0
- **Másodlagos:** tenerife food (720), papas arrugadas (1 000), canarian food (480), traditional tenerife food (110), tenerife food prices (90), guachinches (590), tenerife wine tasting (170), tenerife wine tour (110)
- **Szándék:** info → kereskedelmi
- **Slug:** `tenerife-food-guide-what-to-eat`
- **H2:** Must-try dishes (papas arrugadas, mojo, goat, fresh fish) · Desserts and cheese · Canarian wine · Guachinches explained · Best areas for Canarian restaurants · Food prices in Tenerife · Food and drink deals
- **Linkek:** `guachinches-tenerife-what-are-they`, `/en/category/restaurantes`, `/en/category/bebidas`
- **SERP:** escursionitenerife, arrivalguides, Facebook, ibnbattutatravel, TripAdvisor, blogok. Gyenge, könnyű.

### EN-7 · Adrenaline in Tenerife: jet skis, quads, boat parties and paragliding 🔗E
- **Fő:** jet ski tenerife – 1 000 / KD 0
- **Másodlagos:** boat party tenerife (880), scuba diving tenerife (720), quad bike tenerife (590), paragliding tenerife (590), surfing tenerife (480), motorbike hire tenerife (390), scooter hire tenerife (260), buggy tour tenerife (170)
- **Szándék:** info + tranzakciós (CPC 1,3–2,6)
- **Slug:** `adventure-activities-tenerife`
- **H2:** Jet ski safaris · Quad and buggy tours · Paragliding from Ifonche · Boat parties · Scuba and try-dives · Motorbike tours and hire · Prices and age limits · Adventure deals
- **Linkek:** valós motortúrák + Voge-bérlés, `/en/category/experiencias`, `ride-motorbike-to-teide-guide`

### EN-8 · Things to do in Puerto de la Cruz (and where to eat) 🔗G
- **Fő:** things to do in puerto de la cruz – 1 000 / KD 0
- **Másodlagos:** puerto de la cruz restaurants (480), best restaurants in puerto de la cruz (320), things to do in tenerife north, loro parque (12 100 – csak kontextus), lago martianez
- **Szándék:** info
- **Slug:** `things-to-do-in-puerto-de-la-cruz`
- **H2:** Old town and harbour · Lago Martiánez and beaches · Day trips: La Orotava, Teide, Garachico · Where to eat · Massage and wellness · Deals in Puerto de la Cruz
- **Linkek:** `/en/tenerife/puerto-de-la-cruz`, Zen Puerto demo, Icod–Garachico motortúra

**EN tartalék:** Christmas in Tenerife (880; a christmas dinner csak 70 → gyenge, a téli cikkbe beépíteni), tenerife hiking (1 300), things to do in south tenerife (880), tenerife massage (720), stag do tenerife (210).

**EN – meglévő cikkek:** mind megvannak angolul. Fő kulcsszó-ellenőrzés: whale → „whale watching tenerife” 1 600 (erős, jó); winter → „tenerife in january/december/february” 1 300 egyenként, ezért **a H2-ket hónapokra kell bontani**; Teide → „teide cable car tickets” 390, „mount teide excursions” 590; spa → „tenerife spa” 480, „massage costa adeje” 390; Costa Adeje → „things to do in costa adeje” 1 900.

---

## 4. Német (de) – Németország

Mintázat: a német **északon** is otthon van (Puerto de la Cruz: 27 100 navigációs/info), túrázik (wandern 2 400, Masca 1 900), „Geheimtipps”-et keres, hónapra tervez (im Januar/Dezember/Februar/November egyenként 720–880), és sokan telelnek. Éttermet ritkábban keres.

| # | Téma | Fő kulcsszó (vol / KD) | Szándék |
|---|---|---|---|
| 1 | Sehenswürdigkeiten & Geheimtipps 🔗B | teneriffa sehenswürdigkeiten (6 600 / 0) | info |
| 2 | Wandern auf Teneriffa 🔗I | teneriffa wandern (2 400 / 10) | info |
| 3 | Puerto de la Cruz Tipps 🔗G | teneriffa puerto de la cruz (1 900 / 3) | info |
| 4 | Kanarische Küche 🔗A | papas arrugadas (5 400 / 0) | info |
| 5 | Aktivitäten & Ausflüge 🔗C | teneriffa aktivitäten (880 / 0) + ausflüge (880 / 0) | info → komm. |
| 6 | Teneriffa mit Kindern | teneriffa mit kindern (720 / 0) | info |
| 7 | Schnorcheln, Tauchen, Surfen 🔗E | teneriffa tauchen (720 / 43) + surfen (720 / 0) | info + tranz. |
| 8 | Motorrad mieten 🔗D | motorrad mieten teneriffa (390 / 0) | tranzakciós |

### DE-1 · Teneriffa Sehenswürdigkeiten: 15 Highlights und echte Geheimtipps 🔗B
- **Fő:** teneriffa sehenswürdigkeiten – 6 600 / KD 0
- **Másodlagos:** sehenswürdigkeiten in teneriffa (720), teneriffa geheimtipps (480), teneriffa highlights (390), teneriffa must see (390), sehenswürdigkeiten teneriffa süden (390), teneriffa norden (1 000), teneriffa süden (1 000), santa cruz teneriffa sehenswürdigkeiten (480)
- **Szándék:** informatív
- **Slug:** `teneriffa-sehenswuerdigkeiten-geheimtipps`
- **H2:** Norden oder Süden? · Teide-Nationalpark · Anaga-Gebirge · La Orotava und Puerto de la Cruz · Garachico und Masca · Los Gigantes · La Laguna und Santa Cruz · Geheimtipps abseits der Massen · Rundreise-Vorschlag (3/5/7 Tage) · Erlebnisse günstiger buchen
- **Linkek:** valamennyi zóna, `/de/tenerife/{zona}` (ha a DE route kész), motortúrák (Anaga, Teide, Icod–Garachico)
- **SERP:** TUI Musement blog, checkedholidays, HolidayCheck, triptionary, ferienhaus-teneriffa, alltours blog, YouTube; fizetett hirdetés is van. **Formátum:** hosszú listicle („21/50 Dinge”). Közepes nehézség (tour operátorok), de a KD 0 és a volumen miatt megéri.

### DE-2 · Wandern auf Teneriffa: die schönsten Routen (Anaga, Masca, Teide) 🔗I
- **Fő:** teneriffa wandern – 2 400 / KD 10
- **Másodlagos:** wandern auf teneriffa (2 400), masca schlucht (1 900), teide wanderung (590), wandern teneriffa (720), masca schlucht wandern (210), teneriffa nord wandern (90), wandern auf eigene faust (90)
- **Szándék:** informatív
- **Slug:** `wandern-teneriffa-schoenste-routen`
- **H2:** Beste Jahreszeit und Ausrüstung · Anaga: Cruz del Carmen, Taganana · Masca-Schlucht (Genehmigung, Boot zurück) · Teide und Pico Viejo (Permiso) · Orotava-Tal · Einfache Touren mit Kindern · Nach der Wanderung: Guachinche & Wellness · Geführte Touren und Angebote
- **Linkek:** zónák: anaga, teide, garachico; Anaga-motortúra (alternatíva), `/de/category/bienestar`, guachinche-cikk
- **SERP:** komoot ×2, welikecanarias, auf-die-berge.de, TripAdvisor. **Formátum:** túralista. Erős szakoldalak, ezért az eltérő szög (túra + étkezés/wellness utána) számít.

### DE-3 · Puerto de la Cruz: Tipps für Altstadt, Strände, Restaurants 🔗G
- **Fő:** teneriffa puerto de la cruz – 1 900 / KD 3 (fej: „puerto de la cruz” 27 100, navigációs)
- **Másodlagos:** puerto de la cruz altstadt (720), puerto de la cruz sehenswürdigkeiten (390), puerto de la cruz strand (390), lago martianez (320), puerto de la cruz restaurants (320), karneval teneriffa puerto de la cruz (110)
- **Szándék:** informatív
- **Slug:** `puerto-de-la-cruz-tipps`
- **H2:** Altstadt und Hafen · Strände und Lago Martiánez · Essen gehen: kanarisch und am Meer · Massage und Wellness · Ausflüge ab Puerto (La Orotava, Teide) · Puerto im Winter · Angebote in Puerto de la Cruz
- **Linkek:** `puerto-de-la-cruz` zóna, Zen Puerto, Bodega Valle Norte
- **SERP:** GetYourGuide, sunbonoo, HolidayCheck, manawa, puerto-de-la-cruz-entdecken.de. Közepes, a niche-oldalak gyengék.

### DE-4 · Kanarische Küche: was man auf Teneriffa essen muss 🔗A
- **Fő:** papas arrugadas – 5 400 / KD 0 (recept-SERP!) → cikk-fő: teneriffa essen – 260 / KD 0
- **Másodlagos:** mojo sauce (1 300), essen auf teneriffa (260), kanarische küche (90), kanarisches essen (70), guachinche teneriffa (260), teneriffa wein (210), teneriffa weingut (210)
- **Szándék:** informatív
- **Slug:** `kanarische-kueche-teneriffa-essen`
- **H2:** Papas arrugadas mit Mojo (und warum das Salz) · Ziege, Kaninchen, Fisch · Gofio · Käse und Desserts · Wein von Teneriffa · Guachinches · Wo man kanarisch isst · Preise
- **Linkek:** `/de/category/restaurantes`, `/de/category/bebidas`
- **SERP:** „papas arrugadas” = kizárólag **recept** (Chefkoch stb.). A cikk egy rövid recept-dobozzal a long-tailt („teneriffa essen”) célozza. A 5 400-at csak másodlagosan érdemes megcélozni.

### DE-5 · Teneriffa Aktivitäten & Ausflüge: was sich lohnt (mit Preisen) 🔗C
- **Fő:** teneriffa aktivitäten – 880 / KD 0; teneriffa ausflüge – 880 / KD 0
- **Másodlagos:** mögliche aktivitäten in teneriffa (260), teneriffa süd ausflüge (90), ausflüge auf eigene faust (70), whale watching teneriffa (1 000), teide seilbahn (2 900), teneriffa paragliding (210), teneriffa bootstour (140)
- **Szándék:** info → kereskedelmi
- **Slug:** `teneriffa-aktivitaeten-ausfluege`
- **H2:** Teide (Seilbahn, Sterne) · Wale und Delfine · Bootstouren · Motorradtouren · Paragliding · Ausflüge auf eigene Faust vs. geführt · Preise im Überblick · Gutscheine und Angebote
- **SERP:** hellotickets, GetYourGuide, TripAdvisor, topguide24, Viator. OTA-k, közepes nehézség.

### DE-6 · Teneriffa mit Kindern: Ausflüge, Strände, Restaurants
- **Fő:** teneriffa mit kindern – 720 / KD 0
- **Másodlagos:** teneriffa urlaub mit kindern (260), teneriffa familienurlaub (260), teneriffa ausflüge mit kindern (30), wandern mit kindern (20), whale watching mit kindern, loro parque / siam park (csak kontextus)
- **Szándék:** informatív
- **Slug:** `teneriffa-mit-kindern`
- **H2:** Welche Region für Familien · Strände für Kinder · Tiere und Natur (Wale, Loro Parque kurz) · Bootstour mit Glasboden · Eis und Süßes · Familienfreundliche Restaurants · Spar-Tipps
- **Linkek:** `/de/planes-con-ninos-tenerife` (ha lesz DE landing), Gigantes Sea Tours, Helados La Playa

### DE-7 · Schnorcheln, Tauchen und Surfen auf Teneriffa 🔗E
- **Fő:** teneriffa tauchen – 720 / KD 43; teneriffa surfen – 720 / KD 0
- **Másodlagos:** teneriffa schnorcheln (590), teneriffa kitesurfen (170), teneriffa schildkröten (140), delfine schwimmen (50)
- **Szándék:** info + tranzakciós
- **Slug:** `teneriffa-schnorcheln-tauchen-surfen`
- **H2:** Schnorchelspots · Schnuppertauchen und Tauchbasen · Mit Schildkröten schwimmen · Surfen und Kitesurfen (El Médano, Las Américas) · Wassertemperatur nach Monat · Angebote
- **Linkek:** Azul Buceo, el-medano, los-cristianos

### DE-8 · Motorrad mieten auf Teneriffa: Preise, Führerschein, Touren 🔗D
- **Fő:** motorrad mieten teneriffa – 390 / KD 0
- **Másodlagos:** teneriffa roller mieten (320), teneriffa motorradtour (50), motorrad mieten teneriffa preise (30), erfahrungen (30), teneriffa quad tour (50)
- **Szándék:** tranzakciós
- **Slug:** `motorrad-mieten-teneriffa`
- **H2:** Führerschein und Versicherung · Preise · Welches Motorrad · Die schönsten Strecken (Teide, Anaga, Masca) · Geführte Tour oder allein · Jetzt buchen
- **Linkek:** Voge-bérlés + 4 motortúra (valós)

**DE tartalék:** Karneval Teneriffa 2027 (720 / KD 9; Puerto de la Cruz karnevál is), Los Cristianos (6 600 info), teneriffa geheimtipps süden, teneriffa bei regen (170), teneriffa wein/weingut (210 + 210).

**DE – meglévő cikkek fordítása (prioritás szerint):**
1. Téli cikk → **„teneriffa im januar”** 720 / „im dezember” 880 / „im februar” 720 / „im november” 880 / „überwintern”. Hónapos H2-k kellenek. Slug: `teneriffa-im-winter`.
2. Teide-túra → **„teide seilbahn”** 2 900 / KD 22; „teneriffa teide” 8 100 / KD 34. Slug: `teide-seilbahn-besuch`.
3. Delfin/bálna → **„whale watching teneriffa”** 1 000; „wale teneriffa” 590. Slug: `wale-delfine-teneriffa`.
4. Costa Adeje → **„costa adeje teneriffa”** 3 600 / KD 15. Slug: `costa-adeje-tipps`.
5. Guachinche → **„guachinche teneriffa”** 260 (+ guachinche 720). Slug: `guachinche-teneriffa`.
6. Teide motorral → „teneriffa motorradtour” 50, a DE-8-ba linkelve. Slug: `teide-motorrad-tour`.
7. Spa → „teneriffa wellness” 50. Alacsony, csak ha a partnerkínálat indokolja.
8. B2B (temporada baja) → nem kell DE.

---

## 5. Francia (fr) – Franciaország

Mintázat: a francia **mindent egyben** keres („que faire à Tenerife”: 2 400 + 1 900 + 1 900), randonnée, februári iskolai szünet + karnevál, búvárkodás/jet ski. Puerto de la Cruz fej-kifejezés: 12 100.

| # | Téma | Fő kulcsszó (vol / KD) | Szándék |
|---|---|---|---|
| 1 | Que faire à Tenerife (nord & sud) 🔗B | que faire a tenerife (2 400 / 0) | info |
| 2 | Randonnée à Tenerife 🔗I | randonnée tenerife (1 300 / 0) | info |
| 3 | Activités & excursions (prix) 🔗C | activité tenerife (1 000 / 0) | info → komm. |
| 4 | Tenerife en février : carnaval, météo, que faire | tenerife en février (1 300 / 0) + carnaval tenerife (720 / 0) | info (szezon) |
| 5 | Que manger à Tenerife 🔗A | papas arrugadas (1 300 / 0) | info |
| 6 | Plongée, snorkeling, jet ski 🔗E | plongée tenerife (590 / 0) | info + tranz. |
| 7 | Puerto de la Cruz : que faire, où manger 🔗G | puerto de la cruz tenerife (1 000 / 2) | info |
| 8 | Tenerife sud : Los Cristianos, Las Américas 🔗H | que faire tenerife sud (320 / 0) | info |

### FR-1 · Que faire à Tenerife : 20 idées, du Teide aux plages du sud 🔗B
- **Fő:** que faire a tenerife – 2 400 / KD 0
- **Másodlagos:** que faire à tenerife (1 900), tenerife que faire (1 900), visiter tenerife (880), tenerife que visiter (880), visiter tenerife en une semaine (320), que voir a tenerife (320), tenerife nord (590)
- **Szándék:** informatív
- **Slug:** `que-faire-a-tenerife`
- **H2:** Nord ou sud : où loger · Le Teide · Anaga et Masca · Villes : La Laguna, La Orotava, Garachico · Plages et piscines naturelles · Activités en mer · Itinéraire 4 / 7 jours · Bons plans activités
- **SERP:** partir-en-voyage, TripAdvisor (fórum), tenerifeaz.com, foxtrotteurs, whatlusees. **Formátum:** hosszú útmutató/lista. Közepes, sok blog, nincs domináns márka.

### FR-2 · Randonnée à Tenerife : les plus beaux sentiers (Teide, Anaga, Masca) 🔗I
- **Fő:** randonnée tenerife – 1 300 / KD 0
- **Másodlagos:** randonnée teide (210), randonnée masca tenerife (110), randonnée anaga tenerife (70), randonnée tenerife sud (50), randonnée tenerife gratuite (50)
- **Szándék:** informatív
- **Slug:** `randonnee-tenerife-plus-beaux-sentiers`
- **H2:** Quand partir · Teide et permis du sommet · Anaga · Barranco de Masca · Randonnées faciles · Se restaurer après la rando · Randonnées guidées
- **SERP:** randobnbtenerife, randoalpes ×2, Facebook, komoot, terdav. Niche, gyenge, könnyű.

### FR-3 · Activités et excursions à Tenerife : le top et les prix 🔗C
- **Fő:** activité tenerife – 1 000 / KD 0
- **Másodlagos:** tenerife activités (880), excursion tenerife (590), activité tenerife sud (210), tenerife baleine (720), excursion baleine tenerife (110), téléphérique du teide (1 600), quad tenerife (320), parapente tenerife (260)
- **Szándék:** info → kereskedelmi
- **Slug:** `activites-excursions-tenerife`
- **H2:** Teide (téléphérique, coucher de soleil, étoiles) · Baleines et dauphins · Sorties en mer · Quad, buggy, moto · Parapente · Tableau des prix · Bons plans
- **SERP:** evasion-aisne, Barceló Experiences, tripwoow, triptenerife, Instagram, TripAdvisor. Gyenge, kevert, jó esély.

### FR-4 · Tenerife en février : carnaval, météo et quoi faire
- **Fő:** tenerife en février – 1 300 / KD 0
- **Másodlagos:** carnaval tenerife (720), carnaval de santa cruz de tenerife (590), carnaval tenerife 2027 (210), tenerife en décembre (880), tenerife en janvier (480), tenerife en hiver (90)
- **Szándék:** informatív (szezonális; **élesítés: 2027. január eleje**)
- **Slug:** `tenerife-en-fevrier-carnaval`
- **H2:** Météo et température de l'eau en février · Le Carnaval de Santa Cruz 2027 : dates et programme · Que faire pendant les vacances d'hiver · Où dormir pour le carnaval · Restaurants et soirées pendant le carnaval · Bons plans
- **SERP:** linternaute, aventura-excursions, quandpartir, TripAdvisor-fórum, Routard. **Formátum:** fórum és „quand partir” oldalak; a karneválos szög hiányzik, ez gyenge SERP.

### FR-5 · Que manger à Tenerife : spécialités canariennes et où les goûter 🔗A
- **Fő:** papas arrugadas – 1 300 / KD 0
- **Másodlagos:** sauce mojo (480), mojo rojo (320), spécialités tenerife (260), restaurant tenerife (720), plat typique tenerife (70), guachinches tenerife (480), restaurant puerto de la cruz (320)
- **Szándék:** informatív
- **Slug:** `que-manger-a-tenerife-specialites`
- **H2:** Papas arrugadas et mojo · Viandes et poissons · Fromages, gofio, desserts · Vins de Tenerife · Guachinches · Où manger : nord vs sud · Bons plans restaurants
- **Linkek:** `/fr/category/restaurantes`, guachinche-cikk FR

### FR-6 · Plongée, snorkeling et jet ski à Tenerife 🔗E
- **Fő:** plongée tenerife – 590 / KD 0
- **Másodlagos:** surf tenerife (590), tenerife jet ski (480), snorkeling tenerife (260), jet ski tenerife sud (90), nager avec les tortues
- **Slug:** `plongee-snorkeling-jet-ski-tenerife`
- **H2:** Baptême de plongée · Meilleurs spots de snorkeling · Tortues · Jet ski · Surf à Las Américas et El Médano · Prix
- **SERP:** asterdive, blogspot, sunbonoo, tenerifejoy, cursosdebuceo, scubaspotadvisor. Szolgáltatók és gyenge blogok, könnyű.

### FR-7 · Puerto de la Cruz : que faire et où manger 🔗G
- **Fő:** puerto de la cruz tenerife – 1 000 / KD 2 (fej: puerto de la cruz 12 100)
- **Másodlagos:** puerto de la cruz espagne (720), restaurant puerto de la cruz (320, KD 17), jardin botanique puerto de la cruz (260), location scooter puerto de la cruz (30)
- **Slug:** `puerto-de-la-cruz-que-faire`
- **H2:** Vieille ville · Lago Martiánez et plages · Jardin botanique · Où manger · Excursions depuis Puerto · Bons plans

### FR-8 · Tenerife sud : que faire à Los Cristianos, Las Américas et Costa Adeje 🔗H
- **Fő:** que faire tenerife sud – 320 / KD 0 (fej: tenerife sud 4 400, los cristianos 4 400, costa adeje 5 400, playa de las americas 1 900)
- **Másodlagos:** activité tenerife sud (210), restaurant tenerife sud (170), jet ski tenerife sud (90), randonnée tenerife sud (50)
- **Slug:** `que-faire-tenerife-sud`
- **H2:** Los Cristianos · Playa de las Américas · Costa Adeje · Los Gigantes · Restaurants du sud · Sorties le soir · Bons plans

**FR tartalék:** parapente tenerife (260), quad/buggy (320/260), location moto tenerife (210) → 🔗D FR-változat, tenerife en famille (140).

**FR – meglévő cikkek fordítása:**
1. Teide-túra → **„téléphérique du teide”** 1 600 / KD 12; „parc national du teide” 1 900. Slug: `teide-telepherique-visite`.
2. Delfin/bálna → **„tenerife baleine”** 720; „dauphins tenerife” 260. Slug: `baleines-dauphins-tenerife`.
3. Téli cikk → **„tenerife en décembre”** 880 + „tenerife en janvier” 480 (a február az FR-4). Slug: `tenerife-en-hiver`.
4. Costa Adeje → **„costa adeje”** 5 400 / KD 7. Slug: `que-faire-costa-adeje`.
5. Guachinche → „guachinches tenerife” 480. Slug: `guachinches-tenerife`.
6. Teide motorral → „location moto tenerife” 210. Slug: `teide-a-moto`.
7. Spa → „spa tenerife” 260, „massage tenerife” 210. Alacsony prioritás.

---

## 6. Olasz (it) – Olaszország

Mintázat: az olasz **délen** él/nyaral (Los Cristianos 6 600, Las Américas 3 600; erős olasz közösség), szilveszterre és decemberre utazik, discót/movidát keres, és meglepően sokan keresik a guachinchéket (880 + 720).

| # | Téma | Fő kulcsszó (vol / KD) | Szándék |
|---|---|---|---|
| 1 | Cosa vedere a Tenerife (itinerario) 🔗B | cosa vedere a tenerife (2 400 / 0) | info |
| 2 | Capodanno e Natale a Tenerife | capodanno tenerife (590 / 0) + tenerife a dicembre (1 300 / 0) | info (szezon) |
| 3 | Discoteche e vita notturna 🔗F | discoteche tenerife (720 / 0) | info/nav |
| 4 | Cosa mangiare: piatti tipici e ristoranti 🔗A | papas arrugadas (1 600 / 0) + ristoranti tenerife (390 / 0) | info → komm. |
| 5 | Escursioni a Tenerife (prezzi) 🔗C | escursioni tenerife (880 / 0) | komm. |
| 6 | Los Cristianos e Playa de las Américas 🔗H | los cristianos (6 600 / 0) | info |
| 7 | Carnevale di Tenerife 2027 | carnevale tenerife (880 / 0) | info (szezon) |
| 8 | Noleggio moto e scooter 🔗D | noleggio moto tenerife (390 / 0) | tranzakciós |

### IT-1 · Cosa vedere a Tenerife: itinerario di 7 giorni tra Teide, Anaga e il sud 🔗B
- **Fő:** cosa vedere a tenerife – 2 400 / KD 0
- **Másodlagos:** cosa fare a tenerife (2 400), tenerife cosa vedere (2 400), cosa fare tenerife (720), tenerife cosa vedere in 7 giorni (320), cosa vedere a santa cruz de tenerife (390), tenerife sud (4 400), tenerife nord o sud
- **Szándék:** informatív
- **Slug:** `cosa-vedere-a-tenerife-itinerario`
- **H2:** Nord o sud? · Giorno 1–2: Teide · Giorno 3: Anaga e La Laguna · Giorno 4: La Orotava, Puerto de la Cruz · Giorno 5: Garachico e Masca · Giorno 6–7: sud, mare, cetacei · Dove mangiare lungo il percorso · Offerte su esperienze
- **SERP:** woyage.it, marieclaire.it, menevojoanna.it, Viator, luoghidavedere, webtenerife.it, TripAdvisor. **Formátum:** itiner + lista. Közepes (blogok), elérhető.

### IT-2 · Capodanno e Natale a Tenerife: cosa fare, dove festeggiare, che tempo fa
- **Fő:** capodanno tenerife – 590 / KD 0
- **Másodlagos:** tenerife a dicembre (1 300), tenerife a gennaio (1 000), tenerife a dicembre si può fare il bagno (210), natale a tenerife (170), cosa fare a tenerife a dicembre (140), capodanno tenerife offerte (30)
- **Szándék:** informatív (szezonális; **azonnal** élesíthető, a következő évre rangsorol)
- **Slug:** `capodanno-natale-tenerife`
- **H2:** Che tempo fa a dicembre (e si fa il bagno?) · Capodanno: piazze, feste e locali · Cenone: ristoranti e offerte · Natale alle Canarie: tradizioni · Cosa fare a gennaio · Offerte cena e serate
- **SERP:** turismoeviaggi, weekendesk (hotelcsomagok), TripAdvisor-fórum, Facebook, tourismitalia. Csupa „Canarie” általánosság, Tenerife-specifikus cikk nincs, ez gyenge SERP.

### IT-3 · Discoteche e vita notturna a Tenerife: dove uscire la sera 🔗F
- **Fő:** discoteche tenerife – 720 / KD 0
- **Másodlagos:** tenerife discoteche (390), vita notturna tenerife (320), tenerife movida (170), playa de las americas movida (140), discoteche tenerife sud (140), costa adeje vita notturna (70)
- **Slug:** `discoteche-vita-notturna-tenerife`
- **H2:** Playa de las Américas e Las Verónicas · Costa Adeje · Los Cristianos · Santa Cruz e La Laguna (movida locale) · Beach club e rooftop · Consigli e sicurezza · Offerte su drink e serate
- **Linkek:** `/it/category/fiesta`, `/it/category/bebidas`, playa-de-las-americas
- **SERP:** volagratis, TripAdvisor, xceed, Palladium, webtenerife, nestshostels, spontinitours, Expedia. Gyenge szerkesztői tartalom.

### IT-4 · Cosa mangiare a Tenerife: piatti tipici e ristoranti consigliati 🔗A
- **Fő:** papas arrugadas – 1 600 / KD 0; ristoranti tenerife – 390 / KD 0
- **Másodlagos:** salsa mojo (320), piatti tipici tenerife (260), ristoranti tenerife sud (260), cosa mangiare a tenerife (170), guachinches tenerife (880), guachinches tenerife sud (140), vino tenerife (50)
- **Slug:** `cosa-mangiare-a-tenerife-piatti-tipici`
- **H2:** Papas arrugadas e mojo · Carne e pesce · Formaggi e dolci · Vini · Guachinches · Ristoranti nel sud · Ristoranti nel nord · Offerte ristoranti
- **SERP:** elrincondepancho, wonderfultenerife, escursionitenerife, itinerarieluoghi, tenerifepass. Gyenge, könnyű.

### IT-5 · Escursioni a Tenerife: le migliori e quanto costano 🔗C
- **Fő:** escursioni tenerife – 880 / KD 0
- **Másodlagos:** escursioni a tenerife (880), escursione teide (210), escursioni tenerife sud (140), tenerife attività (210), balene tenerife (170), escursioni balene (90), parapendio tenerife (210), quad tenerife (170)
- **Slug:** `escursioni-tenerife-prezzi`
- **SERP:** TUI Musement, atlanticoexcursiones, TripAdvisor, lesdeuxpiedsdehors, aviontourism, outdooractive. OTA + blogok.

### IT-6 · Los Cristianos e Playa de las Américas: cosa fare, dove mangiare 🔗H
- **Fő:** los cristianos – 6 600 / KD 0 (info/navig. fej-kifejezés); cikk-fő: los cristianos tenerife – 1 000 / KD 0
- **Másodlagos:** playa de las americas (3 600), playa de los cristianos (1 300), tenerife playa de las americas (880), ristoranti tenerife sud (260), noleggio scooter los cristianos (20)
- **Slug:** `los-cristianos-playa-de-las-americas-cosa-fare`
- **H2:** Los Cristianos: spiagge, porto, passeggiata · Playa de las Américas: mare e sera · Dove mangiare (anche italiano) · Escursioni in barca · Vivere a Los Cristianos (comunità italiana) · Offerte nel sud
- **Linkek:** los-cristianos, playa-de-las-americas zónák

### IT-7 · Carnevale di Tenerife 2027: date, programma e consigli
- **Fő:** carnevale tenerife – 880 / KD 0
- **Másodlagos:** carnevale tenerife 2027 (260), carnevale di santa cruz de tenerife (170), carnevale santa cruz de tenerife (90)
- **Slug:** `carnevale-tenerife-2027`
- **Élesítés:** 2027. január eleje.

### IT-8 · Noleggio moto e scooter a Tenerife: prezzi, patente, percorsi 🔗D
- **Fő:** noleggio moto tenerife – 390 / KD 0
- **Másodlagos:** noleggio scooter tenerife (260), noleggio scooter los cristianos (20), noleggio scooter playa de las americas (10), tour in moto tenerife
- **Slug:** `noleggio-moto-scooter-tenerife`
- **Linkek:** Voge-bérlés + motortúrák (valós)

**IT tartalék:** surf tenerife (480), offerte tenerife (720, de ez utazási csomag), spa tenerife (110).

**IT – meglévő cikkek fordítása:**
1. Guachinche → **„guachinches tenerife”** 880 + „guachinche” 720. Szokatlanul erős, első helyen. Slug: `guachinches-tenerife-cosa-sono`.
2. Téli cikk → **„tenerife a gennaio”** 1 000 / „a febbraio” 720 (a december az IT-2-ben). Slug: `tenerife-in-inverno`.
3. Teide-túra → **„funivia del teide”** 1 000, „parco nazionale del teide” 1 900. Slug: `teide-funivia-come-visitarlo`.
4. Costa Adeje → **„costa adeje”** 5 400. Slug: `costa-adeje-cosa-fare`.
5. Delfin/bálna → „balene tenerife” 170. Slug: `balene-delfini-tenerife`.
6. Teide motorral → az IT-8-ba linkelve. Slug: `teide-in-moto`.
7. Spa → „spa tenerife” 110. Alacsony.

---

## 7. Orosz (ru) – orosz anyanyelvűek (ES/KZ/DE/IL/UA)

Mintázat: kicsi volumen, informatív szándék. „Что посмотреть / достопримечательности”, Тейде, Лоро/Сиам парк (csak kontextus), télen utazás, orosz nyelvű kirándulás. A Spanyolországban élő közösség („жизнь на тенерифе”, „русские на тенерифе” – mind <20) a legjobb konverziós célcsoport.

| # | Téma | Fő kulcsszó (vol* / KD) | Szándék |
|---|---|---|---|
| 1 | Что посмотреть на Тенерифе 🔗B | что посмотреть на тенерифе (350; ES 210 / KD 42) | info |
| 2 | Экскурсии на Тенерифе на русском 🔗C | экскурсии на тенерифе (80 / 47) | komm. |
| 3 | Канарская кухня: что попробовать 🔗A | канарская кухня (50) + что попробовать на тенерифе (50) | info |
| 4 | Анага и ущелье Маска 🔗I | ущелье маска (180) | info |
| 5 | Юг: Коста-Адехе, Лос-Кристианос, Лас-Америкас 🔗H | коста адехе что посмотреть (60) | info |
| 6 | Север: Пуэрто-де-ла-Крус, Ла-Оротава, Гарачико 🔗G | санта крус де тенерифе что посмотреть (70) + пуэрто… (60) | info |
| 7 | Море: прогулки, яхты, дайвинг, серфинг 🔗E | тенерифе серфинг (60) + дайвинг (50+50) | info + tranz. |
| 8 | Аренда мотоцикла и скутера 🔗D | аренда мотоцикла тенерифе (40) | tranzakciós |

\* öt ország összege; a „10” = küszöb (<10–20).

### RU-1 · Что посмотреть на Тенерифе: 15 мест на севере и юге 🔗B
- **Fő:** что посмотреть на тенерифе – 350 (ES 210) / KD 42 (KZ-Labs)
- **Másodlagos:** тенерифе что посмотреть (320), тенерифе достопримечательности (170), достопримечательности тенерифе (170), что делать на тенерифе (50), тенерифе юг (60), тенерифе на машине (50)
- **Slug (translit):** `chto-posmotret-na-tenerife`
- **H2:** Север или юг · Тейде · Анага и Ла-Лагуна · Ла-Оротава и Пуэрто-де-ла-Крус · Гарачико и Маска · Лос-Гигантес · Маршрут на 3/7 дней · Скидки на впечатления
- **SERP (ES/ru):** clubcanary.com, tourweek.ru, chance4traveller, travelata.ru, TripAdvisor.ru, islatenerife.ru. Orosz utazási blogok, közepes nehézség.

### RU-2 · Экскурсии на Тенерифе на русском: какие выбрать и сколько стоят 🔗C
- **Fő:** экскурсии на тенерифе – 80 / KD 47
- **Másodlagos:** тенерифе экскурсии (70), экскурсии тенерифе цены (50), тенерифе гид (40), тенерифе экскурсии на русском (30), канатная дорога тейде (90), киты тенерифе (50)
- **Slug:** `ekskursii-na-tenerife-na-russkom`
- **SERP:** TripAdvisor.ru, GetYourGuide, atlasdetenerife.es, Viator, nikaviajes.es (helyi orosz iroda). OTA + helyi irodák.

### RU-3 · Канарская кухня: что попробовать на Тенерифе и где 🔗A
- **Fő:** канарская кухня – 50; что попробовать на тенерифе – 50
- **Másodlagos:** соус мохо (60), рестораны тенерифе (60), тенерифе рестораны (50), лучшие рестораны тенерифе (30), где поесть на тенерифе (30), вино тенерифе (50), канарское вино (50)
- **Slug:** `kanarskaya-kukhnya-chto-poprobovat`
- **SERP:** **nincs orosz nyelvű találat** (német, angol, spanyol oldalak), ez üres rés.

### RU-4 · Анага и ущелье Маска: маршруты и как добраться 🔗I
- **Fő:** ущелье маска – 180 (ES 110)
- **Másodlagos:** анага (550; túlbecsült helynév), маска тенерифе (110), анага тенерифе (40), тенерифе походы
- **Slug:** `anaga-i-ushchele-maska`
- **Linkek:** Anaga-motortúra, anaga/garachico zónák

### RU-5 · Юг Тенерифе: Коста-Адехе, Лос-Кристианос и Лас-Америкас 🔗H
- **Fő:** коста адехе что посмотреть – 60
- **Másodlagos:** лос кристианос что посмотреть (50), плайя де лас америкас что посмотреть (50), рестораны коста адехе (20), ночная жизнь тенерифе (40), клубы тенерифе (40)
- **Slug:** `yug-tenerife-kosta-adekhe-los-kristianos`
- **H2:** Коста-Адехе · Лос-Кристианос · Лас-Америкас и ночная жизнь · Где поесть · Морские прогулки · Скидки на юге

### RU-6 · Север Тенерифе: Пуэрто-де-ла-Крус, Ла-Оротава, Гарачико, Санта-Крус 🔗G
- **Fő:** санта крус де тенерифе что посмотреть – 70; пуэрто де ла крус что посмотреть – 60
- **Másodlagos:** гарачико что посмотреть (60), ла оротава что посмотреть (50), ла лагуна что посмотреть (40), пуэрто де ла крус рестораны (50)
- **Slug:** `sever-tenerife-puerto-de-la-krus-orotava-garachiko`

### RU-7 · Море на Тенерифе: морские прогулки, яхты, дайвинг и серфинг 🔗E
- **Fő:** тенерифе серфинг – 60; дайвинг тенерифе – 50 (+ тенерифе дайвинг 50)
- **Másodlagos:** тенерифе снорклинг (40), аренда яхты тенерифе (40), морская прогулка тенерифе (30), киты тенерифе (50), параглайдинг тенерифе (30)
- **Slug:** `more-na-tenerife-progulki-yakhty-dayving`

### RU-8 · Аренда мотоцикла и скутера на Тенерифе 🔗D
- **Fő:** аренда мотоцикла тенерифе – 40
- **Másodlagos:** аренда скутера тенерифе (40), мототур тейде
- **Slug:** `arenda-mototsikla-tenerife`
- **SERP:** bikesbooking, canary-moto-rent, tenerife-moto-rent, Instagram, motoroads. Orosz útmutató nincs, könnyű.
- **Megjegyzés:** az Océano Spa demo partnernél orosz nyelvű kiszolgálás is van. Orosz nyelvű partnereknél ezt a cikkekben ki kell emelni.

**RU tartalék:** Новый год на Тенерифе (50 + 30; SERP: blogok/LiveJournal, gyenge), ночная жизнь (40 + 40), жизнь на Тенерифе / русские на Тенерифе (50 + 50, a helyi lakosoknak: „скидки для резидентов”).

**RU – meglévő cikkek fordítása:**
1. Téli cikk → **„тенерифе в январе”** 80 / „в декабре” 70 / „зимой” 70 + „новый год на тенерифе” 50. Slug: `tenerife-zimoy`.
2. Teide-túra → **„канатная дорога тейде”** 90 (ES 50) / „вулкан тейде” 1 350 (helynév-túlbecslés gyanús). Slug: `vulkan-teyde-kanatnaya-doroga`.
3. Delfin/bálna → „киты тенерифе” 50. Slug: `kity-i-delfiny-tenerife`.
4. Costa Adeje → az RU-5 lefedi, külön fordítás nem kell.
5. Teide motorral → az RU-8-ba olvasztva.
6. Guachinche, spa, B2B → orosz igény ~0, kihagyni.

---

## 8. Nyelvek közötti témakép (hreflang-csoportok)

Egy csoport = ugyanaz a szándék. Ezek nem szó szerinti fordítások: a H2-k piaconként eltérnek. Ahol a téma több nyelven él, a cikkek `alternates.languages`-szel összeköthetők.

| Csoport | es | en | de | fr | it | ru |
|---|---|---|---|---|---|---|
| **A** Kanári konyha / mit együnk | ES-3 comida-tipica | EN-6 food-guide | DE-4 kanarische-kueche | FR-5 que-manger | IT-4 cosa-mangiare | RU-3 kanarskaya-kukhnya |
| **B** Mit nézzünk meg (sziget) | (landing: que-hacer-en-tenerife) | (landing) | DE-1 sehenswuerdigkeiten | FR-1 que-faire | IT-1 cosa-vedere | RU-1 chto-posmotret |
| **C** Kirándulások/aktivitások + árak | – | EN-3 excursions | DE-5 aktivitaeten | FR-3 activites | IT-5 escursioni | RU-2 ekskursii |
| **D** Motorbérlés (valós ajánlat) | ES-7 alquilar-moto | (EN-7 része) | DE-8 motorrad-mieten | (tartalék) | IT-8 noleggio-moto | RU-8 arenda-mototsikla |
| **E** Vízi/adrenalin sportok | ES-8 | EN-7 | DE-7 | FR-6 | – | RU-7 |
| **F** Éjszakai élet (Las Américas) | (tartalék: veronicas) | EN-2 veronicas | – | – | IT-3 discoteche | (tartalék) |
| **G** Észak: Puerto de la Cruz / Orotava | ES-5 ruta-norte | EN-8 puerto | DE-3 puerto-tipps | FR-7 puerto | – | RU-6 sever |
| **H** Dél: Los Cristianos / Las Américas | – | EN-5 los-cristianos | – | FR-8 tenerife-sud | IT-6 los-cristianos | RU-5 yug |
| **I** Túrázás (Anaga, Masca, Teide) | – | (tartalék: hiking) | DE-2 wandern | FR-2 randonnee | – | RU-4 anaga-maska |
| Karnevál 2027 | (tartalék) | – | (tartalék) | FR-4 (februári szögből) | IT-7 | – |
| Csak egy piac | ES-1 guachinches-zonas, ES-2 La Laguna, ES-4 Santa Cruz, ES-6 brunch | EN-1 Costa Adeje restaurants, EN-4 beach clubs | DE-6 mit Kindern | – | IT-2 Capodanno | – |

**Meglévő 8 cikk × nyelv (javasolt fordítás, fő kulcsszó):**

| Meglévő cikk | de | fr | it | ru |
|---|---|---|---|---|
| Excursión al Teide | teide seilbahn (2 900) | téléphérique du teide (1 600) | funivia del teide (1 000) | канатная дорога тейде (90) |
| Ver delfines y ballenas | whale watching teneriffa (1 000) | tenerife baleine (720) | balene tenerife (170) | киты тенерифе (50) |
| Invierno | teneriffa im januar/dezember (720/880) | tenerife en décembre (880) | tenerife a gennaio (1 000) | тенерифе в январе (80) |
| Qué hacer en Costa Adeje | costa adeje teneriffa (3 600) | costa adeje (5 400) | costa adeje (5 400) | → RU-5 |
| Guachinches | guachinche teneriffa (260) | guachinches tenerife (480) | **guachinches tenerife (880)** | – |
| Teide en moto | → DE-8 | location moto tenerife (210) | → IT-8 | → RU-8 |
| Spa sur de Tenerife | teneriffa wellness (50) – alacsony | spa tenerife (260) | spa tenerife (110) – alacsony | – |
| Temporada baja (B2B) | – | – | – | – |

## 9. Sorrend (javaslat)

1. **Azonnal (december):** IT-2 Capodanno, EN-2 Veronicas, EN-1 Costa Adeje restaurants, ES-6 brunch (karácsonyi ajándék), ES-1 guachinches.
2. **Január eleje:** FR-4 Tenerife en février + karnevál, IT-7 Carnevale, (ES/DE karnevál a tartalékból), téli cikk DE/FR/IT fordítás.
3. **1. negyedév:** ES-2, ES-4, ES-3, ES-7, EN-3, EN-4, DE-1, DE-2, FR-1, IT-1.
4. **Utána:** a többi téma; az orosz cikkek utoljára, vagy akkor, ha orosz nyelvű partner van.

Feltétel minden étterem-, bár- és szórakozásitémához: a cikk csak akkor éri meg, ha legalább 3 valós partnerajánlat beágyazható (`offer-grid`). Addig a motortúra/-bérlés (valós) és az informatív témák az elsők.
