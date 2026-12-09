# WordPress → Supabase migráció

Két szkript a `scripts/migrate-wp/` mappában:

- `export.mjs`: a régi WP-ből (WooCommerce, WC Vendors, Fluent Forms, FluentCRM) **csak olvasva** (GET) letölti az adatokat, erőforrásonként egy JSON-fájlba.
- `import.mjs`: a JSON-fájlokat leképezi a `supabase/schema.sql` tábláira és beírja őket. `--dry-run` módban csak kiírja, mi kerülne be.

A WP-ben semmit nem módosít.

## Előfeltételek

- Node 18+ (beépített `fetch`), `npm install` lefutott (a `@supabase/supabase-js` már függőség).
- WP **alkalmazásjelszó** egy adminisztrátor felhasználóhoz: WP-admin › Felhasználók › Profil › Alkalmazásjelszavak. A migráció után vond vissza.
- A Supabase-ben a `supabase/schema.sql` már lefutott.

| Változó | Mihez |
|---|---|
| `WP_URL` | pl. `https://vengapass.com` |
| `WP_USER` | az admin felhasználóneve |
| `WP_APP_PASSWORD` | az alkalmazásjelszó (szóközökkel is jó) |
| `WP_COMMISSIONS_PATH` | opcionális: a WC Vendors jutalék-végpont, ha az alapértelmezettek nem mennek |
| `SUPABASE_URL` vagy `NEXT_PUBLIC_SUPABASE_URL` | import |
| `SUPABASE_SERVICE_ROLE_KEY` | import (csak lokálisan, sose commitold) |

## Lépések

```bash
# 1. Export (csak GET). Kimenet: scripts/migrate-wp/data/*.json + manifest.json
WP_URL=https://vengapass.com WP_USER=… WP_APP_PASSWORD="…" node scripts/migrate-wp/export.mjs
#    másik mappába: --out <mappa>; csak néhány erőforrás: --only products,orders

# 2. Próbafuttatás: darabszámok táblánként + néhány minta-sor maszkolt személyes adattal. Nincs hálózat.
node scripts/migrate-wp/import.mjs --dry-run
#    másik mappából: --in <mappa>   (pl. --in ./wp-dump)

# 3. Éles import
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/migrate-wp/import.mjs
```

Az import **idempotens**: alapból csak a hiányzó sorokat szúrja be (slug / id / kód alapján), így az új oldalon azóta módosított adatot nem írja felül. `--overwrite`: a meglévő sorokat is frissíti. `--only vendors,offers` stb.: csak a megadott lépések (`taxonomy, media, vendors, users, offers, orders, payouts, applications`).

További kapcsolók: `--bucket media`, `--no-media`, `--commission 30`, `--validity-days 90`, `--default-vendor <slug>`, `--include-admins`, `--no-guest-users`, `--all-applications`, `--approved-tag <regex>`, `--form5 <fájl>`, `--samples <n>`. A teljes lista az `import.mjs` fejlécében van.

## Kézi exportból (REST nélkül)

Ha az `export.mjs` nem futtatható, a WP-adminból kézzel letöltött fájlokból is előáll a `data/` mappa:

- Eszközök › Exportálás › Minden tartalom (`.xml`)
- Fluent Forms › Entries › Export JSON (Form 3 és Form 5; a `form_id` alapján válogatja szét)
- WC Vendors › Commissions › Export (`.csv`, `;` elválasztó)

```bash
node scripts/migrate-wp/convert-manual.mjs --from <a letöltött fájlok mappája>
node scripts/migrate-wp/import.mjs --dry-run
```

Korlátok: az XML nem tartalmazza a WC Vendors bolt-adatait (név/slug a Form 5/3-ból, a `shop_slug` tipp: ellenőrizd a `vendors.json`-ban), a rendelés-tételeket (a PDF-bónokból rakja össze), és a HPOS-rendeléseket. A szkript a végén kiírja, mi maradt ki.

## Mi hova kerül

| WP forrás (fájl) | Supabase | Megjegyzés |
|---|---|---|
| – | `categories`, `zones` | A 6 kategória és 12 zóna, ha még nincs (FK miatt kell). Meglévőt nem ír felül. |
| WC Vendors vendors (`vendors.json`) | `vendors` | `slug` = `shop_slug` (a `/vendors/{slug}` URL marad). Kategória: a termékei kategóriája, ennek híján a Form 3 „Sector” mezője, végül `experiencias`. Zóna: városnév/cím alapján tippelve (lehet `null`). Státusz: active → `activo`. Jutalék: 30% (régi szerződés), `--commission`. `tax_name`/`tax_id` a Form 5-ből (e-mail egyezés). |
| termék-koordináták (`_wpgmp_metabox_latitude/longitude`) | `vendors.lat/lng` | Az `offers` táblában nincs koordináta-oszlop; az eladó első koordinátás terméke adja. |
| WP users (`users.json`) | `auth.users` + `profiles` | `vendor` → `colaborador` (+ `vendor_id`), `customer`/egyéb → `cliente`, `editor`/`shop_manager` → `editor`. WP-adminok alapból kimaradnak (`--include-admins`). Vendégvásárlók e-mailjéből `cliente` fiók lesz (`--no-guest-users`). |
| WooCommerce products (`products.json`, `product_authors.json`) | `offers` | **`slug` változatlan** (`/producto/{slug}` marad). Leírás HTML → `sections` (címsoronként), a régi rövid leírás felsorolása (Condiciones) → `conditions`, `summary` = első bekezdés. `price` = akciós ár, `original_price` = `regular_price`. Eladó: post-szerző → jutalék-sor → az eladó neve/webcíme a leírásban → `--default-vendor`. |
| termékképek | Storage `media` bucket, `wp/ÉÉÉÉ/HH/fájl` | Letöltés + feltöltés, az `offers.images` az új nyilvános URL-re vált. Hiba esetén a régi URL marad. |
| WooCommerce orders (`orders.json`) | `orders`, `order_items` | `id` = a WooCommerce rendelésszám (a vevő ezt ismeri). completed/processing → `pagado`, refunded → `reembolsado`, pending/on-hold → `pendiente`; cancelled/failed kimarad. Forrás: WC order attribution. |
| PDF voucher kód (tételenként `_yeepdf_voucher_id`) | `vouchers` | Kód a tétel-meta megjelenített értékéből. Lejárat = rendelés + 90 nap. |
| WC Vendors commissions (`commissions.json`) | `payouts` | Eladó + hónap szerint összesítve; `due` → `pendiente`, `paid` → `pagado`, `reversed` kimarad. |
| Fluent Form 3 (`entries3.json`) | `partner_records` (`kind = application`) | E-mailenként a legfrissebb beküldés (`--all-applications`: mind). Státusz: van Form 5 → `firmada`; CRM-tag „Contrato Firmado” → `firmada`; jóváhagyó tag → `aprobada` (új szerződés-tokennel); egyébként `nueva`. |
| Fluent Form 5 (`entries5.json`) + űrlap (`form5.json`) | `partner_records.data.contract` | Szerződésszöveg (a Form 5 HTML-blokkja), cégnév, NIF/NIE, cím, aláíró neve, IP, böngésző, dátum, CONFORMIDAD-szöveg. |
| FluentCRM (`crm.json`) | – | Csak a pályázati státuszhoz (tagek). |

## Ismert hiányok, kézi teendők

- **Jelszavak nem jönnek át.** A felhasználók magic linkkel lépnek be (ugyanazzal az e-maillel). A Form 5 a fiókjelszót sima szövegként tárolta: ezt az import eldobja.
- **Aláírás-kép nincs**: a Form 5-ön csak pipa volt. A `signature` üres, a `consent` mezőben a pipált szöveg.
- **Szerződésszöveg**: az export pillanatában élő Form 5 szövege kerül minden aláírt rekordba, nem feltétlenül az, amit annak idején aláírtak. A `textHash` ehhez a szöveghez tartozik.
- **NIF vs. DNI**: a Form 5-ön egy azonosító-mező volt. `taxId` mindig ez; `signerId` csak akkor, ha DNI/NIE formájú.
- **Beváltott-e a bón**: a PDF Product Vouchers plugin beváltási állapota nincs a REST-ben, minden bón `activo` (vagy `caducado`/`reembolsado`). Kézzel egyeztesd a partnerrel.
- **Törölt termékek**: ha a rendelés terméke már nincs meg, a tétel és a bón kimarad (`offer_id` kötelező). A rendelés maga bekerül.
- **Eladó–termék kapcsolat**: a WC REST nem adja a szerzőt; a `product_authors.json` (WP core `/wp/v2/product`) pótolja. Ha ez sem megy, `--default-vendor <slug>`.
- **Jutalék-végpont**: a WC Vendors verziójától függ; ha az export nem találja, add meg a `WP_COMMISSIONS_PATH`-t. A `payouts` csak történeti adat: az új liquidación a beváltott bónokból számol.
- **Időzónák**: a Fluent Forms dátumai helyi idő nélküli értékek, UTC-ként vannak kezelve (max. 1 óra eltérés).
- **Rank Math átirányítások** és 404-napló: nem exportálható REST-en. Rank Math › Átirányítások › Exportálás (CSV), majd kézzel a `next.config` átirányításai közé.
- **Nem migrált**: kuponok, értékelések, blog (üres volt), Elementor-oldalak, a GTranslate-fordítások, CRM-kampányok.
- **Szerződés-link**: a csak jóváhagyott (`aprobada`) pályázók új, egyedi tokent kapnak; a régi fix `?seguridad_token=CONTRATO` link megszűnik.

## Adatvédelem

- A `scripts/migrate-wp/data/` mappa személyes adatot tartalmaz (e-mail, telefon, NIF, IP, cím). A `.gitignore`-ban van: **ne commitold, ne másold máshová**.
- A dry-run mintái maszkolják a személyes mezőket, de a teljes kimenetet se oszd meg.
- Sikeres migráció után **töröld a data mappát**, és vond vissza a WP alkalmazásjelszót.
