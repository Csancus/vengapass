# Konkurencia és SEO-terv

Kutatás: 2026-12-02. Groupon.es, GetYourGuide és TheFork automatikusan nem tölthető le (403), náluk az URL-mintákat indexelt találatokból vettük.

**Fő megállapítás:** nincs tenerifei helyi bónusz-piactér, amely éttermet, bárt, spát és élményt egy helyen kínálna. A rés nyitott.

## Ki hogyan épül fel

| Oldal | URL-minta | SEO-landingek | Partnermodell |
|---|---|---|---|
| Groupon ES | `/ofertas/santa-cruz-de-tenerife`, `/ofertas/la-laguna/spa`, `/deals/{slug}`, `/biz/adeje/rock-spa` | város, város×kategória, **külön üzleti oldal** | ingyenes regisztráció, nem nyilvános jutalék, **hetente fizet a beváltott bónokért** |
| Atrápalo | `/actividades/tenerife/santa-cruz-de-tenerife/gastronomia/d280/` | sziget→település→kategória, alkalom-oldalak („cumpleaños en X”) | Tenerifén gyenge |
| Civitatis | `/es/los-cristianos/`, `/es/{zona}/{slug}/`, `/es/ /en/ /mx/` | desztináció-hub, településoldal | sikerdíjas, havi elszámolás; dokumentumokat jóváhagyás után kér |
| GetYourGuide | `/tenerife-l350/rainy-day-activities-tc269/`, `/explorer/…/romantic-things-to-do…` | hely×téma („esős nap”, „éjszaka”, „romantikus”) + szerkesztői cikkek | 20–30% jutalék |
| TheFork | `/restaurantes/adeje-c5241/promociones`, tag-oldalak | „a 10 legjobb étterem X-ben 2026”, város×akciók | vendégenkénti jutalék + előfizetés |
| Wonderbox / Smartbox | régió- és alkalom-dobozok | ajándék-alkalmak | 3+ év érvényesség |
| Fever | `/es/tenerife/tarjetas-regalo` | városi ajándékkártya 10 €-tól | – |

A helyi lakosoknál a Canarias „Bonos Consumo” program már megtanította a „veszel online → QR → beváltod a boltban” mintát. Érdemes ugyanezt a szóhasználatot követni („establecimientos adheridos”).

## Mit vettünk át az új oldalba

| Ötlet | Honnan | Hol van |
|---|---|---|
| Zóna-oldalak, a legnagyobb kedvezmény a title-ben („hasta -40%”) | TheFork | `/tenerife/{zona}` |
| Zóna×kategória oldalak, **noindex 3 ajánlat alatt** | Groupon, Atrápalo | `/tenerife/{zona}/{categoria}` |
| Külön üzleti oldal LocalBusiness sémával | Groupon `/biz/` | `/vendors/{slug}` |
| Hangulat-oldalak (párban, gyerekkel, esőben, éjjel) | GetYourGuide | `/[landing]` |
| Ajándék-oldalak + ajándékkártya | Fever, Wonderbox | `/regalos-tenerife`, `/tarjeta-regalo-tenerife` |
| „Csak akkor fizetsz, ha eladsz”, 3 lépés, rövid űrlap, dokumentum jóváhagyás után | Civitatis, Groupon | `/para-negocios`, `/registro-de-vendedor` |
| Mobilos QR-beváltó + „már beváltva” figyelmeztetés | Groupon Merchant | `/panel/canjear` |
| Lakossági ajánlatok oldal (szezonon kívüli kereslet) | Bonos Consumo | `/ofertas-residentes-canarias` |

## Elkészült SEO-oldalak (spanyol)

- **Kategória (6):** `/categoria-producto/{restaurantes|bebidas|dulces|experiencias|bienestar|fiesta}`, a régi WP-URL-eken.
- **Zóna (12):** Costa Adeje, Los Cristianos, Playa de las Américas, Los Gigantes, El Médano, Teide, Puerto de la Cruz, La Orotava, Garachico, Santa Cruz, La Laguna, Anaga.
- **Zóna × kategória (72):** automatikusan generálva, indexelhető ≥ 3 ajánlattól (`MIN_OFFERS_INDEX`). A sitemap csak az indexelhetőket listázza.
- **Szándék (9):** ofertas-tenerife, que-hacer-en-tenerife, planes-en-pareja-tenerife, planes-con-ninos-tenerife, que-hacer-en-tenerife-cuando-llueve, que-hacer-en-tenerife-de-noche, donde-comer-en-tenerife, spa-tenerife, ofertas-residentes-canarias.
- **Ajándék (3):** regalos-tenerife, tarjeta-regalo-tenerife, regalo-navidad-tenerife.
- **B2B (4 + főoldal):** `/para-negocios`, captar-turistas-para-tu-negocio-tenerife, marketing-restaurantes-tenerife, promocionar-actividades-turisticas-tenerife, alternativa-groupon-tenerife.
- **Blog (4):** Teide motorral, guachinche, delfinles, szezonon kívüli ügyfélszerzés (B2B).
- **Hirdetési landingek (`/lp/…`, noindex, menü nélkül):** ofertas-tenerife (ES), tenerife-deals (EN, Meta), spa-pareja-tenerife, negocios-tenerife (B2B űrlappal).

Strukturált adat: WebSite+SearchAction, Product+Offer+AggregateRating, BreadcrumbList, ItemList, FAQPage, LocalBusiness/Restaurant, BlogPosting.

## Következő SEO-lépések (2. fázis)

- EN (`/en/`) és DE (`/de/`) változat lefordított slugokkal és hreflanggal. Angol és német turistáknál a konkurencia gyenge.
- A még hiányzó szándék-oldalak: `brunch-tenerife`, `cenas-romanticas-tenerife`, `cumpleanos-tenerife`, `mejores-restaurantes-tenerife-2027`, `regalo-san-valentin-tenerife`, `regalo-dia-de-la-madre-tenerife`.
- B2B: `/para-negocios/precios`, `/para-negocios/casos-de-exito` (az első partnerek eredményeivel).
- Értékelések a bónbeváltás után (e-mail) → AggregateRating valós adatból.
