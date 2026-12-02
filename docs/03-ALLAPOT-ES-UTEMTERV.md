# Állapot és ütemterv

## Mi van kész (1. fázis: kattintható, élesre tervezett frontend demóadatokkal)

**Publikus oldal (spanyol):** főoldal, bolt szűrőkkel, kategória-, zóna-, zóna×kategória oldalak, termékoldal, üzleti oldal, partnerlista, „cómo funciona”, SEO- és ajándék-landingek, B2B-oldalak, blog, jogi oldalak, 404. A régi WordPress-URL-ek megmaradnak vagy 301-gyel átirányítódnak.

**Vásárlás:** kosár (localStorage), pénztár (ajándék opció, ÁSZF-pipa, marketing-hozzájárulás), szimulált Stripe-fizetés, visszaigazolás QR-kódos bónnal. A bónok megjelennek a „Mis bonos” alatt.

**Szerepkörök és felületek:**

| Szerepkör | Felület | Mit tud |
|---|---|---|
| `admin` | `/admin` | KPI-k, forgalom forrás szerint (SEO/Ads/Meta), jelentkezések jóváhagyása, partnerek és jutalék, ajánlat-moderálás, rendelések és visszatérítés, bónok keresése, kifizetések, felhasználók és szerepkörök, SEO-mátrix, blog, beállítások |
| `editor` | `/admin` (szűkített) | ajánlat-moderálás, SEO-landingek, blog. Pénzügyet és vevőadatot nem lát |
| `colaborador` | `/panel` | áttekintés, QR-beváltás, ajánlatok (szüneteltetés, szerkesztő élő előnézettel és Google-előnézettel), eladások CSV-exporttal, kifizetések, üzleti adatok, csapat |
| `empleado` | `/panel/canjear` | **csak** bónbeváltás (kamerás QR vagy kód) |
| `cliente` | `/mi-cuenta` | bónok QR-rel, rendelések, profil, megtakarítás |

**Demó belépés:** `/acceder` oldalon egy kattintással szerepkörönként, vagy e-maillel + `demo` jelszóval.

**Tesztek:** 18 Playwright e2e lépés (vásárlás, belépés, jogosultságok, beváltás, noindex, JSON-LD, canonical, sitemap, 404, 301).

## Mi demó még (őszintén)

- Az adatok a `src/lib/data/*.ts` fájlokban vannak. A panelek gombjai csak helyileg változtatnak („Modo demo” üzenet).
- A **DEMO** címkés ajánlatok és partnerek kitaláltak, hogy minden kategória élő legyen. Élesítés előtt törölni kell őket (`demo: true`).
- A fizetés szimulált, e-mail nem megy ki.
- A Vercel-előnézet `noindex` és robots-tiltásos. Élesítéskor a `SITE_INDEXABLE=1` env kapcsolja ki.

## 2. fázis: valódi backend (becslés 2–3 hét)

1. **Supabase**: séma a `supabase/schema.sql`-ben (profilok szerepkörrel, partnerek, ajánlatok, rendelések, bónok, kifizetések, jelentkezések, RLS). Belépés: **e-mailes belépőlink** (Supabase `signInWithOtp` + `/auth/confirm` token_hash route, ugyanúgy, mint a Zsuzsi-platformon), Google később. A `requireRole` változatlan marad.
2. **Stripe Checkout + webhook** → rendelés + bón létrehozása. A partnereknek **Stripe Connect** (Express) a havi kifizetéshez és a KYC-hoz.
3. **Resend** e-mailek: bón QR-rel (PDF), ajándékbón, lejárati emlékeztető, partnernek „új eladás”, admin „új jelentkezés”.
4. Képfeltöltés (Supabase Storage) az ajánlatszerkesztőbe.
5. **Migráció WordPressből**: termékek, partnerek, vevők, rendelések, kiadott bónok (a WP-admin hozzáférés után). Rank Math átirányítások átvétele.
6. GA4 + Google Ads + Meta Pixel/CAPI konverziók, Consent Mode v2-es cookie-sáv.

## 3. fázis: növekedés

- EN/DE nyelvi változat hreflanggal.
- Ajándékkártya szabad összeggel, belső kredit (visszatérítéshez).
- Értékelések beváltás után, partneri válaszokkal.
- Kiemelt ajánlatok (fizetős), kuponkódok, hírlevél.
- PWA a partneri beváltóhoz (telepíthető ikon).

## Nyitott kérdések az ügyfélnek

- Végleges jutalék (a demóban 0% indulási promó, utána 10–15%)? Meddig tart a 0%-os promó?
- Kifizetés: havonta vagy hetente? Stripe Connect vagy kézi SEPA?
- Van-e már cégadat (CIF, cím) az impresszumhoz? A mostani aviso legal csak „Santa Cruz de Tenerife (38612)”-t ír.
- Kell-e foglalási naptár, vagy marad a „foglalj a partnernél a rendelésszámmal” modell?
- Melyik nyelv a második: angol vagy német?
