# vengapass.com: a jelenlegi oldal feltérképezése

Felmérés dátuma: 2026-12-02. Csak nyilvános oldalak és a nyilvános REST API alapján. A WordPress-admin belépés még hátravan.

## Technika

| Elem | Jelenlegi megoldás |
|---|---|
| CMS | WordPress, téma: `hello-elementor` + child téma |
| Oldalépítő | Elementor + Elementor Pro |
| Bolt | WooCommerce, fizetés Stripe-on |
| Piactér | **WC Vendors Pro** (eladói regisztráció, eladói panel `/dashboard-del-vendedor/`, eladói bolt `/vendors/{slug}/`) |
| Bón/voucher | `pdf-product-vouchers-for-woocommerce` (PDF-bón kóddal) |
| Kosár | `cart-for-woocommerce` (oldalsó kosár) |
| Űrlapok | Fluent Forms |
| SEO | Rank Math (sitemap: `page-sitemap.xml`, `product-sitemap.xml`) |
| Nyelvek | GTranslate (gépi fordítás, nincs külön URL / hreflang) |
| Cookie | Complianz GDPR |
| Térkép | WP Google Map Gold |
| Menü | If Menu (belépett/kilépett menük) |
| Készítő | Tendigital.es |

## Oldalak (sitemap + REST `wp/v2/pages`)

| URL | Tartalom | Új oldalon |
|---|---|---|
| `/` | Hero („¡Tu pasaporte a los mejores DESCUENTOS en Tenerife!”), 6 kategória, ajánlatlista | `/` (újratervezve) |
| `/como-funciona/` | 3 lépés, előnyök, GYIK | `/como-funciona` |
| `/tienda/` | Összes termék | `/tienda` (szűrők, keresés, rendezés) |
| `/categoria-producto/{restaurantes,bebidas,dulces,experiencias,bienestar,fiesta}/` | Kategórialisták | **ugyanaz az URL** |
| `/producto/{slug}/` | Termékoldal: galéria, cím, telefon, web, ár, leírás, „Condiciones del Vengapass” | **ugyanaz az URL** |
| `/vendors/{slug}/` | Eladó boltja | **ugyanaz az URL** + üzleti adatlap |
| `/vendedor/` | Eladólista | → `/negocios` (301) |
| `/registro-de-vendedor/` | Eladói jelentkezés (Fluent Form) | **ugyanaz az URL** |
| `/finalizar-registro/`, `/registro-enviado/` | Regisztráció lépései | → `/registro-de-vendedor` |
| `/mi-cuenta/` | WooCommerce belépés | `/acceder` + `/mi-cuenta` (ügyfélfiók) |
| `/dashboard-del-vendedor/` | WC Vendors eladói panel | → `/panel` (301) |
| `/compra/` | Kosár | → `/carrito` (301) |
| `/finalizar-pedido/` | Pénztár | `/finalizar-pedido` |
| `/blog/` | Üres | `/blog` 4 cikkel |
| `/condiciones-generales/`, `/aviso-legal/`, `/politica-de-cookies-ue/` | Jogi szövegek | átvéve szó szerint (`content/legal/`) |
| `/feedback/`, `/inicio/` | Belső/üres | – |

**Kategóriák a WooCommerce-ben:** csak az `experiencias` kategóriában van termék (6 db).

## Élő tartalom

- 1 aktív eladó: **Teide Moto Experience** (Costa Adeje, tel. 622 526 920, teidemotoexperience.com).
- 6 termék: 4 vezetett motoros túra (Teide 189 €, Anaga 245 €, Costa Sur 129 €, Icod+Garachico 159 €) és 2 motorbérlés (Voge 900 DSX 125 €, Voge 525 DSX 65 €). Mind átkerült, ugyanazon a slugon.
- A borítóképek többsége ChatGPT-vel készült szöveges plakát. Az új oldalon a valódi fotók kerültek előre, a plakátok a galéria végére.

## Üzleti szabályok (ÁSZF + oldalak alapján)

- A platform közvetítő; a szerződés a vevő és a „Colaborador” között jön létre.
- Bón: egyedi kód / QR e-mailben, a fiókban is elérhető. Max. **3 hónap** (90 nap) érvényesség.
- Nem visszatéríthető. Kivétel: ha a partner bezár vagy megtagadja a szolgáltatást. Ilyenkor **belső kredit** jár, 12 hónapig érvényes.
- Foglaláskor csak a rendelésszámot kell megadni; a bónkódot csak a szolgáltatáskor mutatja meg a vevő.
- 24 órás lemondási határidő a partner felé.
- Az árak IGIC-et tartalmaznak.
- Eladói ajánlat: „Hasta el 25.06.2026 … 100% gratis, sin comisión” (ez a dátum már lejárt; az új oldalon a lejárat az admin Ajustes-ben állítható).

## Gyenge pontok, amiket az új verzió javít

1. Elementor-oldalak: lassúak, nehéz rajtuk SEO-landinget sokszorozni.
2. GTranslate: a fordított oldalak nem indexelődnek, hreflang sincs.
3. Nincs zóna- (Costa Adeje, Los Cristianos…) és szándék-oldal („qué hacer en Tenerife”, „regalos”), pedig a kereslet ott van.
4. Az eladói panel a WC Vendors általános felülete. Nincs mobilos QR-beváltás, nincs dolgozói szerepkör.
5. A blog üres.
6. Strukturált adat (Product, FAQ, LocalBusiness) hiányzik vagy alap szintű.
7. A Fluent Form jelentkezés után kézi admin munka kell.

## Még megnézendő a WP-admin belépés után

- Rendelések, vevők száma, valós forgalom, eladói jutalék beállítások (WC Vendors Pro → Commission).
- PDF-voucher sablon és a beváltás jelenlegi menete.
- Fluent Forms beküldések (eddigi jelentkezők).
- Rank Math beállítások, átirányítások, 404-napló.
- Felhasználói szerepkörök listája (`administrator`, `vendor`, `pending_vendor`, `customer` stb.).
- Stripe fiók típusa (sima vagy Connect).

## Régi WP automatizmusok (Administrator-joggal, 2026-12-02, csak olvasva)

- **Fluent Form 3 – „Solicitud de registro de Vendedor”** (54 beküldés): admin-értesítő info@-ra; FluentCRM-kontakt („Vendedores del Marketplace” lista). A „pending_vendor” felhasználó-létrehozás ki van kapcsolva.
- **Jóváhagyás**: kézzel, FluentCRM-tag hozzáadásával → funnel „01 - Enviar Contrato al Vendedor Aprobado” → e-mail „Finalizar el registro en VENGA!PASS” a szerződés-linkkel.
- **Fluent Form 5 – „Contratacion vendedor”** (27 beküldés) a /finalizar-registro oldalon: a teljes szerződésszöveg + cégadat, NIF/NIE, cím, jelszó, CONFORMIDAD-pipa; beküldéskor **vendor szerepkörű WP-fiók jön létre**, tag → funnel „02 - Activación Final y Cambio de Rol”, PDF-szerződés az adminnak, visszaigazoló e-mail a partnernek. Egyszer küldhető felhasználónként.
- **Link-védelem** (Code Snippet 61): csak `?seguridad_token=CONTRATO` kell hozzá – fix érték, bárki megnyithatja. Az új oldalon partnerenként egyedi, egyszer használható token van.
- **Ajánlat publikálása**: WC Vendors „pending” termék → admin publikálja; a FluentCRM-es „ajánlat jóváhagyva” e-mail snippetjei (80, 81) **ki vannak kapcsolva**, vagyis most nem megy ilyen levél (az új oldalon megy).
- **Jutalék csak beváltott voucher után** (snippet 70) – kikapcsolva; a szerződés szerint így kell, az új oldalon a liquidación a beváltott bonokból számol.
- Átvett szövegek: szerződés, jóváhagyó / aláírás utáni / ajánlat-publikálás e-mail. Nem vettük át: menü-, térkép-, ALT-, Elementor-, checkout-mező snippetek (az új oldalon nincs rájuk szükség vagy máshogy van megoldva).
- **Gyanús plugin: „Charming Quirk” 0.6.0** (szerző: „Local”, kínai leírás: cron-pipeline, POST-ol a site_host-tal) – nem a fejlesztő része, valószínűleg kártevő/adatkiküldő. A WP-ben nem nyúltunk hozzá; jelezve a tulajdonosnak.
