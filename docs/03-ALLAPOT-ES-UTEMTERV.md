# Állapot és ütemterv

## HOL TARTUNK (2026-12-03) – innen folytasd

**Kód:** minden funkció-audit hiány kész és élesben a previewn (master `7ca031b`, https://vengapass.vercel.app). Audit: 86 megvan / 5 részben / 1 hiányzik – a hiányzó a Google-belépés (tervezett), a részben kész tételek a Stripe/Supabase éles kulcsaira várnak, plusz „agotada” (elfogyott) ajánlat-állapot és vevői visszatérítés-kérés.

**Artifactok:** állapotoldal (nyilvános, HU/EN/ES) https://claude.ai/artifact/8m4AvrXMr6wPbybEyVtnsZ – forrás `docs/artifact/index.html`; funkció-audit https://claude.ai/artifact/H5AUEiGzEtSxVLzDr9ZMtJ. Minden kör után frissítendő. Az audit-oldal generátora: `python docs/audit/gen_audit.py <kimenet.html>` (állapotok a fájlban, összevetés a `cmp_all.json`-ban), publikálás a meglévő artifactra.

**Régi WP:** csak olvasható, a domain-átállásig semmit nem módosítunk. Adminnal feltérképezve (`docs/01-FELTERKEPEZES.md`, „Régi WP automatizmusok”). A tesztpartner (`vp-partner-…@euploading.com`) a vengapass.com-on jóvá van hagyva, de a WP-jelszava nem ismert – partnerszemes ellenőrzéshez jelszó-visszaállítás kell (opcionális, a funkciók adminból ismertek).

**Élesítéshez kell (ügyféltől / beállítás):**

| Mi | Env / teendő |
|---|---|
| Supabase | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` + `supabase/schema.sql` lefuttatása |
| Stripe | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, webhook → `/api/stripe/webhook`, `NEXT_PUBLIC_STRIPE_LIVE=1` |
| Resend | `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `EMAIL_UNSUB_SECRET` + domain DNS (SPF, DKIM, DMARC) |
| Titkok | `CRON_SECRET`, `DOWNLOAD_SECRET` |
| Számla | `INVOICE_SELLER_NAME`, `INVOICE_SELLER_TAX_ID`, `INVOICE_SELLER_ADDRESS`, `INVOICE_IGIC_RATE` |
| Egyéb | cégadatok a jogi oldalakhoz, WhatsApp-szám, `SITE_INDEXABLE=1` élesítéskor, DataForSEO-hozzáférés (SEO-kutatáshoz) |
| Migráció | friss WP-export → `scripts/migrate-wp` (`--dry-run` előbb), leírás `docs/MIGRACIO.md`; Rank Math átirányítások kézzel |

**Ügyfélnek jelzett döntések:** a régi WC Vendors 85/15 megosztással fut, a szerződés 30 % jutalékot ír – az új rendszer partnerenként állítható jutalékot használ (alap 30 %). A WP-ben gyanús „Charming Quirk” plugin van – nem nyúltunk hozzá, az ügyfélnek jelezve.

**Következő lépések:** kulcsok beállítása → Supabase-séma → migráció dry-run, majd éles import → Stripe élesítés → domain-átállás (301-ek kész) → Google-belépés.

**Tesztelés:** Playwright-csomagok a `tests/e2e/` mappában: e2e 42, commerce 43, partner-lifecycle 60, partner 23, comm 8, iban 14, email 11, stripe 11 = 252 lépés, mind zöld 2026-12-03. Futtatás: `npx next typegen && npx tsc --noEmit -p . && npx eslint src && npm run build`, majd csomagonként `bash tests/e2e/run.sh <csomag>` (Stripe: `bash tests/e2e/run.sh stripe stripe`). A szkript minden csomagot friss szerverrel és tiszta build-pillanatképpel (`.next-clean`, új build után töröld) futtat, mert az ISR-gyorsítótár túléli az újraindítást, és a per-IP rate limit is újraindítást kér. A gép memóriája kevés: egyszerre csak egy csomag fusson. A `playwright` a felhasználói `node_modules`-ból töltődik.

**Tesztelés adatbázis-módban (2026-12-09):** minden adatbázist író/olvasó funkciónak van e2e-tesztje valódi Supabase ellen, a sorokra (vendors, offers, profiles, partner_records, commerce_records, blog_posts, email_campaigns, email_suppressions) ellenőrizve: `supabase` 22 (katalógus a DB-ből, belépőlink, jelentkezés → szerződés → partner, ajánlat, vásárlás, beváltás, partnerkupon, kapcsolat), `supabase-partner` 100 (jutalék, szerződéslink lejárata + újraküldés, elutasítás, IBAN később, ajánlat-revízió diff/elutasítás/újraküldés/publikálás, alkalmazott csak `/panel/canjear`, kifizetés visszatartás/kiengedés/fizetve + folyó hónap tiltása, CSV-k maszkolt kóddal, vélemény → moderálás → partneroldal, archiválás 404 + visszaállítás, kilépés baja → cerrado → reaktiválás, admin általi baja, tevékenységnapló), `supabase-content` 53 (blog: létrehozás, szerkesztés, ES/EN összekötés, időzítés, visszavonás, puha törlés + visszaállítás, nyilvános oldal + RSS; Admin › Emails hozzájárulási szabályok, leiratkozás `/baja` + one-click POST, szolgáltatási levél; Admin › Usuarios szerepkör → `profiles.role`, editor-jogok), `supabase-commerce` 58 (Mi cuenta csak saját bónok/rendelések, RLS az anon kulccsal, bón- és számla-PDF hozzáférés, no-show, admin kupon, lejárati cron + egyszeri emlékeztető), `supabase-stripe` 16 (webhook hamis kulcsokkal: fallido → pagado, idempotens, két egyidejű kézbesítés is egy bónt ad) = 249 lépés, mind zöld. **Csak a Supabase TESZT-projekt** (ref `yxsizvjjjmiphmezcmnf`, kulcsok a gitignore-olt `.env.test`-ben vagy CI-titkokban), soha az éles projekt – a `tests/e2e/db-helpers.mjs` megtagadja az éles ref-et. Futtatás: `bash tests/e2e/build.sh db`, majd `bash tests/e2e/run.sh supabase`, `… supabase-partner`, `… supabase-content`, `… supabase-commerce`, `… supabase-stripe` (a hamis Stripe-kulcsokat a `run.sh` magától beállítja; egyszerre egy csomag). A `run.sh` minden `supabase*` csomagnál a `.env.test`-et tölti, a `RESEND_API_KEY`-t és a Stripe-kulcsokat üríti (e-mailek az Admin › Emails postafiókba, fizetés szimulált). Minden csomag futásonként egyedi utótaggal dolgozik és maga után takarít, így ugyanazon a projekten újra és újra futtatható. Nincs DB-tesztje: belépőlink-kérés (valódi e-mailt küldene). A tesztek két DB-módú hibát találtak és javítottak: Admin › Usuarios csak a demófelhasználókat listázta (most a `profiles`-t), és a kereskedelmi tárolás DB-módban is a demó-rendeléseket/bónokat keverte be (admin, CSV, kifizetés, cron – most csak előnézetben).

**Volt demó-funkciók élesítve (2026-12-09):** mind DB-ben (Supabase) és előnézetben (memória) is ment, új csomag: `supabase-features` 60 lépés + előnézeti lépések a `commerce` csomagban; a `supabase-commerce`/`-stripe` az eladott-számlálót is ellenőrzi.
- **Profil** (Mi cuenta › Perfil, minden szerepkörnek): név, település, marketing-hozzájárulás → `profiles` a felhasználó saját munkamenetével (RLS). Újra bepipálva = friss hozzájárulás: a korábbi `unsubscribe` letiltás törlődik (bounce/complaint marad). Az Admin › Emails ugyanebből olvas. Fiók törlése: kérés e-mailben az adminnak + napló.
- **Üzleti adatok** (Panel › Mi negocio): leírás, cím, zóna, telefon, web, Instagram, Facebook, nyitvatartás, nyelvek közvetlenül → `vendors` + katalógus-frissítés, partneroldal újravalidálva. Név, kategória, jutalék, státusz, cégadatok csak admin: a partner „Pedir un cambio” kérést küld (e-mail + napló). Biztonsági javítás: a „owner edits vendor / writes / updates offers” RLS-szabályok törölve – a partner a saját munkamenetével nem írhatta volna át a jutalékot, és moderálás nélkül sem publikálhatott.
- **Csapat** (Panel › Equipo): meghívás e-maillel → auth-fiók létrehozása/keresése, `profiles.role = empleado`, `vendor_id`, meghívó e-mail `/acceder?next=/panel/canjear` linkkel; lista DB-ből; „Quitar” → `cliente`, `vendor_id` null. Elutasítva: már csapattag, más negocio alkalmazottja, admin/editor/partner fiók.
- **Visszatérítés** (Admin › Pedidos › Reembolsar, indokkal): csak `pagado` rendelés, és csak ha minden bónja aktív – beváltott (a partnernek jár) vagy lejárt (szerződés: nem téríthető) bónnál tiltva, részleges nincs. Rendelés + bónok `reembolsado` (nem váltható be, kifizetésbe nem számít). Stripe-os rendelésnél előbb valódi Stripe-refund (Checkout Session → payment_intent, idempotens); hibánál semmi nem változik. Napló + e-mail a vevőnek. A `credits` táblát nem használjuk.
- **Képfeltöltés** az ajánlatszerkesztőben → Storage `media` bucket (`offers/<partner>/<véletlen>.<ext>`, típus + méret + fájl-aláírás ellenőrzés, max 10 MB, 3,5 MB felett a böngésző WebP-re kicsinyít a Vercel 4,5 MB-os kéréslimitje miatt). Előnézetben nincs feltöltés, csak link + jelzés. `next.config.ts`: `*.supabase.co` remotePattern, server action limit 11 MB. A TESZT-projektben a `media` bucket hiányzott – létrehozva (a séma is tartalmazza).
- **Eladott darabszám** (`offers.sold`): bón-kiadáskor nő (szimulált fizetés és Stripe-webhook), DB-ben atomikusan (`increment_offer_sold`), a memóriabeli katalógusban is. Visszatérítéskor nem csökken.
- **Kedvencek**: bejelentkezve DB-módban a `favorites` táblában; belépés után az első oldalbetöltés a localStorage-ot összefésüli a fiókkal, utána a tábla az igazság, kijelentkezéskor a böngészőből törlődik. Névtelenül és előnézetben localStorage.
- **Új SQL** (a `schema.sql` végén, mindkét projekten lefuttatva): `increment_offer_sold`, a három partneri írási RLS-szabály törlése, `media` bucket.

## Mi van kész (1. fázis: kattintható, élesre tervezett frontend demóadatokkal)

**Nyelvek:** spanyol (régi URL-ek, előtag nélkül) és angol (`/en/…`, angol útvonalnevekkel és landing-slugokkal), hreflang, kétnyelvű sitemap. Belsőleg minden oldal a `src/app/[lang]/<spanyol-szegmens>` alatt van; a `next.config.ts` rewrite-jai fordítanak. Új link: mindig `lp(lang, "/spanyol/utvonal")`.

**Új funkciók (2026-12-02):** e-mailes belépőlink (Supabase-re kész, demóban a demófiókok e-mailjével), kapcsolat-oldal, WhatsApp-gomb (`NEXT_PUBLIC_WHATSAPP`), kedvencek (localStorage, bejelentkezve a `favorites` táblában), térkép (Leaflet + OpenStreetMap), OG-képek, cookie-sáv Consent Mode v2-vel (csak ha `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_ADS_ID` / `NEXT_PUBLIC_META_PIXEL_ID` be van állítva), új jogi oldalak ES+EN (adatkezelési tájékoztató külön oldalon). A jogi szövegekben `[Pendiente: …]` jelöli a hiányzó cégadatokat.

**Admin › Emails (2026-12-02):** címzettek: partnerek (üzlettípus-szűrő), ügyfelek (marketing-hozzájárulás jelölve, kereskedelmi küldésnél a hozzájárulás nélküliek kimaradnak), vagy szabad címek. 5 sablon (`src/lib/email/templates.ts`), élő előnézet, 50 cím felett spamfigyelmeztetés és megerősítés, max. 1000/küldés, címzettenként külön levél (Resend batch), leiratkozó link + List-Unsubscribe (one-click), `/baja` oldal, `email_suppressions` és `email_campaigns` tábla. Env: `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `EMAIL_UNSUB_SECRET`. Kulcs nélkül szimulál.

**Partner-életút (2026-12-02, a régi WP-folyamat alapján):** `/registro-de-vendedor` (a régi Fluent Form mezői) → admin-értesítő e-mail → `/registro-enviado` → Admin › Solicitudes: Aprobar → e-mail tokenes linkkel → `/finalizar-registro?t=…` (számlázási adatok, IBAN mod-97 ellenőrzés, CIF/DNI formátum, ujjal/egérrel aláírás, élő szerződés-előnézet) → aláíráskor automatikusan létrejön a partner (vendor) és a fiókja, e-mail a partnernek és az adminnak; a szerződés SHA-256-tal, IP-vel, időbélyeggel tárolva, nyomtatható (Admin › Solicitudes › ficha, Panel › Contrato). Ajánlat: Panel › Nueva oferta → pendiente → Admin › Ofertas: Publicar / Rechazar (megjegyzéssel) → e-mail a partnernek. Vásárlói vélemény: `/feedback` → Admin › Opiniones → partneroldalon megjelenik. Voucher e-mail a régi PDF szövegével. Tárolás: `partner_records` (Supabase) vagy memória (előnézet). Szerződésszöveg: `content/contracts/contrato-colaborador.md` – **a régi WP-szerződés szó szerinti szövege** (Fluent Form 5), csak a felek adatai helyőrzők; jutalék alapból 30 % (`DEFAULT_COMMISSION`, a szerződés szerint partnerenként alku tárgya), voucher max. 3 hónap, kifizetés hó 15-ig, kódlista hó 5-ig. Az IBAN – mint a régiben – aláíráskor opcionális, később a Panel › Pagos oldalon adható meg. E-mail-szövegek a régi FluentCRM-sablonokból (jóváhagyás, aláírás, ajánlat fogadva/publikálva).

**Partner-életút 2. kör (2026-12-02):** élő ajánlat szerkesztése → függő revízió, az élő változat a jóváhagyásig változatlan; Admin › Ofertas régi/új diff (Publicar cambios / Rechazar), elutasított beküldés javítható és újraküldhető. Valódi szüneteltetés/aktiválás + archiválás (`archivada`: mindenhol rejtve, 404; eladott bónok érvényesek). Partner-kilépés (szerződés 9. pont): Panel › Contrato vagy Admin › Negocios → `baja` (ajánlatok le, új eladás/ajánlat nincs, beváltás megy), e-mail a partnernek (ES/EN) és az adminnak a nyitott kötelezettségek riportjával → `cerrado` csak ha nincs függő/visszatartott kifizetés, reaktiválás lehetséges. Kifizetés visszatartása (5. pont) indokkal, kiengedés, „pagado” – Panel › Pagos-ban látszik. Panel › Opiniones (átlag + eloszlás). CSV-exportok (UTF-8 BOM, `;`): partner eladás/beváltás/kifizetés-sorok, admin rendelés/kifizetés/partner (`/admin/csv/[kind]`); aktív bónkód a partneri CSV-ben is maszkolva. Tevékenységnapló: `src/lib/activity.ts` `logActivity()` (partner_records, kind `activity`), Admin › Actividad szűrőkkel; Admin › Usuarios szerepkör-váltás valódi. Szerződéslink 14 nap után lejár (`CONTRACT_LINK_TTL_DAYS`), „Enlace caducado” jelzés, „Reenviar enlace” új tokent ad. Partner-e-mailek a partner nyelvén. WP → Supabase migráció: `scripts/migrate-wp/`, leírás: `docs/MIGRACIO.md`.

**SEO + blogmotor (2026-12-02):** minden publikus oldal teljes metaadatot kap a `pageMeta()`-ból (`src/lib/seo.ts`: canonical, hreflang es/en/x-default, og:title/description/url/image, Twitter-kártya); a `Breadcrumbs` komponens maga adja a BreadcrumbList JSON-LD-t; főoldal: Organization + WebSite/SearchAction; LocalBusiness csak valós partnernél, értékelés csak publikált vásárlói véleményből. Javítva: a spanyol OG-kép URL-je 308→500-ra futott (`/es/opengraph-image`). Zónaoldalak saját útmutatóval és GYIK-kal (`src/lib/data/zone-guides.ts`), új kerületoldalak: `/tenerife/costa-adeje/{la-caleta|playa-del-duque|fanabe|san-eugenio}`. **Admin › Blog** (`/admin/blog`, admin + editor): lista szűrőkkel, új/szerkesztés Tiptap-szerkesztővel (H2/H3, félkövér, dőlt, listák, link, kép alt-tal, idézet, elválasztó) + beágyazható blokkok (ajánlatkártya, ajánlatrács kategória/zóna szerint, promóbanner), slug, ES/EN változat összekötése (hreflang), meta title/description Google-előnézettel, borítókép + alt, kategória, címkék, szerző, dátum (jövőbeli = időzített), publikálás/visszavonás, puha törlés + visszaállítás. Tárolás: `blog_posts` (Supabase) vagy memória; a HTML megjelenítéskor `sanitize-html`-lel tisztul. Publikus `/blog`, `/en/blog`, cikk Article + BreadcrumbList sémával, kapcsolódó ajánlatokkal, sitemapben, RSS: `/blog/rss.xml`, `/en/blog/rss.xml`. 8 cikk ES+EN (4 régi átvéve, 4 új a kutatásból). Kutatás: `docs/SEO-kutatas.md`.

**Vásárlás szerveroldalon (2026-12-02):** a pénztár szerveroldali action-nel (`src/app/actions/checkout.ts`) hozza létre a rendelést, az árakat a katalógusból számolja; tárolás `commerce_records` (Supabase) vagy memória (`src/lib/commerce/store.ts`, a demó-seed fölé rétegezve). **Bón-PDF** (`/api/bonos/[code]/pdf`) és **egyszerűsített számla** (`/api/facturas/[id]/pdf`, sorszám `F2026-000001`, eladói adatok `INVOICE_SELLER_*` env, addig „[Pendiente]”) – csak a vevőnek (fiók vagy aláírt e-mail-link, `DOWNLOAD_SECRET`) és az adminnak. Fizetéskor: bón-e-mail PDF-linkekkel + „új eladás” e-mail a partnernek. **Lejárat:** vásárlás + 3 hónap (vagy az ajánlat rövidebb érvényessége); olvasáskor is lejártnak számít; napi cron `/api/cron/expire-vouchers` (`CRON_SECRET`, `vercel.json`) → `caducado` + emlékeztető 14 nappal előtte, egyszer. **No-show** (szerződés 4. pont): Admin › Bonos → „No-show” + rendelés/foglalás-hivatkozás, ki/mikor/miért mentve, beleszámít a partner elszámolásába (`livePayouts`). **Kuponok:** Admin › Cupones (%, fix €, minimum, időszak, max. használat, üzlet/kategória-korlát, tiltás) és Panel › Cupones (csak saját ajánlatokra); a kedvezmény csökkenti a jutalékalapot (bónonként `paid`). **Stripe:** csak `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` mellett (Checkout Session + `/api/stripe/webhook`: completed → fizetve, expired/async_failed → `fallido`); kulcs nélkül marad a szimulált fizetés (`NEXT_PUBLIC_STRIPE_LIVE=1` rejti a „vista previa” jelzést).

**Kódaudit-javítások (2026-12-04):** beváltás szerveroldalon, atomikusan (`src/app/actions/redeem.ts`, `saveIf`), a Panel › Canjear csak a beírt/szkennelt kódot kérdezi le, aktív kódlista nem megy a böngészőbe; rendelés-teljesítés kizárólagos zárral (`claimOrder`, 10 perc után lejár), kuponhasználat atomikusan (**új SQL-függvény: `increment_coupon_use` a `supabase/schema.sql`-ben – élesítéskor futtatni**); CSV-exportok és Admin › Resumen a valós rendelésekből/bónokból, `v.paid` alapján; folyó hónap kifizetése nem jelölhető „pagado”-nak; kilépési riport a ki nem fizetett hónapok beváltásait számolja; ajánlat-publikálás DB-hibánál hibát ad (slug-ütközésnél utótaggal újrapróbál); kereskedelmi kampány csak ismert, hozzájáruló címre megy, leiratkozottakra soha; `List-Unsubscribe` → `/api/unsubscribe` (RFC 8058); belépőlink kért oldal nélkül a szerepkör saját felületére visz, az angol felhasználót angolra.

**Régi WP (Editor-jogú fiókkal) feltérképezve:** Elementor Pro, WooCommerce + Stripe, WC Vendors Pro, Fluent Forms, FluentCRM, FluentSMTP, Code Snippets, CPT UI, JetSmartFilters, Complianz, Rank Math, YeePDF (voucher + számla PDF), Jetpack. A szerződés/jóváhagyás automatizmusa a Fluent Forms / FluentCRM / Code Snippets-ben van, ezekhez Administrator jog kell.

**Publikus oldal:** főoldal, bolt szűrőkkel, kategória-, zóna-, zóna×kategória oldalak, termékoldal, üzleti oldal, partnerlista, „cómo funciona”, SEO- és ajándék-landingek, B2B-oldalak, blog, jogi oldalak, 404. A régi WordPress-URL-ek megmaradnak vagy 301-gyel átirányítódnak.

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

**Tesztek:** 252 Playwright-lépés 8 csomagban (lásd fent, „HOL TARTUNK”).

## Mi demó még (őszintén)

- Supabase-kulcs nélkül az adatok memóriában élnek (újraindításkor elvesznek), a katalógus-seed a `src/lib/data/*.ts` fájlokban van.
- A **DEMO** címkés ajánlatok és partnerek kitaláltak, hogy minden kategória élő legyen. Élesítés előtt törölni kell őket (`demo: true`).
- Kulcsok nélkül a fizetés szimulált, az e-mailek az Admin › Emails előnézeti postafiókba mennek.
- A Vercel-előnézet `noindex` és robots-tiltásos. Élesítéskor a `SITE_INDEXABLE=1` env kapcsolja ki.

## 2. fázis: valódi backend (a kód nagy része kész, a kulcsokra vár)

1. **Supabase**: séma a `supabase/schema.sql`-ben (profilok szerepkörrel, partnerek, ajánlatok, rendelések, bónok, kifizetések, jelentkezések, RLS). Belépés: **e-mailes belépőlink** (Supabase `signInWithOtp` + `/auth/confirm` token_hash route, ugyanúgy, mint a Zsuzsi-platformon), Google később. A `requireRole` változatlan marad.
2. **Stripe Checkout + webhook** → rendelés + bón létrehozása. A partnereknek **Stripe Connect** (Express) a havi kifizetéshez és a KYC-hoz.
3. **Resend** e-mailek: bón QR-rel (PDF), ajándékbón, lejárati emlékeztető, partnernek „új eladás”, admin „új jelentkezés”.
4. ~~Képfeltöltés (Supabase Storage) az ajánlatszerkesztőbe.~~ Kész (2026-12-09).
5. **Migráció WordPressből**: termékek, partnerek, vevők, rendelések, kiadott bónok (a WP-admin hozzáférés után). Rank Math átirányítások átvétele.
6. GA4 + Google Ads + Meta Pixel/CAPI konverziók, Consent Mode v2-es cookie-sáv.

## 3. fázis: növekedés

- EN/DE nyelvi változat hreflanggal.
- Ajándékkártya szabad összeggel, belső kredit (visszatérítéshez).
- Értékelések beváltás után, partneri válaszokkal.
- Kiemelt ajánlatok (fizetős), kuponkódok, hírlevél.
- PWA a partneri beváltóhoz (telepíthető ikon).

## Nyitott kérdések az ügyfélnek

- Jutalék: a szerződés szerint 30 %, partnerenként állítható – a régi WC Vendors 15 %-ot számolt; melyik a valós?
- Kifizetés: havonta vagy hetente? Stripe Connect vagy kézi SEPA?
- Van-e már cégadat (CIF, cím) az impresszumhoz? A mostani aviso legal csak „Santa Cruz de Tenerife (38612)”-t ír.
- Kell-e foglalási naptár, vagy marad a „foglalj a partnernél a rendelésszámmal” modell?
- WhatsApp-szám a gombhoz.
- Cégadatok a jogi oldalakhoz (név, CIF, utca/házszám, cégjegyzék).

**Belépés:** most jelszó nélküli e-mailes belépőlink. **Google-fiókos belépés is lesz** (Supabase Google OAuth) – tervezett, még nincs megcsinálva.
